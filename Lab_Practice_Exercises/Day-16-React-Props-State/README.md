# Day 16 — React Props and State

Demonstrates passing data down via **props**, managing local interactive state with **`useState`**, computing derived values (totals, averages, pass/fail), and filtering lists in real time.

## Exercises Covered

1. **`StudentCard` with Props** (`src/components/StudentCard.jsx`) — Accepts explicit props: `studentId`, `studentName`, `department`, and `marks`, rendering a progress bar and Pass/Fail badge.
2. **Counter App** (`src/components/CounterApp.jsx`) — Uses `useState` for `count` and configurable `step`, supporting increment, decrement, and reset with functional state updates.
3. **Marks Calculator** (`src/components/MarksCalculator.jsx`) — Enter marks for 4 subjects (0–100); automatically computes total, average, and Pass/Fail result (pass requires average ≥ 40 and every subject ≥ 35).
4. **Student Search App** (`src/components/StudentSearch.jsx`) — Filters students live by name/ID/department query plus department dropdown filter.

## Key Concepts

- **Props**: Read-only inputs passed from parent to child components (`studentId`, `studentName`, `department`, `marks`).
- **State (`useState`)**: Reactive component memory that triggers re-renders on updates.
- **Functional Updates**: `setCount((prev) => prev + step)` avoids stale state bugs.
- **Derived State**: `total`, `average`, and `filteredStudents` are calculated directly from state rather than duplicated.

## How to Run

```bash
cd Day-16-React-Props-State
npm install
npm run dev
```

Open `http://localhost:5175` in your browser.

## Expected Output

- Counter displays `0` initially and updates by the chosen step value on Increment/Decrement; Reset returns to `0`.
- Marks Calculator displays Total `319 / 400`, Average `79.8%`, `PASS` by default; clicking *Try Fail Scenario* switches to `FAIL`.
- Student Search renders 6 `StudentCard` tiles and narrows them dynamically as you type or pick a department.
