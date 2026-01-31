/* ===== Select Elements ===== */
const balanceEl = document.getElementById("balance");
const incomeEl = document.getElementById("income");
const expenseEl = document.getElementById("expense");

const form = document.getElementById("transaction-form");
const descriptionInput = document.getElementById("description");
const amountInput = document.getElementById("amount");
const typeInput = document.getElementById("type");

const transactionList = document.getElementById("transaction-list");
const chartIncome = document.getElementById("chart-income");
const chartExpense = document.getElementById("chart-expense");

/* ===== Transactions Storage ===== */
let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

/* ===== Add Transaction ===== */
form.addEventListener("submit", function (e) {
  e.preventDefault();

  const description = descriptionInput.value.trim();
  const amount = Number(amountInput.value);
  const type = typeInput.value;

  if (description === "" || amount <= 0) return;

  const transaction = {
    id: Date.now(),
    description,
    amount,
    type
  };

  transactions.push(transaction);
  saveTransactions();
  updateUI();

  form.reset();
});

/* ===== Save to LocalStorage ===== */
function saveTransactions() {
  localStorage.setItem("transactions", JSON.stringify(transactions));
}

/* ===== Delete Transaction ===== */
function deleteTransaction(id) {
  transactions = transactions.filter(t => t.id !== id);
  saveTransactions();
  updateUI();
}

/* ===== Update Balance ===== */
function updateBalance() {
  let income = 0;
  let expense = 0;

  transactions.forEach(t => {
    if (t.type === "income") {
      income += t.amount;
    } else {
      expense += t.amount;
    }
  });

  const balance = income - expense;

  balanceEl.textContent = balance.toFixed(2) + " DT";
  incomeEl.textContent = income.toFixed(2) + " DT";
  expenseEl.textContent = expense.toFixed(2) + " DT";

  return { income, expense };
}

/* ===== Display Transactions ===== */
function displayTransactions() {
  transactionList.innerHTML = "";

  transactions.forEach(t => {
    const li = document.createElement("li");
    li.classList.add(t.type);

    li.innerHTML = `
      <span>${t.description}</span>
      <span>${t.type === "income" ? "+" : "-"}${t.amount} DT</span>
      <button onclick="deleteTransaction(${t.id})">✖</button>
    `;

    transactionList.appendChild(li);
  });
}

/* ===== Update Chart ===== */
function updateChart(income, expense) {
  chartIncome.style.width = income + "px";
  chartExpense.style.width = expense + "px";
}

/* ===== Update UI ===== */
function updateUI() {
  const { income, expense } = updateBalance();
  displayTransactions();
  updateChart(income, expense);
}

/* ===== Init App ===== */
updateUI();
