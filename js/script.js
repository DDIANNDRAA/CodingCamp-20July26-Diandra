let transactions = [];

const form = document.querySelector("form");

const itemName = document.getElementById("itemName");

const amount = document.getElementById("amount");

const category = document.getElementById("category");

const balance = document.getElementById("balance");

const transactionList = document.getElementById("transactionList");

const chartCanvas = document.getElementById("expenseChart");

let expenseChart;

function renderTransactions() {

    transactionList.innerHTML = "";

    transactions.forEach(function (transaction, index) {

        const div = document.createElement("div");

        div.classList.add("transaction");

        div.innerHTML = `
            <div>
                <strong>${transaction.name}</strong><br>
                Rp ${transaction.amount}<br>
                ${transaction.category}
            </div>

            <button 
                class="delete-btn"
                onclick="deleteTransaction(${index})">
                Delete
            </button>
        `;

        transactionList.appendChild(div);

    });

}

function updateBalance() {

    let total = 0;

    transactions.forEach(function (transaction) {

        total += transaction.amount;

    });

    balance.textContent = "Rp " + total.toLocaleString("id-ID");

}

function updateChart() {

    const categoryTotal = {};

    transactions.forEach(function (transaction) {

        if (categoryTotal[transaction.category]) {

            categoryTotal[transaction.category] += transaction.amount;

        } else {

            categoryTotal[transaction.category] = transaction.amount;

        }

    });

    const labels = Object.keys(categoryTotal);

    const data = Object.values(categoryTotal);

    if (expenseChart) {

        expenseChart.destroy();

    }

    expenseChart = new Chart(chartCanvas, {

        type: "pie",

        data: {

            labels: labels,

            datasets: [{

                data: data

            }]

        }

    });

}
function saveTransactions() {

    localStorage.setItem("transactions", JSON.stringify(transactions));

}

form.addEventListener("submit", function (event) {

    event.preventDefault();

    const item = itemName.value;

    const money = amount.value;

    const selectedCategory = category.value;

    if (item === "" || money === "" || selectedCategory === "") {

        alert("Please fill in all fields!");

        return;

    }
    const transaction = {

        name: item,

        amount: Number(money),

        category: selectedCategory

    };

    transactions.push(transaction);

    saveTransactions();

    renderTransactions();

    updateBalance();

    updateChart();

    form.reset();

});

function deleteTransaction(index) {

    transactions.splice(index, 1);

    saveTransactions();

    renderTransactions();

    updateBalance();

    updateChart();

}

const savedTransactions = localStorage.getItem("transactions");

if (savedTransactions) {

    transactions = JSON.parse(savedTransactions);

    renderTransactions();

    updateBalance();

    updateChart();
}
