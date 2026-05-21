# Task Manager

A modern, single-page React application for managing daily tasks. Built as a screening assignment demo, it showcases clean component architecture, immutable state updates, browser persistence, and a responsive UI—without external UI libraries.

---

## Project Overview

Task Manager is a client-side **SPA (Single Page Application)** that lets users create, edit, complete, and delete tasks. All data is stored in the browser using `localStorage`, so tasks persist across page refreshes. The app uses a lifted-state pattern with presentational child components, making the codebase easy to read, extend, and discuss in technical interviews.

**Live demo:** _[Add deployment URL here]_

**Repository:** _[Add GitHub repository URL here]_

---

## Features

### Core functionality
- Add new tasks (with empty-input validation)
- Edit existing tasks (inline form with Save / Cancel)
- Delete tasks (optional confirmation dialog)
- Mark tasks as completed (checkbox with visual distinction)
- Persist tasks in `localStorage` automatically

### UX enhancements
- Task counter (total, pending, completed)
- Filter tasks: **All** · **Pending** · **Completed**
- Clear all completed tasks
- Enter key support to add or save tasks
- Empty states for no tasks and filtered views
- Responsive layout for mobile and desktop

### Code quality
- Functional components and React hooks
- Immutable state updates via pure utility functions
- Modular folder structure (components, hooks, utils)
- Plain CSS with design tokens (CSS variables)
- Accessible markup (labels, ARIA, focus states)

---

## Tech Stack

| Technology | Purpose |
|------------|---------|
| [React 19](https://react.dev/) | UI components and state management |
| [Vite](https://vite.dev/) | Dev server and production build |
| Plain CSS | Styling (no Bootstrap, Tailwind, or MUI) |
| localStorage | Client-side data persistence |
| ESLint | Code quality and React best practices |

---

## Folder Structure

```
task-manager/
├── public/                 # Static assets (favicon)
├── src/
│   ├── components/
│   │   ├── TaskManager/    # Root feature — state & handlers
│   │   ├── TaskForm/       # Add / edit input form
│   │   ├── TaskList/       # Task list & empty states
│   │   ├── TaskItem/       # Single task row
│   │   └── TaskToolbar/    # Counter, filters, clear completed
│   ├── hooks/
│   │   └── useLocalStorage.js
│   ├── utils/
│   │   ├── taskModel.js    # Task shape & validation
│   │   ├── taskHelpers.js  # Immutable CRUD helpers
│   │   ├── taskFilters.js  # Filter, counts, display logic
│   │   ├── storage.js      # localStorage load / save
│   │   └── confirmAction.js
│   ├── config.js           # App settings (e.g. confirm on delete)
│   ├── App.jsx             # Page shell & header
│   ├── main.jsx            # React entry point
│   └── index.css           # Global styles & CSS variables
├── index.html
├── package.json
└── vite.config.js
```

---

## Installation

### Prerequisites
- [Node.js](https://nodejs.org/) (v18 or newer recommended)
- npm (included with Node.js)

### Steps

1. **Clone the repository**
   ```bash
   git clone [your-repository-url]
   cd task-manager
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

---

## Run Locally

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server (default: `http://localhost:5173`) |
| `npm run build` | Create production build in `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint |

**Development workflow:**
```bash
npm run dev
```
Open the URL printed in the terminal, then edit files in `src/`—Vite hot-reloads changes instantly.

---

## Screenshots

_Add screenshots here after deploying or running locally._

| View | Description |
|------|-------------|
| _Desktop — main view_ | ![Desktop screenshot](docs/screenshots/desktop.png) |
| _Mobile — responsive layout_ | ![Mobile screenshot](docs/screenshots/mobile.png) |
| _Empty state_ | ![Empty state](docs/screenshots/empty-state.png) |

> **Tip:** Capture screenshots from `npm run dev` or your deployed build and save them under `docs/screenshots/`.

---

## Configuration

In `src/config.js`:

```js
export const CONFIRM_ON_DELETE = true  // set false to skip confirmation dialogs
```

---

## Data Persistence

- **Storage key:** `task-manager-tasks`
- **Scope:** Current browser only (no backend or sync)
- Clearing site data or using a private window will reset tasks

---

## Manual Test Checklist

- [ ] Add a task — it appears in the list
- [ ] Refresh the page — tasks remain
- [ ] Mark a task complete — strikethrough styling applies
- [ ] Edit a task — Save updates title; Cancel discards changes
- [ ] Delete a task — confirmation appears (if enabled)
- [ ] Filter by Pending / Completed
- [ ] Clear completed tasks
- [ ] Submit empty input — Add button stays disabled

---

## Future Improvements

- [ ] Drag-and-drop task reordering
- [ ] Due dates and priority labels
- [ ] Dark mode theme toggle
- [ ] Export / import tasks (JSON)
- [ ] Unit tests (Vitest + React Testing Library)
- [ ] Deploy to Vercel / Netlify / GitHub Pages

---

## Deployment

**Production build:**
```bash
npm run build
```

Deploy the `dist/` folder to any static host.

**Live URL:** _[Add your deployment link here, e.g. https://your-app.vercel.app]_

---

## GitHub Repository

| | |
|---|---|
| **Repository** | _[https://github.com/your-username/task-manager]_ |
| **Issues** | _[https://github.com/your-username/task-manager/issues]_ |
| **Pull requests** | _[https://github.com/your-username/task-manager/pulls]_ |

---

## License

This project was built for educational and screening purposes. Add a license file (e.g. MIT) if you plan to open-source it.

---

## Author

_[Your name]_ — _[LinkedIn / portfolio URL optional]_
