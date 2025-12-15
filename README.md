# Todo

### About

This is a **responsive Todo application** built from a custom **design system** (tokens + reusable component classes) inspired by the provided UI screenshots.

### Features

- **Tasks**
  - Create / delete tasks
  - Toggle complete / incomplete
  - **Complete all** tasks button
  - **Created timestamp** stored as raw ISO string, displayed as formatted date
  - **Optional due date** with overdue highlighting + “Overdue only” filter
  - **Tags/categories** (comma-separated input)
- **Projects**
  - Create projects and assign tasks to projects
  - Project completion indicator (when all tasks in a project are complete)
  - **User-selected project colors** (swatch picker) used across the app (sidebar + sticky wall + calendar)
- **Views**
  - **Sticky Wall (landing page)**: shows **active tasks only** as sticky notes
  - **Calendar**: Month / Week / Day views showing tasks by **due date**
    - Add tasks directly from the calendar (button + date-prefill)
  - **List views**: active list + completed list
- **Filters**
  - Status (active/completed/all)
  - Project
  - Tag
  - Created-after date
  - Search
  - Overdue only
- **UX / UI**
  - Dark / light mode
  - Mobile hamburger menu (off-canvas drawer + overlay + ESC to close)
- **Persistence**
  - Zustand `persist` middleware using **localStorage** (tasks, projects, UI preferences)

### Tech

- React + Vite
- Zustand (global state, no prop drilling)
- date-fns (date formatting + calendar utilities)
- CSS design system with tokens + component classes

### Design system

See `DESIGN_SYSTEM.md` for the tokens + component classes.

### Project structure

- `src/store/useTodoStore.js`: Zustand store (tasks/projects/ui + localStorage persist)
- `src/store/selectors.js`: filtering + derived selectors (counts, overdue, etc.)
- `src/components/Calendar.jsx`: Calendar Month/Week/Day UI
- `src/styles/`: tokens/base/components/layout styles
- `src/App.jsx`: app shell + sidebar + pages

### Run locally

Install and start dev server:

```bash
npm install
npm run dev
```

Build / lint:

```bash
npm run build
npm run lint
```