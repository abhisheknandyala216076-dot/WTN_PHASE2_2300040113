# Day 07 — Introduction to Microservices

## Overview

This lab establishes the baseline **Monolithic Student Management System** built with Spring Boot 3.3.5 and Java 21, organized into four logical domain packages (`student`, `course`, `marks`, and `department`) sharing a single deployable artifact and single relational database. It then analyzes module coupling, documents the architecture visually, and compares monolithic vs. microservices architectures to prepare for decomposition in Day 08.

## Project Structure

```text
Day-07-Intro-Microservices/
├── README.md
├── docs/
│   └── architecture-and-comparison.md   # Exercises 2, 3, and 4
├── screenshots/
│   └── README.md                        # Local screenshot capture checklist
└── src/
    ├── pom.xml
    └── src/main/
        ├── java/com/wipro/monolith/
        │   ├── StudentManagementMonolithApplication.java
        │   ├── common/
        │   │   ├── GlobalExceptionHandler.java
        │   │   └── ResourceNotFoundException.java
        │   ├── department/
        │   │   ├── Department.java
        │   │   ├── DepartmentController.java
        │   │   ├── DepartmentRepository.java
        │   │   └── DepartmentService.java
        │   ├── course/
        │   │   ├── Course.java
        │   │   ├── CourseController.java
        │   │   ├── CourseRepository.java
        │   │   └── CourseService.java
        │   ├── student/
        │   │   ├── Student.java
        │   │   ├── StudentController.java
        │   │   ├── StudentRepository.java
        │   │   └── StudentService.java
        │   └── marks/
        │       ├── Marks.java
        │       ├── MarksController.java
        │       ├── MarksRepository.java
        │       └── MarksService.java
        └── resources/
            ├── application.properties      # MySQL configuration (default)
            └── application-h2.properties   # Optional zero-setup H2 profile
```

## Exercise Breakdown

| Exercise | Objective | Deliverable |
|---|---|---|
| **Exercise 1** | Build a monolithic Spring Boot application containing 4 modules (`student`, `course`, `marks`, `department`) | Complete Maven project under `src/` |
| **Exercise 2** | Identify and document dependencies between modules | [docs/architecture-and-comparison.md](./docs/architecture-and-comparison.md#exercise-2-identified-dependencies-between-modules) |
| **Exercise 3** | Create an architecture diagram of the monolithic application | [docs/architecture-and-comparison.md](./docs/architecture-and-comparison.md#exercise-3-monolithic-architecture-diagram) |
| **Exercise 4** | Compare Monolithic vs Microservices architectures | [docs/architecture-and-comparison.md](./docs/architecture-and-comparison.md#exercise-4-monolithic-vs-microservices-comparison) |

## Quick Architecture Preview

```mermaid
flowchart TB
    Client["REST Client / Postman"] --> App["Student Management Monolith (Port 8080)"]
    subgraph App["Single Spring Boot Deployable"]
        Dept["department module"]
        Course["course module"]
        Student["student module"]
        Marks["marks module"]
        Course --> Dept
        Student --> Dept
        Student --> Course
        Marks --> Student
        Marks --> Course
    end
    App --> DB[("Single Shared DB: monolith_student_db")]
```

## Prerequisites

- **Java 21**
- **Apache Maven 3.9+**
- **MySQL 8.x** (default profile) — OR run instantly with the `h2` profile (no DB install required)

## How to Run

### Option A: With MySQL (Default)

1. Ensure MySQL is running and update credentials in `src/src/main/resources/application.properties` if needed. (The database `monolith_student_db` is auto-created via `createDatabaseIfNotExist=true`.)
2. Run:

```bash
cd Day-07-Intro-Microservices/src
mvn clean spring-boot:run
```

### Option B: With In-Memory H2 (Zero Setup)

```bash
cd Day-07-Intro-Microservices/src
mvn clean spring-boot:run -Dspring-boot.run.profiles=h2
```

H2 Console is available at `http://localhost:8080/h2-console` (JDBC URL: `jdbc:h2:mem:monolith_student_db`, username: `sa`, password: empty).

## API Endpoints

| Module | Method | Endpoint | Description |
|---|---|---|---|
| Department | `POST` | `/departments` | Create department |
| Department | `GET` | `/departments` | List all departments |
| Department | `GET` | `/departments/{id}` | Get department by ID |
| Department | `PUT` | `/departments/{id}` | Update department |
| Department | `DELETE` | `/departments/{id}` | Delete department |
| Course | `POST` | `/courses` | Create course (linked to `departmentId`) |
| Course | `GET` | `/courses` | List all courses |
| Course | `GET` | `/courses/{id}` | Get course by ID |
| Course | `GET` | `/courses/department/{departmentId}` | Courses by department |
| Course | `PUT` | `/courses/{id}` | Update course |
| Course | `DELETE` | `/courses/{id}` | Delete course |
| Student | `POST` | `/students` | Create student (linked to `departmentId`, `courseId`) |
| Student | `GET` | `/students` | List all students |
| Student | `GET` | `/students/{id}` | Get student by ID |
| Student | `PUT` | `/students/{id}` | Update student |
| Student | `DELETE` | `/students/{id}` | Delete student |
| Marks | `POST` | `/marks` | Record marks (linked to `studentId`, `courseId`) |
| Marks | `GET` | `/marks` | List all marks |
| Marks | `GET` | `/marks/{id}` | Get marks by ID |
| Marks | `GET` | `/marks/student/{studentId}` | Marks for a student |
| Marks | `PUT` | `/marks/{id}` | Update marks |
| Marks | `DELETE` | `/marks/{id}` | Delete marks |

## Sample Request Flow (Expected Outputs)

### 1. Create Department (`POST /departments`)
```json
{
  "code": "CSE",
  "name": "Computer Science & Engineering",
  "headOfDepartment": "Dr. Anita Rao"
}
```
Response (`201 Created`):
```json
{
  "id": 1,
  "code": "CSE",
  "name": "Computer Science & Engineering",
  "headOfDepartment": "Dr. Anita Rao"
}
```

### 2. Create Course (`POST /courses`)
```json
{
  "code": "CS301",
  "name": "Microservices Architecture",
  "credits": 4,
  "department": { "id": 1 }
}
```

### 3. Register Student (`POST /students`)
```json
{
  "name": "Aarav Sharma",
  "email": "aarav.sharma@wipro.com",
  "department": { "id": 1 },
  "course": { "id": 1 }
}
```

### 4. Record Marks (`POST /marks`)
```json
{
  "student": { "id": 1 },
  "course": { "id": 1 },
  "score": 88.5,
  "semester": "Sem 5"
}
```
Response (`201 Created`) computes `grade: "A"` and `status: "PASS"`.
