/* =========================
   DASHBOARD ELEMENTS
========================= */
const totalTasksEl = document.getElementById("totalTasks");
const completedTasksEl = document.getElementById("completedTasks");
const pendingTasksEl = document.getElementById("pendingTasks");
const totalExpensesEl = document.getElementById("totalExpenses");

/* =========================
   UPDATE DASHBOARD
========================= */
function updateDashboard() {
  const tasks = getTasks();
  const expenses = getExpenses();

  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(t => t.status === "completed").length;
  const pendingTasks = tasks.filter(t => t.status === "pending").length;

  const totalExpenses = expenses.reduce((sum, exp) => sum + exp.amount, 0);

  totalTasksEl.textContent = totalTasks;
  completedTasksEl.textContent = completedTasks;
  pendingTasksEl.textContent = pendingTasks;
  totalExpensesEl.textContent = totalExpenses;
}

/* =========================
   INITIAL LOAD
========================= */
updateDashboard();
