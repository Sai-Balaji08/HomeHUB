/* =========================
   DOM ELEMENTS
========================= */
const memberInput = document.getElementById("memberName");
const addMemberBtn = document.getElementById("addMemberBtn");
const membersList = document.getElementById("membersList");

const taskTitleInput = document.getElementById("taskTitle");
const taskMemberSelect = document.getElementById("taskMember");
const taskDateInput = document.getElementById("taskDate");
const addTaskBtn = document.getElementById("addTaskBtn");
const tasksList = document.getElementById("tasksList");

/* =========================
   FAMILY MEMBERS LOGIC
========================= */
function renderMembers() {
  const members = getMembers();
  membersList.innerHTML = "";
  taskMemberSelect.innerHTML = `<option value="">Assign to</option>`;

  members.forEach(member => {
    // List
    const li = document.createElement("li");
    li.innerHTML = `
      <span>${member.name}</span>
      <button onclick="removeMember(${member.id})">Remove</button>
    `;
    membersList.appendChild(li);

    // Dropdown
    const option = document.createElement("option");
    option.value = member.id;
    option.textContent = member.name;
    taskMemberSelect.appendChild(option);
  });
}

addMemberBtn.addEventListener("click", () => {
  const name = memberInput.value.trim();
  if (!name) {
    alert("Please enter member name");
    return;
  }

  const members = getMembers();
  if (members.some(m => m.name.toLowerCase() === name.toLowerCase())) {
    alert("Member already exists");
    return;
  }

  startTransition();
  members.push({ id: generateId(), name });
  saveMembers(members);
  memberInput.value = "";
  renderMembers();
  endTransition();
});

function removeMember(id) {
  startTransition();
  let members = getMembers().filter(m => m.id !== id);
  saveMembers(members);

  // Remove tasks assigned to this member
  let tasks = getTasks().filter(t => t.memberId !== id);
  saveTasks(tasks);

  renderMembers();
  renderTasks();
  updateDashboard();
  endTransition();
}

/* =========================
   TASKS LOGIC
========================= */
function renderTasks() {
  const tasks = getTasks();
  const members = getMembers();
  tasksList.innerHTML = "";

  tasks.forEach(task => {
    const member = members.find(m => m.id === task.memberId);
    const li = document.createElement("li");

    li.innerHTML = `
      <span>
        <strong>${task.title}</strong><br>
        Assigned to: ${member ? member.name : "N/A"} |
        Due: ${task.dueDate || "—"} |
        Status: ${task.status}
      </span>
      <div>
        <button onclick="toggleTask(${task.id})">
          ${task.status === "pending" ? "Complete" : "Undo"}
        </button>
        <button onclick="deleteTask(${task.id})">Delete</button>
      </div>
    `;

    tasksList.appendChild(li);
  });

  updateDashboard();
}

addTaskBtn.addEventListener("click", () => {
  const title = taskTitleInput.value.trim();
  const memberId = Number(taskMemberSelect.value);
  const dueDate = taskDateInput.value;

  if (!title || !memberId) {
    alert("Please enter task and assign member");
    return;
  }

  startTransition();
  const tasks = getTasks();
  tasks.push({
    id: generateId(),
    title,
    memberId,
    dueDate,
    status: "pending"
  });

  saveTasks(tasks);
  taskTitleInput.value = "";
  taskMemberSelect.value = "";
  taskDateInput.value = "";
  renderTasks();
  endTransition();
});

function toggleTask(id) {
  startTransition();
  const tasks = getTasks().map(task => {
    if (task.id === id) {
      task.status = task.status === "pending" ? "completed" : "pending";
    }
    return task;
  });

  saveTasks(tasks);
  renderTasks();
  endTransition();
}

function deleteTask(id) {
  startTransition();
  const tasks = getTasks().filter(task => task.id !== id);
  saveTasks(tasks);
  renderTasks();
  endTransition();
}

/* =========================
   INITIAL RENDER
========================= */
renderMembers();
renderTasks();
