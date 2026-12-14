# TaskFlow – Collaborative Sprint & Kanban Workspace

TaskFlow is a simple Kanban task board built with HTML, CSS and JavaScript. It organises tasks into three columns: **To Do**, **In Progress** and **Done**.

## Screenshots

**Desktop**

![TaskFlow board on desktop](screenshots/board-desktop.png)

**Mobile (375px)**

![TaskFlow board on mobile](screenshots/board-mobile.png)

## Features (Week 1)

- Header with the TaskFlow name and an "Add task" form (title input, priority dropdown and button – not functional yet)
- Three labelled columns – To Do, In Progress and Done – each with a task count
- Six sample task cards, each with a title, priority label and due date
- Colour-coded priority labels (High, Medium, Low) using CSS variables
- Columns placed side by side with CSS Grid (`grid-template-columns: repeat(3, 1fr)`)
- Responsive layout: columns stack vertically on screens narrower than 700px
- Semantic HTML with no inline styles

## Technologies Used

- HTML5 – page structure
- CSS3 – styling, CSS Grid, Flexbox, CSS variables and media queries
- JavaScript – interactivity (coming in Week 2)
- Git & GitHub – version control

## Project Structure

```text
Kanban-Board-/
├── index.html      # Page structure
├── style.css       # Styles and layout
├── script.js       # JavaScript (Week 2+)
├── screenshots/    # Screenshots of the board
└── README.md
```

## How to Run

1. Clone or download this repository.
2. Open `index.html` in any modern browser.

No installation or build step is needed.

## Roadmap

- [x] Week 1 – Kanban board layout with HTML & CSS
- [ ] Week 2 – Add, move and delete tasks with JavaScript
- [ ] Week 3 – Save tasks with localStorage, import starter data and search
- [ ] Week 4 – Drag-and-drop, polish and deploy

## Author

Daniel Bassey – built as part of the SkillMe Web Development Internship.
