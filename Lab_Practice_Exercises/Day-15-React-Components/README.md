# Day 15 — React Components and JSX

Demonstrates building modular functional React components, JSX rendering, list rendering with unique `key` props, reusable card components, and component composition inside `App.jsx`.

## Exercises Covered

1. **`Header` Component** (`src/components/Header.jsx`) — Branded top bar with title and badge.
2. **`Footer` Component** (`src/components/Footer.jsx`) — Dynamic year footer.
3. **Reusable `StudentCard` Component** (`src/components/StudentCard.jsx`) — Displays initials avatar, name, ID, department, and CGPA; highlights when selected.
4. **`StudentList` Component** (`src/components/StudentList.jsx`) — Maps 5 student records into `StudentCard` components.
5. **`StudentDetails` Component** (`src/components/StudentDetails.jsx`) — Displays full student metadata and skill badges for the clicked card.
6. **Composition in `App.jsx`** — Connects `Header`, `StudentList`, `StudentDetails`, and `Footer` using lifted selection state.

## Key Concepts

- **JSX syntax**: JavaScript XML compiled by Vite/Babel into `React.createElement` calls (`className`, expressions in `{}`, conditional rendering).
- **Reusable Components**: `StudentCard` encapsulates card UI and is rendered 5 times via `students.map(...)`.
- **Component Composition**: Complex pages are assembled from small, focused, testable components.
- **Lifting State Up**: `selectedStudent` lives in `App.jsx` so clicking a card in `StudentList` updates `StudentDetails`.

## How to Run

```bash
cd Day-15-React-Components
npm install
npm run dev
```

Open `http://localhost:5174` in your browser.

## Expected Output

- Header: *Student Directory Portal*
- Left panel: 5 clickable student cards (Aarav Sharma, Priya Nair, Rohan Verma, Sneha Kulkarni, Karthik Reddy).
- Right panel: Detailed view of the currently selected student including semester, email, phone, CGPA, attendance, and skill chips.
- Clicking any student card updates the active border and detail panel immediately.
