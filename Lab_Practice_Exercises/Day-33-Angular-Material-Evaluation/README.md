# Day 33 — Angular Material & Angular Evaluation Mini-Project

Complete **Student Management Dashboard** built with Angular 18 standalone components, Angular Material UI components, and full CRUD REST API integration (`http://localhost:8080/api/students`).

## Angular Material Components Used

- `MatToolbar` — Top app bar with sidenav toggle and Add Student CTA
- `MatSidenav` — Collapsible navigation sidebar
- `MatTable` — Responsive data table with custom column definitions
- `MatPaginator` — Page size selector (`5`, `10`, `25`) and navigation buttons
- `MatSort` — Sortable headers for ID, Roll No, Name, Email, Department, and Marks
- `MatFormField` & `MatInput` — Live search filter and validated modal form fields
- `MatButton` — Raised, icon, and text buttons throughout toolbar, table, and dialogs
- `MatDialog` — `StudentFormDialogComponent` (Add/Edit) and `ConfirmDialogComponent` (Delete confirmation)
- Extras: `MatCard`, `MatSnackBar`, `MatProgressBar`, `MatSelect`, `MatTooltip`, `MatIcon`, `MatList`

## REST API Endpoints (`StudentService`)

| Operation | HTTP Request |
|---|---|
| List all | `GET http://localhost:8080/api/students` |
| Get one | `GET http://localhost:8080/api/students/{id}` |
| Create | `POST http://localhost:8080/api/students` |
| Update | `PUT http://localhost:8080/api/students/{id}` |
| Delete | `DELETE http://localhost:8080/api/students/{id}` |

## How to Run

```bash
cd Day-33-Angular-Material-Evaluation
npm install
npm start       # http://localhost:4200
```

Production build check:

```bash
npm run build
```

> Ensure your Spring Boot backend is running on `http://localhost:8080` with CORS enabled for `http://localhost:4200`.
