/*
  data.js
  Purpose:
  - Central data layer
  - Uses localStorage to persist transactions
*/

// Default transactions (used only once)
const defaultTransactions = [
    { date: "2026-01-05", merchant: "Amazon", amount: 1299, status: "Success" },
    { date: "2026-01-06", merchant: "Netflix", amount: 499, status: "Success" },
    { date: "2026-01-07", merchant: "UPI Transfer", amount: 2000, status: "Pending" }
];

// Initialize localStorage if empty
if (!localStorage.getItem("transactions")) {
    localStorage.setItem("transactions", JSON.stringify(defaultTransactions));
}

// Read transactions from localStorage
let transactions = JSON.parse(localStorage.getItem("transactions"));
