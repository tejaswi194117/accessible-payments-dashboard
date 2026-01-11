/*
  add.js
  Purpose:
  - Handle Add Transaction form
  - Save data to localStorage
*/

document.getElementById("transactionForm").addEventListener("submit", function (e) {
    e.preventDefault();

    // Read form values
    const date = this.elements[0].value;
    const merchant = this.elements[1].value;
    const amount = Number(this.elements[2].value);
    const status = this.elements[3].value;

    // Create new transaction object
    const newTransaction = { date, merchant, amount, status };

    // Get existing transactions
    const existing = JSON.parse(localStorage.getItem("transactions"));

    // Add new transaction
    existing.push(newTransaction);

    // Save back to localStorage
    localStorage.setItem("transactions", JSON.stringify(existing));

    // Confirmation for user
    alert("Transaction added successfully!");

    // Redirect to transactions page
    window.location.href = "transactions.html";
});
