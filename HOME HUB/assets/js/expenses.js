/* =========================
   DOM ELEMENTS
========================= */
const expenseTitleInput = document.getElementById("expenseTitle");
const expenseAmountInput = document.getElementById("expenseAmount");
const expenseDateInput = document.getElementById("expenseDate");
const addExpenseBtn = document.getElementById("addExpenseBtn");
const expensesList = document.getElementById("expensesList");

/* =========================
   RENDER EXPENSES
========================= */
function renderExpenses() {
  const expenses = getExpenses();
  expensesList.innerHTML = "";

  expenses.forEach(expense => {
    const li = document.createElement("li");

    li.innerHTML = `
      <span>
        <strong>${expense.title}</strong><br>
        Amount: ₹${expense.amount} |
        Date: ${expense.date || "—"}
      </span>
      <button onclick="deleteExpense(${expense.id})">Delete</button>
    `;

    expensesList.appendChild(li);
  });

  updateDashboard();
}

/* =========================
   ADD EXPENSE
========================= */
addExpenseBtn.addEventListener("click", () => {
  const title = expenseTitleInput.value.trim();
  const amount = Number(expenseAmountInput.value);
  const date = expenseDateInput.value;

  if (!title || amount <= 0) {
    alert("Please enter valid expense details");
    return;
  }

  startTransition();
  const expenses = getExpenses();
  expenses.push({
    id: generateId(),
    title,
    amount,
    date
  });

  saveExpenses(expenses);
  expenseTitleInput.value = "";
  expenseAmountInput.value = "";
  expenseDateInput.value = "";
  renderExpenses();
  endTransition();
});

/* =========================
   DELETE EXPENSE
========================= */
function deleteExpense(id) {
  startTransition();
  const expenses = getExpenses().filter(exp => exp.id !== id);
  saveExpenses(expenses);
  renderExpenses();
  endTransition();
}

/* =========================
   INITIAL RENDER
========================= */
renderExpenses();
