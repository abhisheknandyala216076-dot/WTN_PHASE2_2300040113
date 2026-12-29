# Day 02 — Spring Data JPA and Database Connectivity

## Exercises Completed
- **Exercise 1**: Connected Spring Boot to MySQL database `studentdb` using `application.properties`, created `Student` `@Entity`, `StudentRepository extends JpaRepository<Student, Long>`, and implemented `save()`, `findAll()`, `findById()`, and `deleteById()`.
- **Exercise 2**: Added derived query methods:
  - `findByDepartment(String department)`
  - `findByStudentName(String studentName)`
  - `findByMarksGreaterThan(Double marks)`
- **Exercise 3**: Provided `sql/studentdb.sql` with schema creation, sample seed data, and MySQL verification `SELECT` queries.

## Setup & Run
1. Execute `sql/studentdb.sql` in MySQL 8.
2. Export `DB_USERNAME` and `DB_PASSWORD` (defaults to `root` / `root`).
3. Start the service:
   ```bash
   mvn spring-boot:run
   ```

## Endpoints
| Method | Endpoint | Repository Method |
|---|---|---|
| POST | `/students` | `save()` |
| GET | `/students` | `findAll()` |
| GET | `/students/{id}` | `findById()` |
| PUT | `/students/{id}` | `findById()` + `save()` |
| DELETE | `/students/{id}` | `deleteById()` |
| GET | `/students/department/{department}` | `findByDepartment()` |
| GET | `/students/name/{name}` | `findByStudentName()` |
| GET | `/students/marks-greater/{marks}` | `findByMarksGreaterThan()` |
