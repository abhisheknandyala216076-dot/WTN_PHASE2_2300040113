# Day 19 — Higher Order Components and Render Props

Demonstrates advanced React component reuse patterns: **Higher-Order Components (HOC)** via `withLogger`, **Render Props** via `ListRenderer`, and a side-by-side comparison against normal components.

## Exercises Covered

1. **`withLogger` HOC** (`src/hoc/withLogger.jsx`) — Wraps any component to log `MOUNT`, `PROPS_UPDATE` (with changed prop keys), and `UNMOUNT` with timestamps to both console and the live UI log panel.
2. **Wrapped Components** — Both `StudentList` and `CourseList` are enhanced with `withLogger`.
3. **Render Props Component** (`src/components/ListRenderer.jsx`) — Encapsulates filter state and delegates markup to the caller's `render` prop function (rendering students as rows and courses as chips).
4. **Comparison Table** (`src/components/ComparisonTable.jsx`) — Compares Normal Components vs HOCs vs Render Props right in the UI.

## Comparison: Normal vs HOC vs Render Props

| Aspect | Normal Component | Higher-Order Component (HOC) | Render Props |
|---|---|---|---|
| Definition | Standalone component consuming props | Function `withX(Component) => EnhancedComponent` | Component receiving a `render` function prop |
| Best For | Standard UI building blocks | Logging, auth guards, error boundaries, theming | Sharing stateful logic with custom rendering |
| UI Control | Fixed inside component | Preserves wrapped component UI | Caller controls exact output JSX |
| Drawback | Logic duplication if repeated | Wrapper nesting & prop collisions | JSX callback nesting ("pyramid") |

## How to Run

```bash
cd Day-19-React-HOC-RenderProps
npm install
npm run dev
```

Open `http://localhost:5178` in your browser.
