document.addEventListener('DOMContentLoaded', () => {
    console.log('Todo App Loaded!');
    
    const todoInput = document.getElementById('todoInput');
    const addBtn = document.getElementById('addBtn');
    
    fetchTodos();
    
    addBtn.addEventListener('click', addTodo);
    todoInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            addTodo();
        }
    });
});

async function fetchTodos() {
    try {
        const res = await fetch('/api/todos');
        const todos = await res.json();
        renderTodos(todos);
    } catch (err) {
        console.error('Error fetching todos:', err);
    }
}

function renderTodos(todos) {
    const list = document.getElementById('todoList');
    list.innerHTML = todos.map(todo => `
        <li class="${todo.completed ? 'completed' : ''}" data-id="${todo.id}">
            <input type="checkbox" ${todo.completed ? 'checked' : ''} 
                   onchange="toggleTodo(${todo.id})">
            <span>${escapeHtml(todo.title)}</span>
            <button onclick="deleteTodo(${todo.id})">Delete</button>
        </li>
    `).join('');
}

async function addTodo() {
    const input = document.getElementById('todoInput');
    const title = input.value.trim();
    
    if (!title) return;
    
    try {
        const res = await fetch('/api/todos', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ title })
        });
        
        if (res.ok) {
            input.value = '';
            fetchTodos();
        }
    } catch (err) {
        console.error('Error adding todo:', err);
    }
}

async function toggleTodo(id) {
    try {
        const res = await fetch(`/api/todos/${id}`, {
            method: 'PATCH'
        });
        
        if (res.ok) {
            fetchTodos();
        }
    } catch (err) {
        console.error('Error toggling todo:', err);
    }
}

async function deleteTodo(id) {
    try {
        const res = await fetch(`/api/todos/${id}`, {
            method: 'DELETE'
        });
        
        if (res.ok) {
            fetchTodos();
        }
    } catch (err) {
        console.error('Error deleting todo:', err);
    }
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}