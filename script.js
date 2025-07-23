const form = document.getElementById("transaction-form");
const text = document.getElementById("text");
const amount = document.getElementById("amount");
const list = document.getElementById("transaction-list");
const balance = document.getElementById("balance");
const incomeEl = document.getElementById("income");
const expenseEl = document.getElementById("expense");

let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

function addTransaction(e) {
  e.preventDefault();

  const transaction = {
    id: Date.now(),
    text: text.value,
    amount: +amount.value,
  };

  transactions.push(transaction);
  saveData();
  renderTransactions();
  form.reset();
}

function deleteTransaction(id) {
  transactions = transactions.filter((t) => t.id !== id);
  saveData();
  renderTransactions();
}

function renderTransactions() {
  list.innerHTML = "";

  transactions.forEach((t) => {
    const sign = t.amount > 0 ? "+" : "-";
    const type = t.amount > 0 ? "income" : "expense";

    const item = document.createElement("li");
    item.classList.add("transaction", type);
    item.innerHTML = `
      ${t.text} <span>${sign}₹${Math.abs(t.amount)}</span>
      <button onclick="deleteTransaction(${t.id})">x</button>
    `;
    list.appendChild(item);
  });

  updateSummary();
}

function updateSummary() {
  const amounts = transactions.map((t) => t.amount);
  const total = amounts.reduce((acc, val) => acc + val, 0).toFixed(2);
  const income = amounts
    .filter((a) => a > 0)
    .reduce((a, b) => a + b, 0)
    .toFixed(2);
  const expense = amounts
    .filter((a) => a < 0)
    .reduce((a, b) => a + b, 0)
    .toFixed(2);

  balance.innerText = total;
  incomeEl.innerText = `₹${income}`;
  expenseEl.innerText = `₹${Math.abs(expense)}`;
}

function saveData() {
  localStorage.setItem("transactions", JSON.stringify(transactions));
}

form.addEventListener("submit", addTransaction);

renderTransactions();
