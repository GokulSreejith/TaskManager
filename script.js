const taskForm = document.getElementById("task-form");
const taskInput = document.getElementById("task-input");
const taskList = document.getElementById("task-list");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks() {
	localStorage.setItem("tasks", JSON.stringify(tasks));
}

function renderTasks() {
	taskList.innerHTML = "";

	tasks.forEach((task, index) => {
	const li = document.createElement("li");
	if (task.completed) li.classList.add("completed");

	li.innerHTML = `
		<span>${task.text}</span>
		<div class="actions">
			<button onclick="toggleTask(${index})">${task.completed ? "Undo" : "Done"}</button>
			<button onclick="deleteTask(${index})">Delete</button>
		</div>
	`;

	taskList.appendChild(li);
	});
}

function addTask(e) {
	e.preventDefault();
	const taskText = taskInput.value.trim();
	if (taskText === "") return;

	tasks.push({text: taskText, completed: false});
	taskInput.value = "";
	saveTasks();
	renderTasks();
}

taskForm.addEventListener("submit", addTask);

renderTasks();

function toggleTask(index) {
	tasks[index].completed = !tasks[index].completed;
	saveTasks();
	renderTasks();
}

function deleteTask(index) {
	tasks.splice(index,1);
	saveTasks();
	renderTasks();
}
