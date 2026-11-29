
import React, { useEffect, useRef } from "react";
import {
  Bot,
  User,
  Volume2,
  MessageCircle,
  Sparkles,
} from "lucide-react";

export default function ConversationPanel({
  messages = [],
  isListening = false,
  interimTranscript = "",
  onSpeakMessage,
}) {
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "end",
    });
  }, [messages, interimTranscript]);

  const formatTime = (value) => {
    if (!value) return "";

    const date = new Date(value);

    if (Number.isNaN(date.getTime())) return "";

    return date.toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <div className="bs-chat-panel">
      <div className="bs-chat-header">
        <div className="bs-chat-heading">
          <div className="bs-chat-icon">
            <Bot size={21} />
          </div>
          <div>
            <h3>Conversation</h3>
            <span>Your BillSathi assistant</span>
          </div>
        </div>

        <div className="bs-chat-status">
          <span />
          Active
        </div>
      </div>

      <div className="bs-chat-messages">
        {messages.length === 0 ? (
          <div className="bs-chat-empty">
            <div className="bs-chat-empty-icon">
              <MessageCircle size={27} />
            </div>
            <h3>Start a conversation</h3>
            <p>
              Ask BillSathi about your electricity bill or payment status.
            </p>
            <div className="bs-chat-suggestions">
              <span>Check my bill</span>
              <span>When is the due date?</span>
              <span>Is my bill paid?</span>
            </div>
          </div>
        ) : (
          messages.map((message, index) => {
            const isUser = message.role === "user";
            const content = message.content || message.text || "";

            return (
              <div
                key={message.id || index}
                className={`bs-message-row ${
                  isUser ? "bs-message-user" : "bs-message-assistant"
                }`}
              >
                <div className="bs-message-avatar">
                  {isUser ? <User size={16} /> : <Bot size={16} />}
                </div>

                <div className="bs-message-content">
                  <div className="bs-message-meta">
                    <strong>{isUser ? "You" : "BillSathi"}</strong>
                    <span>
                      {formatTime(message.timestamp || message.time)}
                    </span>
                  </div>

                  <div className="bs-message-bubble">
                    {content}
                  </div>

                  {!isUser && (
                    <button
                      type="button"
                      className="bs-message-speak"
                      onClick={() => onSpeakMessage?.(content)}
                      aria-label="Speak this response"
                    >
                      <Volume2 size={14} />
                      Listen
                    </button>
                  )}
                </div>
              </div>
            );
          })
        )}

        {isListening && (
          <div className="bs-listening-indicator">
            <div className="bs-listening-bubble">
              <span className="bs-listening-pulse" />
              <div>
                <strong>Listening...</strong>
                <p>{interimTranscript || "Speak now..."}</p>
              </div>
              <div className="bs-typing-dots">
                <span />
                <span />
                <span />
              </div>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      <div className="bs-chat-footer">
        <Sparkles size={14} />
        <span>BillSathi uses sample demo electricity data.</span>
      </div>
    </div>
  );
}
