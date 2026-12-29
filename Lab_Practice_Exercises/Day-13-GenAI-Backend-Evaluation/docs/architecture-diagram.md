# Day 13 — Backend Mini Project Architecture Diagram

## Complete System Architecture

```mermaid
flowchart TB
    Client["Client / React / Angular / Postman"] -->|"HTTP :8080/api/**"| GW["API Gateway (:8080)<br/>LoggingGlobalFilter + CORS + StripPrefix"]

    Eureka["Eureka Server (:8761)<br/>Service Registry"]

    GW -.->|"Lookup"| Eureka
    SS -.->|"Register"| Eureka
    CS -.->|"Register"| Eureka
    MS -.->|"Register"| Eureka

    GW -->|"/api/students/**"| SS["STUDENT-SERVICE (:8081)<br/>JPA + OpenFeign + Resilience4J<br/>Kafka Producer + OpenAPI + Actuator"]
    GW -->|"/api/courses/**"| CS["COURSE-SERVICE (:8082)<br/>JPA + simulate-failure toggle<br/>OpenAPI + Actuator"]
    GW -->|"/api/marks/**"| MS["MARKS-SERVICE (:8083)<br/>JPA + Kafka Consumer<br/>OpenAPI + Actuator"]

    SS -->|"Feign + @CircuitBreaker<br/>(courseServiceCB)"| CS
    SS -->|"Feign"| MS

    SS -->|"Publish: student-events"| Kafka[("Apache Kafka (:9092)<br/>KRaft Mode")]
    Kafka -->|"@KafkaListener<br/>group: marks-group"| MS

    SS --> SDB[("MySQL: student_service_db")]
    CS --> CDB[("MySQL: course_service_db")]
    MS --> MDB[("MySQL: marks_service_db")]
```

## End-to-End Student Registration & Composite Query Flow

```mermaid
sequenceDiagram
    participant C as Client
    participant GW as API Gateway (:8080)
    participant SS as Student Service (:8081)
    participant K as Kafka (student-events)
    participant MS as Marks Service (:8083)
    participant CS as Course Service (:8082)

    Note over C,MS: Flow A — Async Event-Driven Registration
    C->>GW: POST /api/students
    GW->>SS: POST /students (X-Correlation-Id)
    SS->>SS: Save student to student_service_db
    SS-->>K: Publish StudentRegisteredEvent
    SS-->>C: 201 Created (Student)
    K-->>MS: Consume StudentRegisteredEvent (marks-group)
    MS->>MS: Initialize empty Marks (grade=PENDING, status=INITIALIZED)

    Note over C,CS: Flow B — Sync Composite Query with Resilience4J
    C->>GW: GET /api/students/1/details
    GW->>SS: GET /students/1/details
    SS->>CS: Feign GET /courses/1 (via courseServiceCB)
    alt COURSE-SERVICE Healthy
        CS-->>SS: 200 OK (CourseDto, fallback=false)
    else COURSE-SERVICE Failing / OPEN
        SS->>SS: getCourseFallback() -> DEGRADED CourseDto (fallback=true)
    end
    SS->>MS: Feign GET /marks/student/1
    MS-->>SS: 200 OK (List<MarksDto>)
    SS-->>C: 200 OK (StudentDetailsResponse)
```
