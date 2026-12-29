# Day 08 — Convert Monolith into Microservices

## Overview

Decomposes the Day 07 monolithic Student Management application into **three independent Spring Boot 3.3.5 microservices**, each owning its own Maven project, runtime port, and dedicated MySQL database (**Database-per-Service** pattern). Cross-service JPA `@ManyToOne` foreign keys are replaced with scalar ID references (`courseId`, `studentId`).

## Services Overview

| Microservice | Folder | Port | Database Schema |
|---|---|---|---|
| **Student Service** | `src/student-service/` | `8081` | `student_service_db` |
| **Course Service** | `src/course-service/` | `8082` | `course_service_db` |
| **Marks Service** | `src/marks-service/` | `8083` | `marks_service_db` |

## Architecture Diagram

```mermaid
flowchart LR
    Client["Postman / REST Client"]
    Client -->|"HTTP :8081"| SS["student-service"]
    Client -->|"HTTP :8082"| CS["course-service"]
    Client -->|"HTTP :8083"| MS["marks-service"]

    SS --> SDB[("student_service_db")]
    CS --> CDB[("course_service_db")]
    MS --> MDB[("marks_service_db")]
```

## Project Structure

```text
Day-08-Convert-To-Microservices/
├── README.md
├── postman/
│   └── Day-08-Microservices.postman_collection.json
├── screenshots/
│   └── README.md
├── sql/
│   └── databases.sql
└── src/
    ├── student-service/    (Port 8081, student_service_db)
    ├── course-service/     (Port 8082, course_service_db)
    └── marks-service/      (Port 8083, marks_service_db)
```

## Key Architectural Changes from Day 07

1. **Independent Deployables**: Each service has its own `pom.xml` and compiles into an independent executable JAR.
2. **Database-per-Service**: Shared `monolith_student_db` is split into `student_service_db`, `course_service_db`, and `marks_service_db`.
3. **Decoupled References**: `Student` holds `Long courseId` instead of `@ManyToOne Course`; `Marks` holds `Long studentId` and `Long courseId` instead of JPA entity joins.
4. **Fault Isolation**: Stopping `course-service` or `marks-service` does not prevent `student-service` from serving student CRUD requests.

## How to Run

### Step 1: Create Databases & Seed Data

Run the SQL script in MySQL:

```bash
mysql -u root -p < Day-08-Convert-To-Microservices/sql/databases.sql
```

### Step 2: Start Each Microservice in a Separate Terminal

```bash
# Terminal 1 — Student Service (8081)
cd Day-08-Convert-To-Microservices/src/student-service
mvn spring-boot:run

# Terminal 2 — Course Service (8082)
cd Day-08-Convert-To-Microservices/src/course-service
mvn spring-boot:run

# Terminal 3 — Marks Service (8083)
cd Day-08-Convert-To-Microservices/src/marks-service
mvn spring-boot:run
```

## API Endpoints

### Student Service (`http://localhost:8081`)
- `POST /students` — Register a new student
- `GET /students` — List all students
- `GET /students/{id}` — Get student by ID
- `GET /students/course/{courseId}` — Students enrolled in a course
- `PUT /students/{id}` — Update student
- `DELETE /students/{id}` — Delete student

### Course Service (`http://localhost:8082`)
- `POST /courses` — Create a course
- `GET /courses` — List all courses
- `GET /courses/{id}` — Get course by ID
- `GET /courses/department/{department}` — Courses by department
- `PUT /courses/{id}` — Update course
- `DELETE /courses/{id}` — Delete course

### Marks Service (`http://localhost:8083`)
- `POST /marks` — Record marks (auto-computes `grade` & `status`)
- `GET /marks` — List all marks
- `GET /marks/{id}` — Get marks record by ID
- `GET /marks/student/{studentId}` — Marks by student ID
- `GET /marks/course/{courseId}` — Marks by course ID
- `PUT /marks/{id}` — Update marks
- `DELETE /marks/{id}` — Delete marks

## Verification with Postman

Import `postman/Day-08-Microservices.postman_collection.json` and run requests across ports `8081`, `8082`, and `8083`.
