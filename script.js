const statuses = ['todo', 'doing', 'done'];

let tasks = [
    { id: 1, title: 'Read MDN page on event delegation', priority: 'medium', status: 'todo', due: '2026-12-17' },
    { id: 2, title: 'Fix header spacing on mobile', priority: 'low', status: 'todo', due: '' },
    { id: 3, title: 'Write the render function', priority: 'high', status: 'doing', due: '2026-12-15' },
    { id: 4, title: 'Add move and delete buttons', priority: 'high', status: 'doing', due: '2026-12-16' },
    { id: 5, title: 'Push week 1 to GitHub', priority: 'medium', status: 'done', due: '2026-12-12' },
    { id: 6, title: 'Set up project folder', priority: 'low', status: 'done', due: '2026-12-10' }
];

const board = document.querySelector('.board');
const form = document.querySelector('#task-form');
const titleInput = document.querySelector('#task-input');
const priorityInput = document.querySelector('#task-priority');
const dueInput = document.querySelector('#task-due');
const errorMsg = document.querySelector('#form-error');

function formatDate(dateStr) {
    // new Date('2026-12-18') is read as UTC and can show the day before, so build it from the parts
    const [year, month, day] = dateStr.split('-');
    const date = new Date(year, month - 1, day);
    return date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
}

function render() {
    statuses.forEach(status => {
        const list = document.querySelector(`.task-list[data-status="${status}"]`);
        const columnTasks = tasks.filter(task => task.status === status);

        list.innerHTML = '';

        columnTasks.forEach(task => {
            const card = document.createElement('li');
            card.className = 'task-card';
            card.dataset.id = task.id;

            const due = task.due ? 'Due ' + formatDate(task.due) : 'No due date';

            card.innerHTML = `
                <h3 class="task-title" title="Double-click to edit"></h3>
                <div class="task-info">
                    <span class="priority priority-${task.priority}">${task.priority}</span>
                    <span class="due">${due}</span>
                </div>
                <div class="task-buttons">
                    <button data-action="left" title="Move left" ${status === 'todo' ? 'disabled' : ''}>&larr;</button>
                    <button data-action="right" title="Move right" ${status === 'done' ? 'disabled' : ''}>&rarr;</button>
                    <button data-action="delete" class="delete-btn">Delete</button>
                </div>
            `;

            // title is set with textContent so typing html in the form can't break the page
            card.querySelector('.task-title').textContent = task.title;

            list.appendChild(card);
        });

        document.querySelector(`#count-${status}`).textContent = `(${columnTasks.length})`;
    });
}

form.addEventListener('submit', e => {
    e.preventDefault();

    const title = titleInput.value.trim();
    if (!title) {
        errorMsg.textContent = "Task title can't be empty";
        return;
    }

    tasks.push({
        id: Date.now(),
        title: title,
        priority: priorityInput.value,
        status: 'todo',
        due: dueInput.value
    });

    errorMsg.textContent = '';
    form.reset();
    render();
});

// one listener for all the card buttons, even the ones added later
board.addEventListener('click', e => {
    const btn = e.target.closest('button');
    if (!btn) return;

    const id = Number(btn.closest('.task-card').dataset.id);
    const task = tasks.find(t => t.id === id);
    const action = btn.dataset.action;

    if (action === 'delete') {
        if (confirm(`Delete "${task.title}"?`)) {
            tasks = tasks.filter(t => t.id !== id);
        }
    } else {
        let index = statuses.indexOf(task.status);
        index += action === 'right' ? 1 : -1;

        if (index >= 0 && index < statuses.length) {
            task.status = statuses[index];
        }
    }

    render();
});

board.addEventListener('dblclick', e => {
    if (!e.target.classList.contains('task-title')) return;

    const id = Number(e.target.closest('.task-card').dataset.id);
    const task = tasks.find(t => t.id === id);

    const newTitle = prompt('Edit task', task.title);
    if (newTitle && newTitle.trim()) {
        task.title = newTitle.trim();
        render();
    }
});

render();
