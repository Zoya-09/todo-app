document.addEventListener("DOMContentLoaded", () => {
  renderTasks();
  document.getElementById("addBtn").addEventListener("click", addTask);
  document.getElementById("toggleDarkMode").addEventListener("click", toggleDarkMode);
  document.getElementById("filter").addEventListener("change", filterTaskList);
});

function addTask() {
  const taskInput = document.getElementById("taskInput");
  const dueDateInput = document.getElementById("dueDateInput");
  const priorityInput = document.getElementById("priorityInput");
  const taskText = taskInput.value.trim();
  const dueDate = dueDateInput.value;
  const priority = priorityInput.value;

  if (taskText === "") {
    alert("Please enter a task!");
    return;
  }

  const task = {
    text: taskText,
    due: dueDate,
    priority: priority,
    completed: false
  };

  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks.push(task);
  localStorage.setItem("tasks", JSON.stringify(tasks));

  taskInput.value = "";
  dueDateInput.value = "";
  priorityInput.value = "Low";
  renderTasks();
}

function renderTasks() {
  const taskList = document.getElementById("taskList");
  taskList.innerHTML = "";

  const tasks = JSON.parse(localStorage.getItem("tasks")) || [];

  tasks.forEach((task, index) => {
    const li = document.createElement("li");
    li.className = task.completed ? "completed" : "";

    li.innerHTML = `
      <span>${task.text}</span>
      <small>🕒 ${task.due || "No due date"}</small>
      <small>Priority: <strong>${task.priority}</strong></small>
    `;

    const btnWrapper = document.createElement("div");

    const completeBtn = document.createElement("button");
    completeBtn.innerText = "✔️";
    completeBtn.onclick = () => toggleComplete(index);
    btnWrapper.appendChild(completeBtn);

    const delBtn = document.createElement("button");
    delBtn.innerText = "Delete";
    delBtn.classList.add("delete-btn");
    delBtn.onclick = () => deleteTask(index);
    btnWrapper.appendChild(delBtn);

    const editBtn = document.createElement("button");
    editBtn.innerText = "Edit";
    editBtn.classList.add("edit-btn");
    editBtn.onclick = () => editTask(index);
    btnWrapper.appendChild(editBtn);

    li.appendChild(btnWrapper);
    taskList.appendChild(li);
  });

  updateTaskSummary();
  filterTaskList(); // Apply current filter after rendering
}

function toggleComplete(index) {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks[index].completed = !tasks[index].completed;
  localStorage.setItem("tasks", JSON.stringify(tasks));
  renderTasks();
}

function deleteTask(index) {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks.splice(index, 1);
  localStorage.setItem("tasks", JSON.stringify(tasks));
  renderTasks();
}

function editTask(index) {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  const task = tasks[index];

  document.getElementById("taskInput").value = task.text;
  document.getElementById("dueDateInput").value = task.due;
  document.getElementById("priorityInput").value = task.priority;

  tasks.splice(index, 1); // remove it to re-add after editing
  localStorage.setItem("tasks", JSON.stringify(tasks));
  renderTasks();
}

function updateTaskSummary() {
  const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  document.getElementById("totalTasks").innerText = tasks.length;
  document.getElementById("completedTasks").innerText = tasks.filter(t => t.completed).length;
}

function filterTaskList() {
  const filter = document.getElementById("filter").value;
  const tasks = document.querySelectorAll("#taskList li");

  tasks.forEach(task => {
    const isCompleted = task.classList.contains("completed");

    if (filter === "all") {
      task.style.display = "flex";
    } else if (filter === "completed" && isCompleted) {
      task.style.display = "flex";
    } else if (filter === "incomplete" && !isCompleted) {
      task.style.display = "flex";
    } else {
      task.style.display = "none";
    }
  });
}

function toggleDarkMode() {
  const body = document.body;
  body.classList.toggle("dark-mode");
  const btn = document.getElementById("toggleDarkMode");
  btn.innerText = body.classList.contains("dark-mode") ? "🌞 Light Mode" : "🌈 Dark Mode";
}
