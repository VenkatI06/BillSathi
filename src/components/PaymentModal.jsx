
import React, { useEffect } from "react";
import {
  CheckCircle2,
  CreditCard,
  ShieldCheck,
  X,
} from "lucide-react";
import { formatCurrency, formatDate } from "../data/sampleBills";

export default function PaymentModal({
  isOpen,
  bill,
  onConfirm,
  onCancel,
  paymentResult = null,
}) {
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onCancel?.();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onCancel]);

  if (!isOpen || !bill) return null;

  const isSuccessful = Boolean(paymentResult);

  const today = new Date();
  const localPaymentDate = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0"),
  ].join("-");

  return (
    <div
      className="bs-modal-overlay"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          onCancel?.();
        }
      }}
    >
      <section
        className="bs-payment-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="bs-payment-title"
      >
        <button
          className="bs-modal-close"
          type="button"
          onClick={onCancel}
          aria-label="Close payment dialog"
        >
          <X size={19} />
        </button>

        {isSuccessful ? (
          <>
            <div className="bs-payment-success-icon">
              <CheckCircle2 size={34} />
            </div>

            <p className="bs-payment-eyebrow">
              DEMO TRANSACTION
            </p>

            <h2 id="bs-payment-title">
              Payment successful!
            </h2>

            <p className="bs-payment-description">
              Your sample electricity bill has been marked as paid.
            </p>

            <div className="bs-receipt-card">
              <div className="bs-receipt-row">
                <span>Amount paid</span>
                <strong>{formatCurrency(bill.amount)}</strong>
              </div>

              <div className="bs-receipt-row">
                <span>Bill period</span>
                <strong>{bill.billingMonth}</strong>
              </div>

              <div className="bs-receipt-row">
                <span>Payment date</span>
                <strong>{formatDate(localPaymentDate)}</strong>
              </div>

              <div className="bs-receipt-row">
                <span>Reference ID</span>
                <strong>{paymentResult}</strong>
              </div>

              <div className="bs-receipt-status">
                <CheckCircle2 size={15} />
                Demo payment completed
              </div>
            </div>

            <p className="bs-payment-disclaimer">
              This is a simulated transaction. No money was transferred.
            </p>

            <button
              className="bs-payment-confirm"
              type="button"
              onClick={onCancel}
            >
              Done
            </button>
          </>
        ) : (
          <>
            <div className="bs-payment-icon">
              <CreditCard size={29} />
            </div>

            <p className="bs-payment-eyebrow">
              PAYMENT CONFIRMATION
            </p>

            <h2 id="bs-payment-title">
              Confirm your payment
            </h2>

            <p className="bs-payment-description">
              Please review the bill details before continuing.
            </p>

            <div className="bs-payment-amount">
              <span>Amount to pay</span>
              <strong>{formatCurrency(bill.amount)}</strong>
            </div>

            <div className="bs-payment-details">
              <div>
                <span>Consumer ID</span>
                <strong>{bill.consumerId}</strong>
              </div>

              <div>
                <span>Bill period</span>
                <strong>{bill.billingMonth}</strong>
              </div>

              <div>
                <span>Due date</span>
                <strong>{formatDate(bill.dueDate)}</strong>
              </div>
            </div>

            <div className="bs-payment-notice">
              <ShieldCheck size={18} />
              <span>
                Demo only. No real payment or bank transaction will occur.
              </span>
            </div>

            <div className="bs-payment-actions">
              <button
                className="bs-payment-cancel"
                type="button"
                onClick={onCancel}
              >
                Cancel
              </button>

              <button
                className="bs-payment-confirm"
                type="button"
                onClick={onConfirm}
              >
                <CheckCircle2 size={17} />
                Confirm demo payment
              </button>
            </div>

            <p className="bs-payment-footnote">
              Nothing will be marked as paid until you confirm.
            </p>
          </>
        )}
      </section>
    </div>
  );
}
