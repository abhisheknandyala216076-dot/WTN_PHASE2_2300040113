# Day 14 — Introduction to React and Project Setup

Vite-powered React application (`student-react-app`) demonstrating the modern React project layout and a `Welcome` component displaying student information.

## Exercises Covered

1. **Create Vite React Application (`student-react-app`)** — Configured with `vite`, `@vitejs/plugin-react`, React 18, and clean folder structure.
2. **`Welcome` Component** — Reusable functional component (`src/components/Welcome.jsx`) displaying student name, ID, department, semester, email, track, and college.
3. **Project Structure Exploration** — Explained visually in both the app UI and the documentation below.

## Project Structure Explained

| File / Folder | Purpose |
|---|---|
| `package.json` | Project metadata, runtime dependencies (`react`, `react-dom`), dev dependencies (`vite`, `@vitejs/plugin-react`), and scripts (`dev`, `build`, `preview`). |
| `vite.config.js` | Vite build/dev-server config registering the React plugin for JSX compilation and Fast Refresh. |
| `index.html` | Root HTML document containing `<div id="root"></div>` and `<script type="module" src="/src/main.jsx">`. In Vite, `index.html` lives at the project root rather than inside `public/`. |
| `public/` | Static assets copied as-is to the build output and served at `/` (e.g., `favicon.svg`). |
| `src/` | All application source code — components, styles, hooks, utilities. |
| `src/main.jsx` | Application bootstrap file calling `createRoot(document.getElementById('root')).render(<StrictMode><App /></StrictMode>)`. |
| `src/App.jsx` | Root React component that composes the page layout and passes student data into `<Welcome />`. |
| `src/components/Welcome.jsx` | Functional component rendering the student's welcome card and profile metadata. |

## CRA Deprecation vs. Vite

Create React App (`create-react-app`) was officially deprecated by the React team in favor of modern build tools and frameworks.

| Aspect | Create React App (Deprecated) | Vite (Recommended) |
|---|---|---|
| Dev Server Startup | Slow (bundles entire app with Webpack upfront) | Near-instant (serves native ES modules on demand) |
| Hot Module Replacement (HMR) | Rebuilds large chunks; degrades as app grows | Updates only the changed module via ES modules |
| Production Bundler | Webpack (complex config hidden behind `react-scripts`) | Rollup (fast, optimized output, tree-shaking) |
| `index.html` Location | `public/index.html` | Project root (`index.html`) |
| Maintenance Status | Deprecated / unmaintained | Actively maintained ecosystem standard |
| Config Flexibility | Requires `eject` or third-party overrides | Simple, extensible `vite.config.js` |

## How to Run

```bash
cd Day-14-React-Setup
npm install
npm run dev
```

Open `http://localhost:5173` in your browser.

To create a production build:

```bash
npm run build
npm run preview
```

## Expected Output

- Header showing `student-react-app` and `Day 14 • Vite + React 18`.
- Welcome card showing student initials avatar, greeting (`Welcome, Aarav Sharma!`), 6 metadata tiles (Student ID, Department, Batch/Semester, Email, Track, College), and green status badge.
- Grid summarizing the key files in the Vite project.
