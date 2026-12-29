# Day 31 — Angular Routing and REST API Integration

Standalone Angular 18 app demonstrating client-side routing (`RouterLink`, `RouterLinkActive`, `RouterOutlet`, `ActivatedRoute`, wildcard fallback) and REST API integration using `HttpClient` (`provideHttpClient()`).

## Routes Configured (`src/app/app.routes.ts`)

| Route | Component | Purpose |
|---|---|---|
| `/` | Redirect → `/home` | Default entry route |
| `/home` | `HomeComponent` | Overview page with quick links |
| `/students` | `StudentListComponent` | Fetches all students (`GET /api/students`), loading/error states, delete action |
| `/students/:id` | `StudentDetailComponent` | Reads `:id` via `ActivatedRoute` and calls `GET /api/students/{id}` |
| `/add-student` | `AddStudentComponent` | Sends `POST /api/students` and navigates back to `/students` |
| `**` | `NotFoundComponent` | 404 wildcard fallback page |

## Backend API Prerequisite

Start your Spring Boot backend from earlier labs (e.g., Day 01 / Day 04 / Day 10 Gateway) listening on `http://localhost:8080/api/students` with CORS enabled for `http://localhost:4200`.

Expected JSON shape:

```json
{
  "id": 1,
  "name": "Aarav Sharma",
  "email": "aarav@example.edu",
  "department": "CSE",
  "marks": 92
}
```

## How to Run

```bash
cd Day-31-Angular-Routing-REST
npm install
npm start       # http://localhost:4200
```
