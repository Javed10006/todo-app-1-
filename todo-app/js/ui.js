

const taskList = document.getElementById("task-list");
const counter = document.getElementById("counter");
const statusMessage = document.getElementById("status-message");
const formMessage = document.getElementById("form-message");

// Show a message in the status area (loading, error or empty).
function showStatus(message, type) {
  statusMessage.textContent = message;
  statusMessage.className = "status-message " + type;
}


function clearStatus() {
  statusMessage.textContent = "";
  statusMessage.className = "status-message";
}

export function showLoading() {
  taskList.innerHTML = "";
  counter.textContent = "";
  showStatus("Loading your tasks...", "loading");
}

export function showError(message) {
  taskList.innerHTML = "";
  counter.textContent = "";
  showStatus(message, "error");
}


export function showFormMessage(message) {
  formMessage.textContent = message;
}

export function clearFormMessage() {
  formMessage.textContent = "";
}


export function updateCounter(tasks) {
  const completedCount = tasks.filter(function (task) {
    return task.completed;
  }).length;
  counter.textContent = completedCount + " of " + tasks.length + " completed";
}

// Build one task card (a <li>) from one task object.
function createTaskItem(task, onToggle, onDelete) {
  const item = document.createElement("li");
  item.className = "task-item";
  if (task.completed) {
    item.classList.add("completed"); // CSS makes completed tasks look different
  }

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.checked = task.completed;
  checkbox.id = "task-" + task.id;
  checkbox.addEventListener("change", function () {
    onToggle(task.id);
  });

  const label = document.createElement("label");
  label.htmlFor = checkbox.id;
  label.textContent = task.title; // textContent keeps the title safe from HTML injection

  const deleteButton = document.createElement("button");
  deleteButton.type = "button";
  deleteButton.className = "btn btn-delete";
  deleteButton.textContent = "Delete";
  deleteButton.setAttribute("aria-label", "Delete task: " + task.title);
  deleteButton.addEventListener("click", function () {
    onDelete(task.id);
  });

  item.append(checkbox, label, deleteButton);
  return item;
}

export function renderTasks(tasks, onToggle, onDelete) {
  taskList.innerHTML = ""; // clear the old list first
  updateCounter(tasks);

  if (tasks.length === 0) {
    showStatus("No tasks yet. Add your first task above.", "empty");
    return;
  }

  clearStatus();
  tasks.forEach(function (task) {
    taskList.appendChild(createTaskItem(task, onToggle, onDelete));
  });
}
