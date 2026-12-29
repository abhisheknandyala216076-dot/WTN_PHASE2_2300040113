# Day 09 — Netflix OSS and Spring Cloud

## Overview

Adds **Service Discovery (Netflix Eureka)** and **Declarative Inter-Service Communication (Spring Cloud OpenFeign + Spring Cloud LoadBalancer)** to the Student Management microservices. Hard-coded service URLs are eliminated: `student-service` invokes `COURSE-SERVICE` and `MARKS-SERVICE` by logical Eureka service name and aggregates their responses via the composite endpoint `GET /students/{id}/details`.

## Services Overview

| Service | Folder | Port | Eureka Application Name | Key Spring Cloud Feature |
|---|---|---|---|---|
| **Eureka Server** | `src/eureka-server/` | `8761` | `EUREKA-SERVER` | `@EnableEurekaServer` |
| **Course Service** | `src/course-service/` | `8082` | `COURSE-SERVICE` | Eureka Discovery Client |
| **Marks Service** | `src/marks-service/` | `8083` | `MARKS-SERVICE` | Eureka Discovery Client |
| **Student Service** | `src/student-service/` | `8081` | `STUDENT-SERVICE` | Eureka Client + OpenFeign + LoadBalancer |

## Architecture Diagram

```mermaid
flowchart TB
    Client["REST Client / Postman"]
    Eureka["Eureka Server (:8761)<br/>Service Registry"]
    SS["STUDENT-SERVICE (:8081)<br/>OpenFeign + LoadBalancer"]
    CS["COURSE-SERVICE (:8082)"]
    MS["MARKS-SERVICE (:8083)"]

    SS -.->|"Register / Fetch Registry"| Eureka
    CS -.->|"Register"| Eureka
    MS -.->|"Register"| Eureka

    Client -->|"GET /students/1/details"| SS
    SS -->|"Feign: GET /courses/{id}"| CS
    SS -->|"Feign: GET /marks/student/{id}"| MS

    SS --> SDB[("student_service_db")]
    CS --> CDB[("course_service_db")]
    MS --> MDB[("marks_service_db")]
```

## Mandatory Startup Order

Start the services **in this exact order** so clients register cleanly against an already-running Eureka Server:

1. **MySQL** running with `student_service_db`, `course_service_db`, and `marks_service_db` (re-use `Day-08-Convert-To-Microservices/sql/databases.sql`).
2. **Eureka Server** (`8761`) — wait until `http://localhost:8761` opens in your browser.
3. **Course Service** (`8082`) — verify `COURSE-SERVICE` appears in Eureka.
4. **Marks Service** (`8083`) — verify `MARKS-SERVICE` appears in Eureka.
5. **Student Service** (`8081`) — verify `STUDENT-SERVICE` appears in Eureka.

```bash
# Terminal 1
cd Day-09-Netflix-OSS-Spring-Cloud/src/eureka-server
mvn spring-boot:run

# Terminal 2
cd Day-09-Netflix-OSS-Spring-Cloud/src/course-service
mvn spring-boot:run

# Terminal 3
cd Day-09-Netflix-OSS-Spring-Cloud/src/marks-service
mvn spring-boot:run

# Terminal 4
cd Day-09-Netflix-OSS-Spring-Cloud/src/student-service
mvn spring-boot:run
```

## Eureka Dashboard Verification

Open **http://localhost:8761** and confirm under **Instances currently registered with Eureka**:

| Application | Status |
|---|---|
| `COURSE-SERVICE` | `UP (1)` |
| `MARKS-SERVICE` | `UP (1)` |
| `STUDENT-SERVICE` | `UP (1)` |

## Composite Endpoint Verification

Call `GET http://localhost:8081/students/1/details`

### Expected Response (`200 OK`)

```json
{
  "student": {
    "id": 1,
    "name": "Aarav Sharma",
    "email": "aarav.sharma@wipro.com",
    "department": "CSE",
    "courseId": 1
  },
  "course": {
    "id": 1,
    "code": "CS301",
    "name": "Microservices Architecture",
    "department": "CSE",
    "credits": 4
  },
  "marks": [
    {
      "id": 1,
      "studentId": 1,
      "courseId": 1,
      "score": 88.5,
      "semester": "Sem 5",
      "grade": "A",
      "status": "PASS"
    }
  ]
}
```
