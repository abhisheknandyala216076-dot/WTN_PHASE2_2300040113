# Capstone Demonstration & Evaluation Checklist (12 Points)

Use this script during your viva / live project evaluation.

| # | Demonstration Point | Steps to Show | Expected Result / Evidence | Status |
|---|---------------------|---------------|----------------------------|--------|
| 1 | **Eureka Service Discovery** | Open `http://localhost:8761` | `API-GATEWAY`, `STUDENT-SERVICE`, `COURSE-SERVICE`, and `MARKS-SERVICE` all listed `UP`. | [ ] |
| 2 | **MySQL Database-per-Service Architecture** | Run `database/03-verification-queries.sql` | 3 distinct schemas (`capstone_student_db`, `capstone_course_db`, `capstone_marks_db`) populated with records. | [ ] |
| 3 | **API Gateway Routing & CORS** | Send requests via `http://localhost:8080/api/**` from React UI or Postman | Requests route via `lb://SERVICE-NAME`; Gateway logs correlation ID, JWT principal, and role. | [ ] |
| 4 | **BCrypt Registration & Kafka Producer** | Register a new student on `/register` or `POST /api/auth/register` | `201 Created`, password hashed with BCrypt in MySQL, `student-service` logs Kafka publish to `student-events`. | [ ] |
| 5 | **JWT Login & Claims Inspection** | Login as `admin`, `faculty`, and `aarav` on `/login` | JWT returned containing `role`, `email`, `userId`, `studentId`, `studentCode`; stored in `sessionStorage`. | [ ] |
| 6 | **401 Unauthorized Enforcement** | Call `GET http://localhost:8080/api/courses` with no token | Returns HTTP `401 Unauthorized` JSON payload. | [ ] |
| 7 | **RBAC 403 Forbidden Enforcement** | As `ROLE_STUDENT`, call `POST /api/courses` or view another student's marks | Returns HTTP `403 Forbidden`; frontend hides write buttons and restricts `/students` route. | [ ] |
| 8 | **Full CRUD Operations (Students, Courses, Marks)** | Create, search, edit, and delete records via React UI & Swagger | Persisted across page refreshes in MySQL; validation errors shown on invalid payloads. | [ ] |
| 9 | **Kafka Consumer & Notification Service** | Open Dashboard / Marks page or `GET /api/notifications` | Welcome notification generated asynchronously from `student-events`, plus `MARKS_PUBLISHED` alerts. | [ ] |
| 10 | **OpenFeign + Resilience4J Circuit Breaker Fallback** | Stop `course-service`, call `GET /api/students/1/dashboard` | Returns HTTP `200 OK` with `courseServiceFallback: true`, empty courses array, and warning message (no crash!). | [ ] |
| 11 | **Swagger / OpenAPI Documentation** | Open `:8081/swagger-ui.html`, `:8082/swagger-ui.html`, `:8083/swagger-ui.html` | Interactive docs with `bearerAuth` lock icon. | [ ] |
| 12 | **Automated Unit Tests** | Run `mvn test` inside `student-service`, `course-service`, `marks-service` | `AuthServiceTest`, `StudentServiceTest`, `CourseServiceTest`, and `MarksServiceTest` all pass. | [ ] |

## Quick Live Demo Order (5–7 minutes)
1. Show `docker compose ps` (MySQL 8 + Kafka KRaft healthy) and Eureka dashboard (`:8761`).
2. Register a new student on React `/register` → show Kafka log in `marks-service` → show welcome notification on Dashboard.
3. Log out, log in as `admin` → create a course and record marks for the student.
4. Log in as `aarav` (`ROLE_STUDENT`) → verify own marks & GPA visible, `/students` restricted, and Postman `POST /api/courses` returns `403`.
5. Stop `course-service` briefly → hit `/api/students/1/dashboard` → demonstrate Resilience4J graceful fallback banner.
6. Run `mvn test` across the 3 services to finish with green automated tests.
