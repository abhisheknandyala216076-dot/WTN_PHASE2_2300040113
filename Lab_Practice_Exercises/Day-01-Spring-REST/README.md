# Day 01 — Spring REST API Fundamentals

## Concepts Covered
- Spring REST architecture and `@RestController`
- HTTP methods (`GET`, `POST`, `PUT`, `DELETE`) and status codes (`200`, `201`, `204`, `404`)
- Request mapping and JSON serialization/deserialization with Jackson

## Exercises Completed
- **Exercise 1**: Spring Boot Student Management app with `Student` (`studentId`, `studentName`, `department`, `email`, `marks`) and `StudentController` exposing all 5 CRUD endpoints backed by a thread-safe in-memory store (`ConcurrentHashMap`).
- **Exercise 2**: Ready-to-import Postman collection at `postman/Day-01-Student-REST.postman_collection.json`.

## Project Layout
- `pom.xml` — Maven build (Spring Boot 3.3.5, Java 21)
- `src/main/java/com/wtn/labs/rest/StudentRestApplication.java`
- `src/main/java/com/wtn/labs/rest/model/Student.java`
- `src/main/java/com/wtn/labs/rest/controller/StudentController.java`
- `src/main/resources/application.properties`
- `postman/Day-01-Student-REST.postman_collection.json`
- `screenshots/README.md`

## Run Locally
```bash
mvn spring-boot:run
```

## API Reference

| Method | Path | Description | Status |
|---|---|---|---|
| GET | `/students` | Return all student records | 200 OK |
| GET | `/students/{id}` | Fetch one student by ID | 200 OK / 404 Not Found |
| POST | `/students` | Create a new student record | 201 Created |
| PUT | `/students/{id}` | Replace an existing student record | 200 OK / 404 Not Found |
| DELETE | `/students/{id}` | Delete a student record | 204 No Content / 404 Not Found |

## Sample cURL Commands
```bash
curl http://localhost:8080/students
curl http://localhost:8080/students/101
curl -X POST http://localhost:8080/students -H "Content-Type: application/json" \
  -d '{"studentName":"Meera Iyer","department":"CSE","email":"meera.iyer@campus.edu","marks":91.5}'
curl -X PUT http://localhost:8080/students/101 -H "Content-Type: application/json" \
  -d '{"studentName":"Aarav Sharma","department":"AI-DS","email":"aarav.sharma@campus.edu","marks":93.0}'
curl -X DELETE http://localhost:8080/students/105
```
