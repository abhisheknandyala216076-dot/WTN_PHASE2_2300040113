# Day 22 — ReactJS Evaluation and Backend Integration

Complete **Student Management System** mini-project integrating a React (Vite) frontend with a **Spring Boot REST API** (`http://localhost:8080/api/students`) using **Axios**.

## Features Implemented

1. **Student Registration** (`POST /api/students`) — Validated form for name, roll number, email, department, and marks (0–100).
2. **Student List** (`GET /api/students`) — Responsive table displaying all records with refresh button.
3. **Student Update** (`PUT /api/students/{id}`) — Clicking *Edit* populates the form with cancel/save controls.
4. **Student Delete** (`DELETE /api/students/{id}`) — Inline confirmation step (*Confirm* / *No*) before removing a student.
5. **Student Search** — Instant search across name, roll number, department, and email.
6. **Loading & Error Handling** — Spinner during fetch, disabled buttons during mutations, and descriptive error banners for all API calls.
7. **Demo Mode (Mock Data) Toggle** — Defaults to **Live Spring Boot API** mode; can be toggled on explicitly to preview CRUD flows offline when the backend is stopped.

## API Service (`src/services/studentApi.js`)

| Function | HTTP Call | Purpose |
|---|---|---|
| `getAllStudents()` | `GET /api/students` | Fetch all students |
| `getStudentById(id)` | `GET /api/students/{id}` | Fetch one student |
| `createStudent(student)` | `POST /api/students` | Register a new student |
| `updateStudent(id, student)` | `PUT /api/students/{id}` | Update existing student |
| `deleteStudent(id)` | `DELETE /api/students/{id}` | Delete student |

## Configuration

Copy `.env.example` to `.env` if your Spring Boot API runs on a different host/port:

```bash
cp .env.example .env
# VITE_API_BASE_URL=http://localhost:8080/api/students
```

Ensure your Spring Boot controller allows CORS from Vite's dev origin (e.g., `@CrossOrigin(origins = "http://localhost:5181")`).

## How to Run

```bash
cd Day-22-React-Evaluation-Integration
npm install
npm run dev
```

Open `http://localhost:5181` in your browser.
