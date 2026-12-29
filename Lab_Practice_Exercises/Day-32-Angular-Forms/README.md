# Day 32 — Angular Forms

Compares **Template-Driven Forms** (`FormsModule`) and **Reactive Forms** (`ReactiveFormsModule` + `FormBuilder`) with full field validation and REST API submission (`POST http://localhost:8080/api/students`).

## Validations Implemented (Both Forms)

| Field | Rules | Error Message |
|---|---|---|
| Full Name | `required`, `minLength(3)` | Required / minimum 3 characters |
| Roll Number | `required`, `pattern(/^[A-Z]{2}\d{6}$/)` | Format: e.g. `CS202401` |
| Email | `required`, `email` | Must be a valid email address |
| Phone | `required`, `pattern(/^[0-9]{10}$/)` | Exactly 10 digits |
| Department | `required` | Must choose a department |
| Marks | `required`, `min(0)`, `max(100)` | Must be between 0 and 100 |

## How to Run

```bash
cd Day-32-Angular-Forms
npm install
npm start       # http://localhost:4200
```

## Notes

- Switch between **Reactive Form** and **Template-Driven Form** using the tabs at the top.
- Submitting sends JSON to `http://localhost:8080/api/students`. If the backend isn't running, a clear error banner is shown while all client-side validations remain testable.
