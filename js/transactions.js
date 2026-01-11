const tableBody = document.getElementById("transactions-body");
const filter = document.getElementById("statusFilter");

function renderTransactions(filterValue) {
    tableBody.innerHTML = "";

    transactions
        .filter(tx => filterValue === "All" || tx.status === filterValue)
        .forEach(tx => {
            const row = document.createElement("tr");

            row.innerHTML = `
                <td>${tx.date}</td>
                <td>${tx.merchant}</td>
                <td>₹${tx.amount}</td>
                <td>${tx.status}</td>
            `;

            tableBody.appendChild(row);
        });
}

// Initial render
renderTransactions("All");

// Filter change handler
filter.addEventListener("change", () => {
    renderTransactions(filter.value);
});
