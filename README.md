# TaskFlow

A simple Kanban board I'm building for my SkillMe web dev internship. Tasks go in three columns: To Do, In Progress and Done.

Built with plain HTML, CSS and JavaScript (no frameworks).

![Board on desktop](screenshots/board-desktop.png)

<img src="screenshots/board-mobile.png" alt="Board on mobile" width="250">

## What it does

- Add a task with a title, priority and due date (empty titles aren't allowed)
- Move tasks between columns with the arrow buttons
- Delete a task (it asks first)
- Double-click a task title to rename it
- Each column shows how many tasks it has
- Columns stack on small screens

All the tasks are kept in an array in `script.js`. When something changes I update the array and call `render()`, which redraws the board. The card buttons use one click listener on the board and a `data-id` on each card to know which task was clicked.

## How to run

Download or clone the repo and open `index.html` in your browser. Nothing to install.

## Files

- `index.html` - page layout
- `style.css` - styles
- `script.js` - tasks array, render() and the event listeners
- `screenshots/` - screenshots of the board

## Progress

- Week 1: layout with HTML and CSS (done)
- Week 2: add, move and delete tasks with JavaScript (done)
- Week 3: save tasks, import sample tasks, search
- Week 4: drag and drop, then deploy
