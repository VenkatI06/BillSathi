
import React, { useState } from "react";
import {
  Bell,
  CalendarDays,
  CheckCircle2,
  Info,
  Trash2,
} from "lucide-react";
import { formatDate } from "../data/sampleBills";

export default function ReminderPanel({
  reminder,
  onSave,
  onRemove,
}) {
  const todayString = new Date().toLocaleDateString("en-CA");

  const [selectedDate, setSelectedDate] = useState(
    reminder?.date || ""
  );
  const [error, setError] = useState("");

  const handleSave = (event) => {
    event.preventDefault();

    if (!selectedDate) {
      setError("Please select a reminder date.");
      return;
    }

    if (selectedDate < todayString) {
      setError("Please select today or a future date.");
      return;
    }

    setError("");
    onSave?.({ date: selectedDate });
  };

  const handleRemove = () => {
    setSelectedDate("");
    setError("");
    onRemove?.();
  };

  return (
    <div className="bs-reminder-content">
      <div className="bs-reminder-header">
        <div>
          <div className="bs-section-eyebrow">
            <Bell size={15} />
            BILL REMINDERS
          </div>
          <h3>Never miss a due date</h3>
          <p>Save a reminder date for your electricity bill.</p>
        </div>

        <div className="bs-reminder-heading-icon">
          <CalendarDays size={21} />
        </div>
      </div>

      {reminder ? (
        <div className="bs-saved-reminder">
          <div className="bs-saved-reminder-icon">
            <CheckCircle2 size={21} />
          </div>

          <div className="bs-saved-reminder-content">
            <span>REMINDER SAVED</span>
            <strong>{formatDate(reminder.date)}</strong>
            <small>Stored in this browser</small>
          </div>

          <button
            type="button"
            className="bs-remove-reminder"
            onClick={handleRemove}
            aria-label="Remove reminder"
            title="Remove reminder"
          >
            <Trash2 size={17} />
          </button>
        </div>
      ) : (
        <form className="bs-reminder-form" onSubmit={handleSave}>
          <label htmlFor="bs-reminder-date">Choose reminder date</label>

          <input
            id="bs-reminder-date"
            type="date"
            value={selectedDate}
            min={todayString}
            onChange={(event) => {
              setSelectedDate(event.target.value);
              setError("");
            }}
            required
          />

          {error && (
            <p className="bs-reminder-error">{error}</p>
          )}

          <button
            type="submit"
            className="bs-reminder-save"
            disabled={!selectedDate}
          >
            <Bell size={16} />
            Save reminder
          </button>
        </form>
      )}

      <div className="bs-reminder-info">
        <Info size={16} />
        <span>
          This prototype saves reminders in your browser. It does not send
          background notifications or alerts when the app is closed.
        </span>
      </div>
    </div>
  );
}
