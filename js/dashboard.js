/*
  File: dashboard.js
  Purpose:
  - Calculate dashboard summary metrics
  - Render summary cards dynamically
*/

const totalTransactionsEl = document.getElementById("total-transactions");
const totalSpentEl = document.getElementById("total-spent");
const pendingCountEl = document.getElementById("pending-count");

// Calculate summary values
const totalTransactions = transactions.length;

const totalSpent = transactions
    .filter(tx => tx.status === "Success")
    .reduce((sum, tx) => sum + tx.amount, 0);

const pendingCount = transactions.filter(tx => tx.status === "Pending").length;

// Update UI
totalTransactionsEl.textContent = totalTransactions;
totalSpentEl.textContent = `₹${totalSpent}`;
pendingCountEl.textContent = pendingCount;
