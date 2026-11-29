
import React from "react";
import {
  Receipt,
  CalendarDays,
  Zap,
  UserRound,
  CreditCard,
  CheckCircle2,
  Clock3,
  ArrowUpRight,
} from "lucide-react";
import { formatCurrency, formatDate } from "../data/sampleBills";

export default function BillOverview({
  bill,
  onPay,
  onCheckStatus,
}) {
  if (!bill) return null;

  const isPaid = bill.status === "paid";

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const dueDate = new Date(`${bill.dueDate}T00:00:00`);
  const daysRemaining = Math.ceil(
    (dueDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24)
  );

  return (
    <div className="bs-bill-overview">
      <div className="bs-bill-header">
        <div>
          <div className="bs-section-eyebrow">
            <Receipt size={15} />
            ELECTRICITY BILL
          </div>
          <h3>Your current bill</h3>
          <p>{bill.provider}</p>
        </div>

        <div
          className={`bs-bill-status ${
            isPaid ? "is-paid" : "is-pending"
          }`}
        >
          {isPaid ? <CheckCircle2 size={14} /> : <Clock3 size={14} />}
          {isPaid ? "Paid" : "Pending"}
        </div>
      </div>

      <div className="bs-bill-amount-block">
        <span>Amount payable</span>
        <strong>{formatCurrency(bill.amount)}</strong>
        <small>{bill.billingMonth}</small>
      </div>

      <div className="bs-bill-details">
        <div className="bs-bill-detail">
          <CalendarDays size={17} />
          <div>
            <span>Due date</span>
            <strong>{formatDate(bill.dueDate)}</strong>
          </div>
        </div>

        <div className="bs-bill-detail">
          <Zap size={17} />
          <div>
            <span>Units consumed</span>
            <strong>{bill.units} kWh</strong>
          </div>
        </div>

        <div className="bs-bill-detail">
          <UserRound size={17} />
          <div>
            <span>Consumer ID</span>
            <strong>{bill.consumerId}</strong>
          </div>
        </div>

        <div className="bs-bill-detail">
          <Receipt size={17} />
          <div>
            <span>Bill reference</span>
            <strong>{bill.id}</strong>
          </div>
        </div>
      </div>

      <div className="bs-bill-deadline">
        {isPaid ? (
          <>
            <CheckCircle2 size={16} />
            This sample bill is marked as paid.
          </>
        ) : daysRemaining > 0 ? (
          <>
            <Clock3 size={16} />
            {daysRemaining} day{daysRemaining === 1 ? "" : "s"} remaining
            until the due date.
          </>
        ) : daysRemaining === 0 ? (
          <>
            <Clock3 size={16} />
            Payment is due today.
          </>
        ) : (
          <>
            <Clock3 size={16} />
            This sample bill is overdue by {Math.abs(daysRemaining)} day
            {Math.abs(daysRemaining) === 1 ? "" : "s"}.
          </>
        )}
      </div>

      <div className="bs-bill-actions">
        {!isPaid && (
          <button
            type="button"
            className="bs-bill-pay-button"
            onClick={onPay}
          >
            <CreditCard size={17} />
            Pay sample bill
            <ArrowUpRight size={16} />
          </button>
        )}

        <button
          type="button"
          className="bs-bill-status-button"
          onClick={onCheckStatus}
        >
          Check payment status
        </button>
      </div>

      <p className="bs-bill-disclaimer">
        Sample electricity bill for demonstration only. No real utility
        account is connected.
      </p>
    </div>
  );
}
