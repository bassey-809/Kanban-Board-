// TaskFlow - Week 2: add, move and delete tasks with JavaScript.
// The tasks array is the single source of truth. Never edit the cards
// directly: change the array, then call render() to redraw the board.

// Column order. Moving a task left or right just changes its index here.
const STATUSES = ['todo', 'doing', 'done'];

const PRIORITY_LABELS = {
    low: 'Low',
    medium: 'Medium',
    high: 'High'
};

// Sample tasks (these replace the hard-coded cards from Week 1).
let tasks = [
    { id: 1, title: 'Design the landing page wireframe', priority: 'high', status: 'todo', due: '2026-12-18' },
    { id: 2, title: 'Write user stories for sprint 2', priority: 'low', status: 'todo', due: '2026-12-22' },
    { id: 3, title: 'Build the board layout with CSS Grid', priority: 'medium', status: 'doing', due: '2026-12-16' },
    { id: 4, title: 'Set up the Git repository', priority: 'high', status: 'doing', due: '2026-12-15' },
    { id: 5, title: 'Create project folder and files', priority: 'medium', status: 'done', due: '2026-12-10' },
    { id: 6, title: 'Choose the colour palette', priority: 'low', status: 'done', due: '2026-12-11' }
];

// ===== DOM references =====
const board = document.getElementById('board');
const form = document.getElementById('task-form');
const titleInput = document.getElementById('task-input');
const prioritySelect = document.getElementById('task-priority');
const dueInput = document.getElementById('task-due');
const formError = document.getElementById('form-error');

// ===== Helpers =====

// Turn "2026-12-18" into "18 Dec 2026".
function formatDate(isoDate) {
    const [year, month, day] = isoDate.split('-').map(Number);
    const date = new Date(year, month - 1, day);
    return date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
}

function findTask(id) {
    return tasks.find(task => task.id === id);
}

// Build one task card element from a task object.
function createCard(task) {
    const card = document.createElement('li');
    card.className = 'task-card';
    card.dataset.id = task.id;

    const title = document.createElement('h3');
    title.className = 'task-title';
    title.textContent = task.title;
    title.title = 'Double-click to edit';

    const meta = document.createElement('div');
    meta.className = 'task-meta';

    const priority = document.createElement('span');
    priority.className = `priority priority-${task.priority}`;
    priority.textContent = PRIORITY_LABELS[task.priority];

    const due = document.createElement('time');
    due.className = 'task-due';
    if (task.due) {
        due.dateTime = task.due;
        due.textContent = `Due ${formatDate(task.due)}`;
    } else {
        due.textContent = 'No due date';
    }

    meta.append(priority, due);

    const actions = document.createElement('div');
    actions.className = 'task-actions';

    const index = STATUSES.indexOf(task.status);

    const leftBtn = createButton('move-left', '←', `Move "${task.title}" left`);
    leftBtn.disabled = index === 0;

    const rightBtn = createButton('move-right', '→', `Move "${task.title}" right`);
    rightBtn.disabled = index === STATUSES.length - 1;

    const deleteBtn = createButton('delete', 'Delete', `Delete "${task.title}"`);
    deleteBtn.classList.add('btn-delete');

    actions.append(leftBtn, rightBtn, deleteBtn);
    card.append(title, meta, actions);
    return card;
}

function createButton(action, text, label) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'btn-icon';
    button.dataset.action = action;
    button.textContent = text;
    button.setAttribute('aria-label', label);
    button.title = label;
    return button;
}

// ===== Render =====

// Clear every column, then add a card for each task in that column
// and update the column counts so they always match the data.
function render() {
    STATUSES.forEach(status => {
        const list = board.querySelector(`[data-list="${status}"]`);
        const count = board.querySelector(`[data-count="${status}"]`);
        const columnTasks = tasks.filter(task => task.status === status);

        list.innerHTML = '';
        columnTasks.forEach(task => list.appendChild(createCard(task)));
        count.textContent = `(${columnTasks.length})`;
    });
}

// ===== Actions =====

function addTask(title, priority, due) {
    tasks.push({
        id: Date.now(),
        title,
        priority,
        status: 'todo',
        due
    });
    render();
}

function moveTask(id, direction) {
    const task = findTask(id);
    if (!task) return;

    const newIndex = STATUSES.indexOf(task.status) + direction;
    if (newIndex < 0 || newIndex >= STATUSES.length) return;

    task.status = STATUSES[newIndex];
    render();
}

function deleteTask(id) {
    const task = findTask(id);
    if (!task) return;

    if (confirm(`Delete "${task.title}"?`)) {
        tasks = tasks.filter(t => t.id !== id);
        render();
    }
}

// ===== Event listeners =====

// Add a new task without reloading the page.
form.addEventListener('submit', event => {
    event.preventDefault();

    const title = titleInput.value.trim();
    if (title === '') {
        formError.textContent = 'Please enter a task title.';
        titleInput.classList.add('input-error');
        titleInput.focus();
        return;
    }

    addTask(title, prioritySelect.value, dueInput.value);

    form.reset();
    formError.textContent = '';
    titleInput.classList.remove('input-error');
    titleInput.focus();
});

// Clear the error message as soon as the user starts typing.
titleInput.addEventListener('input', () => {
    formError.textContent = '';
    titleInput.classList.remove('input-error');
});

// Event delegation: one click listener on the board handles every card button,
// including buttons on cards that are created later.
board.addEventListener('click', event => {
    const button = event.target.closest('button[data-action]');
    if (!button) return;

    const card = button.closest('.task-card');
    const id = Number(card.dataset.id);

    switch (button.dataset.action) {
        case 'move-left':
            moveTask(id, -1);
            break;
        case 'move-right':
            moveTask(id, 1);
            break;
        case 'delete':
            deleteTask(id);
            break;
    }
});

// Stretch goal: double-click a task title to edit it.
// Enter or clicking away saves, Escape cancels. Empty titles are ignored.
board.addEventListener('dblclick', event => {
    const titleEl = event.target.closest('.task-title');
    if (!titleEl) return;

    const card = titleEl.closest('.task-card');
    const task = findTask(Number(card.dataset.id));
    if (!task) return;

    const input = document.createElement('input');
    input.type = 'text';
    input.className = 'task-edit-input';
    input.value = task.title;
    input.setAttribute('aria-label', 'Edit task title');

    let finished = false;
    function finish(save) {
        if (finished) return;
        finished = true;

        const newTitle = input.value.trim();
        if (save && newTitle !== '') {
            task.title = newTitle;
        }
        render();
    }

    input.addEventListener('keydown', e => {
        if (e.key === 'Enter') finish(true);
        if (e.key === 'Escape') finish(false);
    });
    input.addEventListener('blur', () => finish(true));

    titleEl.replaceWith(input);
    input.focus();
    input.select();
});

// Draw the board for the first time.
render();
