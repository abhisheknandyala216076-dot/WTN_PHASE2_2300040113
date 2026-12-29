# Day 03 — Spring Data JPA Advanced Operations

## Exercises Completed
- **Exercise 1 — Pagination & Sorting**:
  - Page-by-page listing (`page`, `size`, `sortBy`, `direction`)
  - Dedicated sort endpoints by name and marks
  - Filter students belonging to a specific department
- **Exercise 2 — Entity Relationships**:
  - `Student` ↔ `Address`: `@OneToOne` (`address_id`)
  - `Department` ↔ `Student`: `@OneToMany` / `@ManyToOne` (`department_id`)
  - `Student` ↔ `Course`: `@ManyToMany` via join table `student_courses`
- **Exercise 3 — Custom JPQL Queries**:
  - Marks range filter, top scorers, keyword search, department count/average summary, students enrolled in a course code.

## Setup & Run
1. Run `sql/schema-and-seed.sql` in MySQL 8.
2. Run `mvn spring-boot:run`.

## Key Endpoints
- `GET /students?page=0&size=2&sortBy=marks&direction=desc&department=CSE`
- `GET /students/sort/by-name?direction=asc`
- `GET /students/sort/by-marks?direction=desc`
- `POST /students/{studentId}/courses/{courseId}`
- `GET /students/jpql/marks-range?min=75&max=95`
- `GET /students/jpql/top-scorers?limit=3`
- `GET /students/jpql/search?q=aarav`
- `GET /students/jpql/department-summary`
- `GET /students/jpql/course/CS101`
