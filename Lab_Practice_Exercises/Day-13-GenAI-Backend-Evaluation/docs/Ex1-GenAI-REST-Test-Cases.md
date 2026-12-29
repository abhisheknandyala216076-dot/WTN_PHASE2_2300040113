# Exercise 1 — GenAI-Assisted REST API Test Cases

## Sample Prompt Used

> "Generate comprehensive REST API test cases (positive, negative, validation, boundary, and resilience scenarios) for a Spring Boot 3 Student Management microservice exposed via Spring Cloud Gateway at `http://localhost:8080/api/students`. Entity fields: `id` (Long), `name` (String, required), `email` (String, valid & unique), `department` (String, required), `courseId` (Long, required). Include `GET /api/students/{id}/details` which aggregates `COURSE-SERVICE` via OpenFeign + Resilience4J circuit breaker and `MARKS-SERVICE`."

## Generated Test Case Matrix

| Test ID | Scenario | Method & Endpoint | Request Payload / Condition | Expected Status | Expected Response Assertion | Verification Notes |
|---|---|---|---|---|---|---|
| TC-01 | Register valid student | `POST /api/students` | `{"name":"Sneha Patel","email":"sneha@wipro.com","department":"IT","courseId":4}` | `201 Created` | Response contains generated `id`, exact fields, and `X-Correlation-Id` header | Verified — also emits `StudentRegisteredEvent` to Kafka topic `student-events` |
| TC-02 | Duplicate email registration | `POST /api/students` | Existing email `aarav.sharma@wipro.com` | `400 Bad Request` | Error message indicates duplicate email | Checked in `StudentService.registerStudent()` |
| TC-03 | Invalid email format | `POST /api/students` | `{"name":"Bad","email":"not-an-email","department":"CSE","courseId":1}` | `400 Bad Request` | Validation error on `email` field | Enforced via `@Email` + `@Valid` + `GlobalExceptionHandler` |
| TC-04 | Missing required fields | `POST /api/students` | `{"name":"","department":""}` | `400 Bad Request` | Validation errors for `name`, `email`, `department`, `courseId` | Confirmed Jakarta Bean Validation triggers before DB layer |
| TC-05 | Get all students | `GET /api/students` | None | `200 OK` | JSON array containing seeded records | Matches `mini-project-schema.sql` seed data (5 rows) |
| TC-06 | Get existing student by ID | `GET /api/students/1` | Valid `id = 1` | `200 OK` | `name = "Aarav Sharma"`, `department = "CSE"` | Verified via Gateway route `/api/students/**` |
| TC-07 | Get non-existent student | `GET /api/students/9999` | Invalid `id = 9999` | `404 Not Found` | `message = "Student not found with id: 9999"` | Throws `ResourceNotFoundException` |
| TC-08 | Composite details (healthy) | `GET /api/students/1/details` | All services `UP` | `200 OK` | `student`, `course` (`fallback: false`), and `marks` array populated | Calls `COURSE-SERVICE` & `MARKS-SERVICE` via Feign |
| TC-09 | Composite details (fallback) | `GET /api/students/1/details` | `POST /api/courses/simulate-failure?enabled=true` | `200 OK` | `course.status = "DEGRADED"`, `course.fallback = true`; `student` & `marks` still intact | Resilience4J `courseServiceCB` isolates failure cleanly |
| TC-10 | Update existing student | `PUT /api/students/1` | Updated `department = "IT"`, `courseId = 4` | `200 OK` | Updated values persisted and returned | Verify with follow-up `GET /api/students/1` |
| TC-11 | Delete existing student | `DELETE /api/students/5` | Valid `id = 5` | `204 No Content` | Empty body; subsequent `GET /api/students/5` returns `404` | Verified idempotent cleanup in unit tests |
| TC-12 | Delete non-existent student | `DELETE /api/students/9999` | Invalid `id = 9999` | `404 Not Found` | Structured JSON error payload | Handled by `GlobalExceptionHandler` |

## Developer Verification Notes (Human Review of GenAI Output)

- **Caught omission**: GenAI initially suggested expecting `409 Conflict` for duplicate emails, whereas our `GlobalExceptionHandler` maps `IllegalArgumentException` to `400 Bad Request`. Either align handler to `409` or assert `400` in tests (documented accurately above).
- **Added missing case**: Added `TC-09` specifically for Resilience4J degraded fallback DTO verification, plus Kafka event side-effect verification on `TC-01`.
- **Implementation**: Automated unit tests using JUnit 5 + Mockito are located inside `src/student-service/src/test/`, `src/course-service/src/test/`, and `src/marks-service/src/test/`.
