// app.js - Simple Todo Application
// This script defines the core functionality for managing tasks and UI interactions.
// It runs automatically when included in the HTML page.

// ------------------------------------------------------------
// Task model
// ------------------------------------------------------------
class Task {
  /**
   * @param {number|string} id - Unique identifier for the task.
   * @param {string} text - The task description.
   * @param {boolean} [completed=false] - Completion state.
   */
  constructor(id, text, completed = false) {
    this.id = id; // unique identifier (timestamp or UUID)
    this.text = text;
    this.completed = completed;
  }
}

// ------------------------------------------------------------
// TaskStore – abstraction over localStorage
// ------------------------------------------------------------
const STORAGE_KEY = 'simpleTodoTasks';
const TaskStore = {
  /**
   * Load tasks from localStorage.
   * @returns {Task[]} Array of Task instances.
   */
  loadTasks() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      // Ensure we return an array of Task instances
      if (Array.isArray(parsed)) {
        return parsed.map(obj => new Task(obj.id, obj.text, obj.completed));
      }
      return [];
    } catch (e) {
      console.error('Failed to load tasks from localStorage:', e);
      return [];
    }
  },

  /**
   * Save an array of Task instances to localStorage.
   * @param {Task[]} tasks
   */
  saveTasks(tasks) {
    try {
      const serial = JSON.stringify(tasks);
      localStorage.setItem(STORAGE_KEY, serial);
    } catch (e) {
      console.error('Failed to save tasks to localStorage:', e);
    }
  }
};

// ------------------------------------------------------------
// UI Rendering Helpers
// ------------------------------------------------------------
/**
 * Create a DOM <li> element representing a task.
 * @param {Task} task
 * @returns {HTMLLIElement}
 */
function createTaskElement(task) {
  const li = document.createElement('li');
  li.dataset.taskId = task.id; // store id for later lookup
  li.className = 'task-item';

  const checkbox = document.createElement('input');
  checkbox.type = 'checkbox';
  checkbox.checked = task.completed;
  checkbox.className = 'task-checkbox';
  // associate label for accessibility (optional)

  const span = document.createElement('span');
  span.textContent = task.text;
  span.className = 'task-text';
  if (task.completed) {
    span.style.textDecoration = 'line-through';
    span.style.opacity = '0.6';
  }

  const deleteBtn = document.createElement('button');
  deleteBtn.type = 'button';
  deleteBtn.textContent = '✕'; // simple cross symbol
  deleteBtn.className = 'task-delete';
  deleteBtn.setAttribute('aria-label', 'Delete task');

  // Assemble
  li.appendChild(checkbox);
  li.appendChild(span);
  li.appendChild(deleteBtn);

  return li;
}

/**
 * Update the "items left" counter.
 */
function updateItemsLeft() {
  const tasks = TaskStore.loadTasks();
  const activeCount = tasks.filter(t => !t.completed).length;
  const counter = document.getElementById('items-left');
  if (counter) {
    counter.textContent = `${activeCount} item${activeCount !== 1 ? 's' : ''} left`;
  }
}

/**
 * Render tasks into the #task-list element according to the filter.
 * @param {string} [filter='all'] - one of 'all', 'active', 'completed'.
 */
function renderTasks(filter = 'all') {
  const taskList = document.getElementById('task-list');
  if (!taskList) return;

  const tasks = TaskStore.loadTasks();
  let filtered = tasks;
  if (filter === 'active') {
    filtered = tasks.filter(t => !t.completed);
  } else if (filter === 'completed') {
    filtered = tasks.filter(t => t.completed);
  }

  // Clear existing list
  taskList.innerHTML = '';

  // Append each task element
  filtered.forEach(task => {
    const li = createTaskElement(task);
    taskList.appendChild(li);
  });

  // Update the items left counter after rendering
  updateItemsLeft();
}

// ------------------------------------------------------------
// Event Listeners Setup
// ------------------------------------------------------------
function setupEventListeners() {
  // New task input handling
  const newTaskInput = document.getElementById('new-task-input');
  if (newTaskInput) {
    newTaskInput.addEventListener('keydown', e => {
      if (e.key === 'Enter') {
        const text = newTaskInput.value.trim();
        if (text !== '') {
          const tasks = TaskStore.loadTasks();
          const newTask = new Task(Date.now(), text, false);
          tasks.push(newTask);
          TaskStore.saveTasks(tasks);
          renderTasks(currentFilter);
          newTaskInput.value = '';
        }
      } else if (e.key === 'Escape') {
        newTaskInput.value = '';
      }
    });
  }

  // Delegated listeners for task list (checkboxes & delete buttons)
  const taskList = document.getElementById('task-list');
  if (taskList) {
    taskList.addEventListener('change', e => {
      // Checkbox change event
      if (e.target && e.target.matches('input[type="checkbox"].task-checkbox')) {
        const li = e.target.closest('li');
        if (!li) return;
        const taskId = li.dataset.taskId;
        const tasks = TaskStore.loadTasks();
        const task = tasks.find(t => String(t.id) === String(taskId));
        if (task) {
          task.completed = e.target.checked;
          TaskStore.saveTasks(tasks);
          renderTasks(currentFilter);
        }
      }
    });

    taskList.addEventListener('click', e => {
      // Delete button click
      if (e.target && e.target.matches('button.task-delete')) {
        const li = e.target.closest('li');
        if (!li) return;
        const taskId = li.dataset.taskId;
        let tasks = TaskStore.loadTasks();
        tasks = tasks.filter(t => String(t.id) !== String(taskId));
        TaskStore.saveTasks(tasks);
        renderTasks(currentFilter);
      }
    });
  }

  // Filter buttons
  const filtersContainer = document.getElementById('filters');
  if (filtersContainer) {
    filtersContainer.addEventListener('click', e => {
      if (e.target && e.target.matches('button[data-filter]')) {
        const selectedFilter = e.target.dataset.filter;
        // Update aria-pressed attributes
        const buttons = filtersContainer.querySelectorAll('button[data-filter]');
        buttons.forEach(btn => {
          btn.setAttribute('aria-pressed', btn === e.target ? 'true' : 'false');
          // Optional visual class
          btn.classList.toggle('active-filter', btn === e.target);
        });
        currentFilter = selectedFilter;
        renderTasks(currentFilter);
      }
    });
  }

  // Clear completed button
  const clearCompletedBtn = document.getElementById('clear-completed');
  if (clearCompletedBtn) {
    clearCompletedBtn.addEventListener('click', () => {
      let tasks = TaskStore.loadTasks();
      tasks = tasks.filter(t => !t.completed);
      TaskStore.saveTasks(tasks);
      renderTasks(currentFilter);
    });
  }
}

// ------------------------------------------------------------
// Application Initialization
// ------------------------------------------------------------
let currentFilter = 'all'; // default filter

document.addEventListener('DOMContentLoaded', () => {
  // Initial render
  renderTasks(currentFilter);
  // Setup all event listeners
  setupEventListeners();
});
