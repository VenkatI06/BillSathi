
import React, {
  useCallback,
  useEffect,
  useMemo,
  useState,
} from "react";

import {
  Activity,
  Bell,
  Clock3,
  FileText,
  Headphones,
  Home,
  Receipt,
  ShieldCheck,
  Zap,
} from "lucide-react";

import Header from "./components/Header";
import VoiceAssistant from "./components/VoiceAssistant";
import ConversationPanel from "./components/ConversationPanel";
import BillOverview from "./components/BillOverview";
import BillHistory from "./components/BillHistory";
import ReminderPanel from "./components/ReminderPanel";
import PaymentModal from "./components/PaymentModal";

import useSpeech from "./hooks/useSpeech";
import { detectIntent } from "./utils/intentEngine";
import { getMessage } from "./utils/languageConfig";

import {
  sampleBills,
  currentBill,
  previousBill,
  formatCurrency,
  formatDate,
} from "./data/sampleBills";

const PAID_STORAGE_KEY = "billsathi-demo-paid-v2";
const REMINDER_STORAGE_KEY = "billsathi-demo-reminder-v2";

function readStoredPaidStatus() {
  try {
    return localStorage.getItem(PAID_STORAGE_KEY) === "true";
  } catch {
    return false;
  }
}

function readStoredReminder() {
  try {
    const saved = localStorage.getItem(REMINDER_STORAGE_KEY);
    return saved ? JSON.parse(saved) : null;
  } catch {
    return null;
  }
}

function createWelcomeMessage(language) {
  const greeting = getMessage(language, "greeting");
  const timestamp = new Date().toISOString();

  return {
    id: `welcome-${Date.now()}`,
    role: "assistant",
    text: greeting,
    content: greeting,
    timestamp,
    time: timestamp,
  };
}

export default function App() {
  const [language, setLanguage] = useState("en-IN");
  const [isPaid, setIsPaid] = useState(readStoredPaidStatus);
  const [reminder, setReminder] = useState(readStoredReminder);

  const [messages, setMessages] = useState(() => [
    createWelcomeMessage("en-IN"),
  ]);

  const [lastIntent, setLastIntent] = useState(null);

  const [isPaymentModalOpen, setIsPaymentModalOpen] =
    useState(false);

  const [pendingPayment, setPendingPayment] = useState(false);
  const [paymentResult, setPaymentResult] = useState(null);

  const speech = useSpeech(language);

  // Destructure methods to keep callback dependencies precise.
  const {
    speak,
    stopSpeaking,
    stopListening,
  } = speech;

  const activeBill = useMemo(
    () => ({
      ...currentBill,
      status: isPaid ? "paid" : "pending",
    }),
    [isPaid]
  );

  const bills = useMemo(
    () =>
      sampleBills.map((bill) =>
        bill.id === currentBill.id
          ? {
              ...bill,
              status: isPaid ? "paid" : "pending",
            }
          : bill
      ),
    [isPaid]
  );

  const addMessage = useCallback((role, content) => {
    const timestamp = new Date().toISOString();

    setMessages((previous) => [
      ...previous,
      {
        id: `${Date.now()}-${Math.random()
          .toString(36)
          .slice(2, 8)}`,
        role,
        text: content,
        content,
        timestamp,
        time: timestamp,
      },
    ]);
  }, []);

  const respond = useCallback(
    (content, shouldSpeak = true) => {
      addMessage("assistant", content);

      if (shouldSpeak) {
        speak(content);
      }
    },
    [addMessage, speak]
  );

  const openPaymentConfirmation = useCallback(() => {
    if (isPaid) {
      respond(getMessage(language, "billPaid"));
      return;
    }

    setPendingPayment(true);
    setPaymentResult(null);
    setIsPaymentModalOpen(true);

    respond(
      getMessage(language, "paymentPrompt", {
        amount: formatCurrency(activeBill.amount),
      })
    );
  }, [
    activeBill.amount,
    isPaid,
    language,
    respond,
  ]);

  const cancelPayment = useCallback(() => {
    setPendingPayment(false);
    setIsPaymentModalOpen(false);
    setPaymentResult(null);

    respond(getMessage(language, "paymentCancelled"));
  }, [language, respond]);

  const confirmPayment = useCallback(() => {
    if (!pendingPayment || isPaid) return;

    const reference = `BS${Date.now()
      .toString()
      .slice(-8)}`;

    setIsPaid(true);
    setPendingPayment(false);
    setPaymentResult(reference);

    try {
      localStorage.setItem(PAID_STORAGE_KEY, "true");
    } catch {
      // Session state still works if storage is unavailable.
    }

    respond(
      getMessage(language, "paymentReceipt", {
        amount: formatCurrency(activeBill.amount),
        reference,
      })
    );
  }, [
    activeBill.amount,
    isPaid,
    language,
    pendingPayment,
    respond,
  ]);

  const handleMessage = useCallback(
    (rawMessage) => {
      const input = String(rawMessage ?? "").trim();

      if (!input) return;

      addMessage("user", input);

      const result = detectIntent(input, {
        pendingPayment,
        lastIntent,
      });

      const intent = result?.intent || "unknown";

      setLastIntent(intent);

      let reply = "";

      switch (intent) {
        case "confirm":
          if (pendingPayment) {
            confirmPayment();
          } else {
            reply = getMessage(language, "unknown");
          }
          break;

        case "cancel":
          if (pendingPayment) {
            cancelPayment();
          } else {
            reply = getMessage(language, "unknown");
          }
          break;

        case "payment_status":
          reply = getMessage(
            language,
            isPaid ? "billPaid" : "billPending"
          );
          break;

        case "pay":
          if (isPaid) {
            reply = getMessage(language, "billPaid");
          } else {
            setPendingPayment(true);
            setPaymentResult(null);
            setIsPaymentModalOpen(true);

            reply = getMessage(language, "paymentPrompt", {
              amount: formatCurrency(activeBill.amount),
            });
          }
          break;

        case "amount":
          reply = getMessage(language, "amount", {
            amount: formatCurrency(activeBill.amount),
          });
          break;

        case "due_date":
          reply = getMessage(language, "dueDate", {
            date: formatDate(activeBill.dueDate),
          });
          break;

        case "history":
          reply = getMessage(language, "history", {
            currentMonth: activeBill.billingMonth,
            currentAmount: formatCurrency(activeBill.amount),
            previousMonth: previousBill.billingMonth,
            previousAmount: formatCurrency(previousBill.amount),
          });
          break;

        case "compare":
          reply = getMessage(language, "comparison", {
            currentAmount: formatCurrency(activeBill.amount),
            previousAmount: formatCurrency(previousBill.amount),
            difference: formatCurrency(
              activeBill.amount - previousBill.amount
            ),
          });
          break;

        case "reminder":
          reply = reminder
            ? getMessage(language, "reminderSaved", {
                date: formatDate(reminder.date),
              })
            : getMessage(language, "reminderMissing");
          break;

        case "bill":
          reply = getMessage(
            language,
            isPaid ? "billPaid" : "billPending"
          );
          break;

        case "greeting":
          reply = getMessage(language, "greeting");
          break;

        case "help":
          reply = getMessage(language, "help");
          break;

        default:
          reply = getMessage(language, "unknown");
      }

      if (reply) {
        respond(reply);
      }
    },
    [
      activeBill,
      addMessage,
      cancelPayment,
      confirmPayment,
      isPaid,
      language,
      lastIntent,
      pendingPayment,
      reminder,
      respond,
    ]
  );

  const handleReminderSave = (value) => {
    const date =
      typeof value === "string" ? value : value?.date;

    if (!date) return;

    const newReminder = { date };

    setReminder(newReminder);

    try {
      localStorage.setItem(
        REMINDER_STORAGE_KEY,
        JSON.stringify(newReminder)
      );
    } catch {
      // Keep reminder in session state if storage is unavailable.
    }

    respond(
      getMessage(language, "reminderSaved", {
        date: formatDate(date),
      })
    );
  };

  const handleReminderRemove = () => {
    setReminder(null);

    try {
      localStorage.removeItem(REMINDER_STORAGE_KEY);
    } catch {
      // Ignore storage errors.
    }

    respond(getMessage(language, "reminderRemoved"));
  };

  const resetDemo = () => {
    setIsPaid(false);
    setReminder(null);
    setLastIntent(null);
    setPendingPayment(false);
    setPaymentResult(null);
    setIsPaymentModalOpen(false);

    stopSpeaking();
    stopListening();

    try {
      localStorage.removeItem(PAID_STORAGE_KEY);
      localStorage.removeItem(REMINDER_STORAGE_KEY);
    } catch {
      // Reset current session even if storage is unavailable.
    }

    setMessages([createWelcomeMessage(language)]);
  };

  const handleHelpEvent = useCallback(() => {
    const helpText = getMessage(language, "help");

    addMessage("assistant", helpText);
    speak(helpText);
  }, [addMessage, language, speak]);

  useEffect(() => {
    window.addEventListener("billsathi:help", handleHelpEvent);

    return () => {
      window.removeEventListener(
        "billsathi:help",
        handleHelpEvent
      );
    };
  }, [handleHelpEvent]);

  return (
    <div className="bs-app">
      <aside className="bs-sidebar">
        <div className="bs-brand">
          <div className="bs-brand-mark">
            <Zap size={21} />
          </div>

          <span>
            Bill<span>Sathi</span>
          </span>
        </div>

        <div className="bs-sidebar-section">
          <p className="bs-sidebar-label">WORKSPACE</p>

          <nav className="bs-sidebar-nav">
            <a className="bs-nav-item active" href="#overview">
              <Home size={18} />
              <span>Dashboard</span>
            </a>

            <a className="bs-nav-item" href="#bill">
              <Receipt size={18} />
              <span>My electricity bill</span>
            </a>

            <a className="bs-nav-item" href="#history">
              <FileText size={18} />
              <span>Bill history</span>
            </a>

            <a className="bs-nav-item" href="#reminders">
              <Bell size={18} />
              <span>Reminders</span>
            </a>
          </nav>
        </div>

        <div className="bs-sidebar-support">
          <div className="bs-support-icon">
            <Headphones size={19} />
          </div>

          <strong>Need assistance?</strong>

          <p>
            Ask BillSathi using your voice or type a message.
          </p>

          <button
            type="button"
            onClick={() =>
              handleMessage(
                language === "te-IN"
                  ? "సహాయం"
                  : language === "hi-IN"
                    ? "मदद"
                    : language === "ta-IN"
                      ? "உதவி"
                      : "help"
              )
            }
          >
            Get help
          </button>
        </div>

        <div className="bs-sidebar-footer">
          <ShieldCheck size={15} />
          <span>Secure demo workspace</span>
        </div>
      </aside>

      <main className="bs-main">
        <Header onReset={resetDemo} />

        <div className="bs-dashboard-content">
          <section className="bs-welcome" id="overview">
            <div>
              <div className="bs-welcome-tag">
                <Activity size={14} />
                YOUR SMART BILL ASSISTANT
              </div>

              <h2>
                Good day! Let&apos;s make bill management easier.
              </h2>

              <p>
                Check your electricity bill, understand your payment
                status, and stay on top of due dates — just by speaking.
              </p>
            </div>

            <div
              className="bs-welcome-art"
              aria-hidden="true"
            >
              <div className="bs-welcome-art-circle">
                <Zap size={37} />
              </div>
            </div>
          </section>

          <section
            className="bs-stat-grid"
            aria-label="Bill summary"
          >
            <article className="bs-stat-card">
              <div className="bs-stat-icon">
                <Receipt size={19} />
              </div>

              <span>Current bill</span>
              <strong>{formatCurrency(activeBill.amount)}</strong>
              <small>{activeBill.billingMonth}</small>
            </article>

            <article className="bs-stat-card">
              <div className="bs-stat-icon">
                <Clock3 size={19} />
              </div>

              <span>Payment status</span>

              <strong
                className={
                  isPaid
                    ? "bs-status-paid"
                    : "bs-status-pending"
                }
              >
                {isPaid ? "Paid" : "Pending"}
              </strong>

              <small>
                {isPaid
                  ? "Payment simulated"
                  : "Awaiting payment"}
              </small>
            </article>

            <article className="bs-stat-card">
              <div className="bs-stat-icon">
                <Bell size={19} />
              </div>

              <span>Due date</span>
              <strong>{formatDate(activeBill.dueDate)}</strong>

              <small>
                {reminder
                  ? "Reminder saved"
                  : "No reminder set"}
              </small>
            </article>
          </section>

          <section className="bs-work-grid">
            <div className="bs-voice-panel">
              <VoiceAssistant
                language={language}
                onLanguageChange={setLanguage}
                onSendMessage={handleMessage}
                speech={speech}
              />
            </div>

            <div className="bs-chat-window">
              <ConversationPanel
                messages={messages}
                isListening={speech.isListening}
                interimTranscript={speech.interimTranscript}
                onSpeakMessage={(message) => speak(message)}
              />
            </div>
          </section>

          <section className="bs-lower-grid">
            <div className="bs-bill-panel" id="bill">
              <BillOverview
                bill={activeBill}
                onPay={openPaymentConfirmation}
                onCheckStatus={() =>
                  handleMessage("What is my payment status?")
                }
              />
            </div>

            <div
              className="bs-reminder-panel"
              id="reminders"
            >
              <ReminderPanel
                reminder={reminder}
                onSave={handleReminderSave}
                onRemove={handleReminderRemove}
              />
            </div>
          </section>

          <section
            className="bs-history-panel"
            id="history"
          >
            <BillHistory
              bills={bills}
              currentBill={activeBill}
              previousBill={previousBill}
              onCompare={() =>
                handleMessage("Compare my bills")
              }
            />
          </section>

          <footer className="bs-dashboard-footer">
            <span>© 2026 BillSathi</span>

            <span>
              <ShieldCheck size={14} />
              Prototype • Sample data only • No real payments
            </span>
          </footer>
        </div>
      </main>

      <PaymentModal
        isOpen={isPaymentModalOpen}
        bill={activeBill}
        onConfirm={confirmPayment}
        onCancel={() => {
          if (paymentResult) {
            setIsPaymentModalOpen(false);
            setPaymentResult(null);
          } else {
            cancelPayment();
          }
        }}
        paymentResult={paymentResult}
      />
    </div>
  );
}
