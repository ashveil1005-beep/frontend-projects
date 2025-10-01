let tasks = [];
let currentFilter = 'all';

const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const taskList = document.getElementById('taskList');
const filterBtns = document.querySelectorAll('.filter-btn');

// Add new task
function addTask() {
  const text = taskInput.value.trim();
  if (!text) return;

  const task = { 
    id: Date.now(), 
    text, 
    completed: false 
  };

  tasks.push(task);
  taskInput.value = '';
  renderTasks();
}

// Toggle completed
function toggleTask(id) {
  tasks = tasks.map(task =>
    task.id === id ? { ...task, completed: !task.completed } : task
  );
  renderTasks();
}

// Delete task
function deleteTask(id) {
  tasks = tasks.filter(task => task.id !== id);
  renderTasks();
}

// Render tasks
function renderTasks() {
  const filteredTasks = tasks.filter(task => {
    if (currentFilter === 'active') return !task.completed;
    if (currentFilter === 'completed') return task.completed;
    return true;
  });

  if (filteredTasks.length === 0) {
    taskList.innerHTML = '<div class="empty-state">No tasks yet</div>';
  } else {
    taskList.innerHTML = filteredTasks.map(task => `
      <li class="task-item ${task.completed ? 'completed' : ''}">
        <span class="task-text" onclick="toggleTask(${task.id})">${task.text}</span>
        <button class="delete-btn" onclick="deleteTask(${task.id})">Delete</button>
      </li>
    `).join('');
  }

  updateStats();
}

// Update stats
function updateStats() {
  document.getElementById('totalTasks').textContent = tasks.length;
  document.getElementById('activeTasks').textContent = tasks.filter(t => !t.completed).length;
  document.getElementById('completedTasks').textContent = tasks.filter(t => t.completed).length;
}

// Events
addBtn.addEventListener('click', addTask);
taskInput.addEventListener('keypress', e => {
  if (e.key === 'Enter') addTask();
});

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentFilter = btn.dataset.filter;
    renderTasks();
  });
});

// Initial render
renderTasks();
