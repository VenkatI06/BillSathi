
import React from "react";
import {
  TrendingUp,
  TrendingDown,
  Minus,
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  Clock3,
} from "lucide-react";
import {
  formatCurrency,
  formatDate,
  compareBills,
} from "../data/sampleBills";

export default function BillHistory({
  bills = [],
  currentBill,
  previousBill,
  onCompare,
}) {
  const comparison = compareBills(currentBill, previousBill);

  const amountIncreased = comparison.amountDifference > 0;
  const amountDecreased = comparison.amountDifference < 0;

  const maxAmount = Math.max(
    ...bills.map((bill) => bill.amount),
    1
  );

  return (
    <div className="bs-history-content">
      <div className="bs-history-heading">
        <div>
          <div className="bs-section-eyebrow">
            <CalendarDays size={15} />
            BILL ACTIVITY
          </div>
          <h3>History & comparison</h3>
          <p>Review your sample billing history.</p>
        </div>

        <button
          type="button"
          className="bs-compare-action"
          onClick={onCompare}
        >
          Compare bills
          <ArrowRight size={15} />
        </button>
      </div>

      {comparison && (
        <div className="bs-comparison-card">
          <div className="bs-comparison-top">
            <div className="bs-comparison-icon">
              {amountIncreased ? (
                <TrendingUp size={20} />
              ) : amountDecreased ? (
                <TrendingDown size={20} />
              ) : (
                <Minus size={20} />
              )}
            </div>

            <div>
              <strong>Monthly comparison</strong>
              <span>
                {currentBill.billingMonth} vs {previousBill.billingMonth}
              </span>
            </div>
          </div>

          <div className="bs-comparison-stats">
            <div>
              <span>Current amount</span>
              <strong>{formatCurrency(currentBill.amount)}</strong>
            </div>
            <div>
              <span>Previous amount</span>
              <strong>{formatCurrency(previousBill.amount)}</strong>
            </div>
            <div>
              <span>Difference</span>
              <strong className={amountIncreased ? "is-increased" : "is-decreased"}>
                {amountIncreased ? "+" : ""}
                {formatCurrency(comparison.amountDifference)}
              </strong>
            </div>
          </div>

          <div className="bs-comparison-note">
            Consumption changed by{" "}
            <strong>
              {comparison.unitsDifference > 0 ? "+" : ""}
              {comparison.unitsDifference} units
            </strong>
            . A difference in amount alone does not establish its cause.
          </div>
        </div>
      )}

      <div className="bs-history-list">
        <div className="bs-history-list-heading">
          <strong>Recent bills</strong>
          <span>{bills.length} sample records</span>
        </div>

        {bills.length === 0 ? (
          <div className="bs-history-empty">
            No billing records available.
          </div>
        ) : (
          bills.map((bill) => {
            const paid = bill.status === "paid";
            const percentage = (bill.amount / maxAmount) * 100;

            return (
              <div className="bs-history-item" key={bill.id}>
                <div className="bs-history-month">
                  <div className="bs-history-icon">
                    <CalendarDays size={17} />
                  </div>
                  <div>
                    <strong>{bill.billingMonth}</strong>
                    <span>Due {formatDate(bill.dueDate)}</span>
                  </div>
                </div>

                <div className="bs-history-amount">
                  <strong>{formatCurrency(bill.amount)}</strong>
                  <span className={paid ? "is-paid" : "is-pending"}>
                    {paid ? (
                      <CheckCircle2 size={13} />
                    ) : (
                      <Clock3 size={13} />
                    )}
                    {paid ? "Paid" : "Pending"}
                  </span>
                </div>

                <div className="bs-history-bar">
                  <span style={{ width: `${percentage}%` }} />
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
