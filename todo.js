// =============================
// DOM Elements
// =============================

const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");

const taskCount = document.getElementById("taskCount");
const clearCompleted = document.getElementById("clearCompleted");

const filterButtons = document.querySelectorAll(".filter-btn");

// =============================
// App State
// =============================

let tasks = [];

let currentFilter = "all";

// =============================
// Add New Task
// =============================

function addTask() {

    const text = taskInput.value.trim();

    if (text === "") {

        alert("Please enter a task.");

        return;
    }

    const task = {

        id: Date.now(),

        text: text,

        completed: false

    };

    tasks.push(task);

    saveTasks();

    renderTasks();

    console.log(tasks);

    taskInput.value = "";

    taskInput.focus();

}

// =============================
// Button Click
// =============================

addTaskBtn.addEventListener("click", addTask);

// =============================
// Enter Key Support
// =============================

taskInput.addEventListener("keypress", function (event) {

    if (event.key === "Enter") {

        addTask();

    }

});

// =============================
// Render Tasks
// =============================

function renderTasks() {

    taskList.innerHTML = "";

let filteredTasks = tasks;

if (currentFilter === "active") {

    filteredTasks = tasks.filter(function(task){
        return !task.completed;
    });

} else if (currentFilter === "completed") {

    filteredTasks = tasks.filter(function(task){
        return task.completed;
    });

}

// =============================
// Empty State
// =============================

if (filteredTasks.length === 0) {

    taskList.innerHTML = `
        <li class="empty-message">
            📋 No tasks found.
        </li>
    `;

    taskCount.textContent = "0 Tasks";

    return;

}


filteredTasks.forEach(function(task){

    const li = document.createElement("li");

    li.className = task.completed ? "task completed" : "task";

    li.dataset.id = task.id;

    li.innerHTML = `
        <span>${task.text}</span>

        <div class="task-actions">

            <button class="complete-btn">✓</button>

            <button class="edit-btn">Edit</button>

            <button class="delete-btn">Delete</button>

        </div>
    `;

    taskList.appendChild(li);

});

    taskCount.textContent =
        `${filteredTasks.length} ${filteredTasks.length === 1 ? "Task" : "Tasks"}`;

}

// =============================
// Delete Task
// =============================

taskList.addEventListener("click", function(event){

    if(event.target.classList.contains("delete-btn")){

        const taskId = Number(
            event.target
            .closest(".task")
            .dataset.id
        );

        tasks = tasks.filter(function(task){

            return task.id !== taskId;

        });

        saveTasks();

        renderTasks();

    }

});

// =============================
// Complete Task
// =============================

taskList.addEventListener("click", function(event){

    if(event.target.classList.contains("complete-btn")){

        const taskId = Number(
            event.target
            .closest(".task")
            .dataset.id
        );

        tasks = tasks.map(function(task){

            if(task.id === taskId){

                task.completed = !task.completed;

            }

            return task;

        });

        saveTasks();

        renderTasks();

    }

});

// =============================
// Edit Task
// =============================

taskList.addEventListener("click", function(event){

    if(event.target.classList.contains("edit-btn")){

        const taskId = Number(
            event.target
            .closest(".task")
            .dataset.id
        );

        const task = tasks.find(function(task){
            return task.id === taskId;
        });

        const newText = prompt("Edit your task:", task.text);

        if(newText !== null && newText.trim() !== ""){

            task.text = newText.trim();

            saveTasks();

            renderTasks();

        }

    }

});

// =============================
// Save Tasks
// =============================

function saveTasks(){

    localStorage.setItem("tasks", JSON.stringify(tasks));

}

// =============================
// Load Tasks
// =============================

function loadTasks(){

    const savedTasks = localStorage.getItem("tasks");

    if(savedTasks){

        tasks = JSON.parse(savedTasks);

    }

    renderTasks();

}

// =============================
// Filter Tasks
// =============================

filterButtons.forEach(function(button){

    button.addEventListener("click", function(){

        filterButtons.forEach(function(btn){

            btn.classList.remove("active");

        });

        button.classList.add("active");

        currentFilter = button.dataset.filter;

        renderTasks();

    });

});

// =============================
// Clear Completed Tasks
// =============================

clearCompleted.addEventListener("click", function(){

    console.log("Before:", tasks);

    tasks = tasks.filter(function(task){
        return !task.completed;
    });

    console.log("After:", tasks);

    saveTasks();
    renderTasks();

});

loadTasks();