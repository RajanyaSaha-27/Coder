# SimpleTodoApp

A lightweight, **pure‑HTML/CSS/JavaScript** Todo application that runs entirely in the browser.  No build steps, no external dependencies, and tasks are persisted locally using `localStorage`.

---

## Tech Stack
- **HTML5** – markup and structure.
- **CSS3** – styling (see `styles.css`).
- **JavaScript (ES6+)** – core logic and UI interactions (see `app.js`).

---

## Features
- ✅ Add new tasks via the input box (press **Enter**).
- ✅ Mark tasks as completed with a checkbox.
- ✅ Delete individual tasks.
- ✅ Filter view between **All**, **Active**, and **Completed** tasks.
- ✅ Clear all completed tasks with a single button.
- ✅ Keyboard shortcuts:
  - **Enter** – add a new task.
  - **Escape** – clear the input field.
- ✅ Persistent storage – tasks survive page reloads via `localStorage`.
- ✅ Responsive layout – works on desktop and mobile browsers.

---

## Setup Instructions
1. **Clone the repository**
   ```bash
   git clone https://github.com/your‑username/simple-todo-app.git
   cd simple-todo-app
   ```
2. **Open the app**
   - Open `index.html` in any modern web browser (Chrome, Firefox, Edge, Safari, etc.).
   - No additional build tools, package managers, or servers are required.

---

## Usage Guide
### Adding a Task
1. Click the input field at the top of the page.
2. Type your task description.
3. Press **Enter** – the task appears in the list.
4. Press **Escape** to clear the input without adding.

### Completing a Task
- Click the checkbox next to a task. Completed tasks are shown with a line‑through style and reduced opacity.

### Deleting a Task
- Click the **✕** button on the right side of a task to remove it permanently.

### Filtering Tasks
- Use the **All**, **Active**, and **Completed** buttons at the bottom to change the visible list.
- The active filter button is highlighted.

### Clearing Completed Tasks
- Click the **Clear completed** button to remove all tasks that are marked as completed.

---

## Code Structure
| File | Purpose |
|------|---------|
| `index.html` | The main HTML page. Contains the markup for the input field, task list (`<ul id="task-list">`), filter buttons, and the *items left* counter. It loads `styles.css` and `app.js`.
| `styles.css` | All visual styling – layout, colors, responsive behavior, and simple animations for task items.
| `app.js` | Core JavaScript logic:
| | • **Task model** – `class Task` representing a single todo item.
| | • **TaskStore** – abstraction over `localStorage` for loading/saving tasks.
| | • **Rendering helpers** – `createTaskElement`, `renderTasks`, `updateItemsLeft`.
| | • **Event listeners** – handle adding tasks, toggling completion, deleting, filtering, and clearing completed tasks.
| | • **Application initialization** – sets the default filter, renders stored tasks, and wires up all listeners on `DOMContentLoaded`.

The modules interact as follows:
1. On page load, `app.js` reads any persisted tasks via `TaskStore.loadTasks()`.
2. `renderTasks()` builds the DOM list based on the current filter.
3. User actions trigger event listeners that modify the in‑memory task array, persist changes with `TaskStore.saveTasks()`, and re‑render the UI.

---

## Contributing (Optional)
Contributions are welcome! Feel free to:
- Open an issue to discuss a feature or bug.
- Fork the repository, make improvements, and submit a pull request.
- Ensure any new code follows the existing coding style (ES6 classes, `const/let`, and clear comments).

---

## License
[MIT License] – *Replace this placeholder with the actual license file when ready.*
