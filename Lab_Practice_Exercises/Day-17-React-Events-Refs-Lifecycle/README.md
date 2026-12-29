# Day 17 — React Events, Refs and Lifecycle

Demonstrates React synthetic event handling, direct DOM manipulation with `useRef`, traditional class lifecycle methods, and their modern functional equivalents with `useEffect`.

## Exercises Covered

1. **Event Handling** (`src/components/EventDemo.jsx`) — Demonstrates `onClick`, `onChange`, and `onSubmit` (with `event.preventDefault()`).
2. **`useRef` Demo** (`src/components/UseRefDemo.jsx`) — Focuses an input, reads its current DOM value, measures bounding dimensions with `getBoundingClientRect()`, scrolls into view, and toggles inline styles directly via `ref.current`.
3. **Class Component Lifecycle** (`src/components/ClassLifecycleDemo.jsx`) — Implements `componentDidMount`, `componentDidUpdate`, and `componentWillUnmount`, pushing live events to the visible lifecycle log.
4. **Functional Component with `useEffect`** (`src/components/FunctionalLifecycleDemo.jsx`) — Mirrors mount, state update, and unmount cleanup behavior using `useEffect`.

## Lifecycle Mapping

| Phase | Class Component | Functional Component |
|---|---|---|
| Mount | `componentDidMount()` | `useEffect(() => { ... }, [])` |
| Update | `componentDidUpdate(prevProps, prevState)` | `useEffect(() => { ... }, [count])` |
| Unmount | `componentWillUnmount()` | Return cleanup function from `useEffect` |

> **Note:** In development mode, React 18 `<StrictMode>` intentionally mounts, unmounts, and remounts components once to help surface missing cleanups.

## How to Run

```bash
cd Day-17-React-Events-Refs-Lifecycle
npm install
npm run dev
```

Open `http://localhost:5176` in your browser.
