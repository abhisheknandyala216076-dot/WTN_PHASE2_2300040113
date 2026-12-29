# Day 04 — Exception Handling & Input Validation

Spring Boot 3.3.5 / Java 21 lab demonstrating centralized REST error handling with `@RestControllerAdvice`, custom domain exceptions, and Jakarta Bean Validation.

## Key Concepts

- Custom unchecked exceptions: `StudentNotFoundException`, `DuplicateStudentException`, `InvalidMarksException`
- Structured `ErrorResponse` DTO (`timestamp`, `status`, `error`, `message`, `path`, `fieldErrors`)
- Global handler (`GlobalExceptionHandler`) using `@RestControllerAdvice` and `@ExceptionHandler`
- Jakarta validation on `StudentRequest` (`@NotBlank`, `@Email`, `@NotNull`, `@Min(0)`, `@Max(100)`)
- Business validation inside `StudentService`

## Run Locally

```bash
mvn spring-boot:run
```

The API starts at `http://localhost:8080`. H2 console is available at `http://localhost:8080/h2-console` using JDBC URL `jdbc:h2:mem:studentdb` and username `sa`.

## Endpoints

| Method | Path | Description |
|--------|------|-------------|
| `GET` | `/api/students` | List all students |
| `GET` | `/api/students/{id}` | Get student by ID (`404` if missing) |
| `POST` | `/api/students` | Create student (`201`, `400` invalid, `409` duplicate email) |
| `PUT` | `/api/students/{id}` | Update student (`200`, `400`, `404`, `409`) |
| `PATCH` | `/api/students/{id}/marks?value=95` | Update marks only (triggers `InvalidMarksException` if `< 0` or `> 100`) |
| `DELETE` | `/api/students/{id}` | Delete student (`204`, `404`) |

## Sample Payloads

Valid create request:

```json
{
  "studentName": "Aarav Nair",
  "email": "aarav.nair@example.com",
  "marks": 88
}
```

Invalid request (triggers `400 Bad Request` with `fieldErrors`):

```json
{
  "studentName": "",
  "email": "not-an-email",
  "marks": 125
}
```

Sample error response:

```json
{
  "timestamp": "2026-12-25T16:15:00.123",
  "status": 400,
  "error": "Bad Request",
  "message": "Validation failed for one or more fields",
  "path": "/api/students",
  "fieldErrors": {
    "studentName": "Student name is required",
    "email": "Email must be a valid email address",
    "marks": "Marks must not exceed 100"
  }
}
```
