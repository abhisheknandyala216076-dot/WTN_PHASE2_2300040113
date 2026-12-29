# Day 18 — Composable Components and Form Handling

Demonstrates composable UI wrapper components (`Card`, `FormField`), a reusable `StudentRegistrationForm` supporting **Controlled** (`useState`) and **Uncontrolled** (`useRef`) modes, client-side validation, and live submission summary cards.

## Exercises Covered

1. **Composable UI Primitives** (`src/components/ComposableUI.jsx`) — Reusable `Card` and `FormField` components wrapping labels, required markers, and validation error text.
2. **Reusable `StudentRegistrationForm`** (`src/components/StudentRegistrationForm.jsx`) — Captures Student Name, Roll Number, Email, Department, and Gender.
3. **Controlled Implementation** — State drives `value`/`checked` and updates via `onChange`, clearing field errors as the user types.
4. **Uncontrolled Implementation** — Uses `useRef` and native form elements to read values directly on submission.
5. **Validation Rules** (`src/utils/validation.js`) — Required fields, email regex format check, and alphanumeric roll number pattern (`^[A-Za-z0-9-]{4,15}$`).
6. **Summary Cards** (`src/components/SubmittedStudents.jsx`) — Lists submitted records with badges indicating whether they came from Controlled or Uncontrolled mode.

## How to Run

```bash
cd Day-18-React-Forms-Composable
npm install
npm run dev
```

Open `http://localhost:5177` in your browser.
