

import { fetchTasks } from "./api.js";
import {
  showLoading,
  showError,
  showFormMessage,
  clearFormMessage,
  renderTasks,
} from "./ui.js";

const form = document.getElementById("task-form");
const input = document.getElementById("task-input");


let tasks = [];

function render() {
  renderTasks(tasks, toggleTask, deleteTask);
}

function toggleTask(id) {
  tasks = tasks.map(function (task) {
    if (task.id === id) {
      return { ...task, completed: !task.completed };
    }
    return task;
  });
  render();
}

function deleteTask(id) {
  tasks = tasks.filter(function (task) {
    return task.id !== id;
  });
  render();
}
function addTask(event) {
  event.preventDefault(); 

  const title = input.value.trim();
  if (title === "") {
    showFormMessage("Please type a task title before adding.");
    return;
  }
  clearFormMessage();

  const newId = tasks.length > 0 ? Math.max(...tasks.map((task) => task.id)) + 1 : 1;
  tasks.push({ id: newId, title: title, completed: false });

  input.value = "";
  input.focus();
  render();
}
async function loadTasks() {
  showLoading();
  try {
    tasks = await fetchTasks();
    render();
  } catch (error) {
    showError(error.message);
  }
}
form.addEventListener("submit", addTask);
input.addEventListener("input", clearFormMessage);

loadTasks();
