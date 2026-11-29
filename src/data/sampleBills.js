
export const sampleBills = [
  {
    id: "BS10245-NOV",
    consumerId: "BS10245",
    provider: "Demo Electricity Board",
    billingMonth: "November 2026",
    amount: 1250,
    units: 165,
    dueDate: "2026-11-30",
    status: "pending",
    currency: "INR",
    isDemo: true
  },
  {
    id: "BS10245-OCT",
    consumerId: "BS10245",
    provider: "Demo Electricity Board",
    billingMonth: "October 2026",
    amount: 1080,
    units: 148,
    dueDate: "2026-10-30",
    status: "paid",
    currency: "INR",
    isDemo: true
  }
];

// The most recent bill is the current bill.
export const currentBill = sampleBills[0];

// Previous month's bill.
export const previousBill = sampleBills[1];

// All available demo bills.
export const getBillHistory = () => sampleBills;

// Find a bill using its ID.
export const getBillById = (billId) => {
  return sampleBills.find((bill) => bill.id === billId) || null;
};

// Calculate the difference between two bills.
export const compareBills = (current, previous) => {
  if (!current || !previous) {
    return null;
  }

  return {
    amountDifference: current.amount - previous.amount,
    unitsDifference: current.units - previous.units,
    percentageChange:
      previous.amount === 0
        ? 0
        : Number(
            (
              ((current.amount - previous.amount) / previous.amount) *
              100
            ).toFixed(2)
          )
  };
};

// Format an amount using Indian currency formatting.
export const formatCurrency = (amount) => {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0
  }).format(amount);
};

// Format the due date for display.
export const formatDate = (date) => {
  if (!date) return "Date unavailable";

  return new Date(`${date}T00:00:00`).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric"
  });
};
