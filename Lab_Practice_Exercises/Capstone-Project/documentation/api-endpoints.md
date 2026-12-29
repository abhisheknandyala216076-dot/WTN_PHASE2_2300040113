# REST API & Kafka Event Specification

All client requests enter through the **API Gateway** at `http://localhost:8080`.
Protected endpoints require the HTTP header:

```text
Authorization: Bearer <JWT_TOKEN>
```

---

## 1. Authentication API (`student-service:8081` via `:8080/api/auth`)

| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| `POST` | `/api/auth/register` | Public | Register a new `ROLE_STUDENT`, create student profile, publish Kafka `StudentRegisteredEvent`, return JWT. |
| `POST` | `/api/auth/login` | Public | Authenticate credentials with BCrypt and issue JWT containing `role`, `email`, `userId`, `studentId`, `studentCode`. |
| `GET` | `/api/auth/me` | Authenticated | Return current logged-in user summary. |

### Sample Request — `POST /api/auth/register`
```json
{
  "username": "kavya",
  "email": "kavya@capstone.edu",
  "password": "password123",
  "firstName": "Kavya",
  "lastName": "Menon",
  "phone": "9876543219",
  "department": "Computer Science",
  "semester": 4
}
```

### Sample Response — `POST /api/auth/login`
```json
{
  "token": "eyJhbGciOiJIUzM4NCJ9...",
  "tokenType": "Bearer",
  "expiresInMs": 86400000,
  "userId": 1,
  "username": "admin",
  "email": "admin@capstone.edu",
  "fullName": "System Administrator",
  "role": "ROLE_ADMIN",
  "studentId": null,
  "studentCode": null
}
```

---

## 2. Student API (`student-service:8081` via `:8080/api/students`)

| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| `GET` | `/api/students?search=` | `ADMIN`, `FACULTY` | List or search students by name, code, email, or department. |
| `GET` | `/api/students/me` | Authenticated | Retrieve profile linked to authenticated user. |
| `GET` | `/api/students/{id}` | `ADMIN`, `FACULTY`, owning `STUDENT` | Get student profile by ID. |
| `GET` | `/api/students/{id}/dashboard` | `ADMIN`, `FACULTY`, owning `STUDENT` | Aggregates Student + Courses + Marks using OpenFeign + Resilience4J circuit breakers. |
| `POST` | `/api/students` | `ADMIN`, `FACULTY` | Create student record and emit `StudentRegisteredEvent`. |
| `PUT` | `/api/students/{id}` | `ADMIN`, `FACULTY` | Update student record. |
| `DELETE` | `/api/students/{id}` | `ADMIN` | Delete student record. |

---

## 3. Course API (`course-service:8082` via `:8080/api/courses`)

| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| `GET` | `/api/courses?search=&department=` | All Authenticated | List or filter courses. |
| `GET` | `/api/courses/{id}` | All Authenticated | Get single course by ID. |
| `POST` | `/api/courses` | `ADMIN`, `FACULTY` | Create a new course. |
| `PUT` | `/api/courses/{id}` | `ADMIN`, `FACULTY` | Update course details. |
| `DELETE` | `/api/courses/{id}` | `ADMIN`, `FACULTY` | Delete a course. |

### Sample Request — `POST /api/courses`
```json
{
  "courseCode": "CS504",
  "title": "Distributed Computing",
  "description": "Consensus, replication, and fault-tolerant systems.",
  "department": "Computer Science",
  "credits": 4,
  "facultyName": "Dr. Vikram Mehta",
  "semester": 6,
  "active": true
}
```

---

## 4. Marks API (`marks-service:8083` via `:8080/api/marks`)

| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| `GET` | `/api/marks` | Authenticated (`STUDENT`: own only) | List all marks (staff) or own marks (student). |
| `GET` | `/api/marks/my` | Authenticated | List marks matching logged-in student's email/studentId. |
| `GET` | `/api/marks/summary` | Authenticated | Calculate GPA (4.0), average percentage, pass/fail counts. |
| `GET` | `/api/marks/student/{studentId}` | `ADMIN`, `FACULTY`, owning `STUDENT` | List marks for a specific student. |
| `GET` | `/api/marks/{id}` | `ADMIN`, `FACULTY`, owning `STUDENT` | Get a specific mark record. |
| `POST` | `/api/marks` | `ADMIN`, `FACULTY` | Record marks, compute grade/status, create notification. |
| `PUT` | `/api/marks/{id}` | `ADMIN`, `FACULTY` | Update marks, recompute grade/status, notify student. |
| `DELETE` | `/api/marks/{id}` | `ADMIN`, `FACULTY` | Delete mark record. |

### Sample Request — `POST /api/marks`
```json
{
  "studentId": 1,
  "studentCode": "STU-2026-001",
  "studentEmail": "aarav@capstone.edu",
  "courseId": 1,
  "courseCode": "CS501",
  "courseTitle": "Full Stack Microservices",
  "marksObtained": 91.0,
  "maxMarks": 100.0,
  "semester": 5,
  "examType": "FINAL"
}
```

---

## 5. Notifications API (`marks-service:8083` via `:8080/api/notifications`)

| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| `GET` | `/api/notifications` | Authenticated (`STUDENT`: own only) | List Kafka welcome & marks published notifications. |
| `PATCH` | `/api/notifications/{id}/read` | `ADMIN`, `FACULTY`, owning `STUDENT` | Mark notification as read. |

---

## 6. Kafka Event Contract

- **Topic:** `student-events`
- **Producer:** `student-service` (`StudentEventProducer`)
- **Consumer:** `marks-service` (`StudentEventConsumer`, group `marks-notification-group`)
- **Key:** `studentCode` (e.g. `STU-2026-A1B2`)
- **Payload (`StudentRegisteredEvent`):**
```json
{
  "studentId": 5,
  "studentCode": "STU-2026-A1B2",
  "fullName": "Kavya Menon",
  "email": "kavya@capstone.edu",
  "department": "Computer Science",
  "semester": 4,
  "registeredAt": "2026-12-25T16:30:00"
}
```
