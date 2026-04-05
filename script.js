const input = document.getElementById('todo-input');
const addBtn = document.getElementById('add-btn');
const todoList = document.getElementById('todo-list');

// 1. Load tasks from localStorage on startup
document.addEventListener('DOMContentLoaded', getTodos);

// 2. Add Task Event
addBtn.addEventListener('click', addTodo);

function addTodo() {
    if (input.value.trim() === "") return;

    const todoObj = {
        text: input.value,
        completed: false
    };

    createTodoElement(todoObj);
    saveLocalTodo(todoObj);
    input.value = "";
}

// 3. Create DOM Elements
function createTodoElement(todo) {
    const li = document.createElement('li');
    if (todo.completed) li.classList.add('completed');

    li.innerHTML = `
        <span class="task-text">${todo.text}</span>
        <i class="fas fa-trash delete-btn"></i>
    `;

    // Toggle Complete
    li.querySelector('.task-text').addEventListener('click', () => {
        li.classList.toggle('completed');
        updateLocalStatus(todo.text);
    });

    // Delete Task
    li.querySelector('.delete-btn').addEventListener('click', () => {
        li.remove();
        removeLocalTodo(todo.text);
    });

    todoList.appendChild(li);
}

// --- LocalStorage Functions ---

function saveLocalTodo(todo) {
    let todos = localStorage.getItem('todos') ? JSON.parse(localStorage.getItem('todos')) : [];
    todos.push(todo);
    localStorage.setItem('todos', JSON.stringify(todos));
}

function getTodos() {
    let todos = localStorage.getItem('todos') ? JSON.parse(localStorage.getItem('todos')) : [];
    todos.forEach(todo => createTodoElement(todo));
}

function removeLocalTodo(taskText) {
    let todos = JSON.parse(localStorage.getItem('todos'));
    const filteredTodos = todos.filter(t => t.text !== taskText);
    localStorage.setItem('todos', JSON.stringify(filteredTodos));
}

function updateLocalStatus(taskText) {
    let todos = JSON.parse(localStorage.getItem('todos'));
    todos.forEach(t => {
        if (t.text === taskText) t.completed = !t.completed;
    });
    localStorage.setItem('todos', JSON.stringify(todos));
}