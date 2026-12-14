# TaskFlow – Collaborative Sprint & Kanban Workspace

TaskFlow is a simple Kanban task board built with HTML, CSS and JavaScript. It organises tasks into three columns: **To Do**, **In Progress** and **Done**.

## Screenshots

**Desktop**

![TaskFlow board on desktop](screenshots/board-desktop.png)

**Mobile (375px)**

![TaskFlow board on mobile](screenshots/board-mobile.png)

## Features

### Week 2 – Add, move and delete tasks
- Tasks are stored in a JavaScript array – the single source of truth
- A `render()` function rebuilds the board from the array every time something changes
- Add a task with a title, priority and optional due date – the page does not reload
- Empty task titles are rejected with an error message
- Move tasks left and right between columns with the arrow buttons
- Delete a task after confirming
- Column counts always match the number of cards
- One click listener on the board handles every button (event delegation with `data-id`)
- Double-click a task title to edit it (Enter or click away to save, Escape to cancel)

### Week 1 – Layout
- Header with the TaskFlow name and an "Add task" form
- Three labelled columns – To Do, In Progress and Done – each with a task count
- Colour-coded priority labels (High, Medium, Low) using CSS variables
- Columns placed side by side with CSS Grid (`grid-template-columns: repeat(3, 1fr)`)
- Responsive layout: columns stack vertically on screens narrower than 700px

## Technologies Used

- HTML5 – page structure
- CSS3 – styling, CSS Grid, Flexbox, CSS variables and media queries
- JavaScript – arrays, DOM manipulation and event handling
- Git & GitHub – version control

## Project Structure

```text
Kanban-Board-/
├── index.html      # Page structure
├── style.css       # Styles and layout
├── script.js       # Task data, render() and event listeners
├── screenshots/    # Screenshots of the board
└── README.md
```

## How to Run

1. Clone or download this repository.
2. Open `index.html` in any modern browser.
3. Add a task with the form, use ← and → to move it between columns, and Delete to remove it.

No installation or build step is needed.

## Roadmap

- [x] Week 1 – Kanban board layout with HTML & CSS
- [x] Week 2 – Add, move and delete tasks with JavaScript
- [ ] Week 3 – Save tasks with localStorage, import starter data and search
- [ ] Week 4 – Drag-and-drop, polish and deploy

## Author

Daniel Bassey – built as part of the SkillMe Web Development Internship.
