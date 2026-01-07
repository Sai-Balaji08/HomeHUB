/* =========================
   LOCAL STORAGE KEYS
========================= */
const MEMBERS_KEY = "homehub_members";
const TASKS_KEY = "homehub_tasks";
const EXPENSES_KEY = "homehub_expenses";

/* =========================
   INITIALIZE STORAGE
========================= */
function initStorage() {
  if (!localStorage.getItem(MEMBERS_KEY)) {
    localStorage.setItem(MEMBERS_KEY, JSON.stringify([]));
  }
  if (!localStorage.getItem(TASKS_KEY)) {
    localStorage.setItem(TASKS_KEY, JSON.stringify([]));
  }
  if (!localStorage.getItem(EXPENSES_KEY)) {
    localStorage.setItem(EXPENSES_KEY, JSON.stringify([]));
  }
}

/* =========================
   GENERATE UNIQUE ID
========================= */
function generateId() {
  return Date.now();
}

/* =========================
   MEMBERS STORAGE
========================= */
function getMembers() {
  return JSON.parse(localStorage.getItem(MEMBERS_KEY));
}

function saveMembers(members) {
  localStorage.setItem(MEMBERS_KEY, JSON.stringify(members));
}

/* =========================
   TASKS STORAGE
========================= */
function getTasks() {
  return JSON.parse(localStorage.getItem(TASKS_KEY));
}

function saveTasks(tasks) {
  localStorage.setItem(TASKS_KEY, JSON.stringify(tasks));
}

/* =========================
   EXPENSES STORAGE
========================= */
function getExpenses() {
  return JSON.parse(localStorage.getItem(EXPENSES_KEY));
}

function saveExpenses(expenses) {
  localStorage.setItem(EXPENSES_KEY, JSON.stringify(expenses));
}

/* =========================
   PAGE TRANSITION HELPERS
========================= */
function startTransition() {
  document.getElementById("pageTransition").classList.add("active");
}

function endTransition() {
  setTimeout(() => {
    document.getElementById("pageTransition").classList.remove("active");
  }, 300);
}

/* =========================
   INIT ON LOAD
========================= */
initStorage();
