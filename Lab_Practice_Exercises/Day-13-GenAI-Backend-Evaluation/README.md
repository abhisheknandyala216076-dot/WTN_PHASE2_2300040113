# Day 13 — GenAI and Backend Evaluation + Backend Mini Project

## Overview

Combines **four GenAI-assisted backend engineering exercises** (REST test case generation, Spring Boot exception debugging, SQL query generation, and code review) with a **complete, integrated Backend Mini Project** uniting every concept from Days 01–12:

- **Netflix Eureka Server** (`8761`)
- **Spring Cloud API Gateway** (`8080`) with `GlobalFilter` logging & CORS
- **Student Service** (`8081`): JPA/MySQL, OpenFeign, Resilience4J Circuit Breaker + AOP, Kafka Producer, Springdoc OpenAPI/Swagger, Actuator, JUnit 5 + Mockito tests
- **Course Service** (`8082`): JPA/MySQL, `/courses/simulate-failure` toggle, Springdoc OpenAPI/Swagger, Actuator, JUnit 5 + Mockito tests
- **Marks Service** (`8083`): JPA/MySQL, Kafka Consumer (`student-events`), Springdoc OpenAPI/Swagger, Actuator, JUnit 5 + Mockito tests
- **Docker Compose**: MySQL 8.0 + Apache Kafka (KRaft mode)

## Project Structure

```text
Day-13-GenAI-Backend-Evaluation/
├── README.md
├── docker-compose.yml
├── docs/
│   ├── Ex1-GenAI-REST-Test-Cases.md
│   ├── Ex2-GenAI-Exception-Debugging.md
│   ├── Ex3-GenAI-SQL-Queries.md
│   ├── Ex4-GenAI-Code-Review.md
│   └── architecture-diagram.md
├── postman/
│   └── Backend-Mini-Project.postman_collection.json
├── screenshots/
│   └── README.md
├── sql/
│   └── mini-project-schema.sql
└── src/
    ├── eureka-server/      (8761)
    ├── api-gateway/        (8080)
    ├── student-service/    (8081)
    ├── course-service/     (8082)
    └── marks-service/      (8083)
```

## Quick Start

### 1. Start Infrastructure (MySQL + Kafka)

```bash
cd Day-13-GenAI-Backend-Evaluation
docker compose up -d
```

MySQL auto-executes `sql/mini-project-schema.sql` on first container start (creates `student_service_db`, `course_service_db`, `marks_service_db`, and seed data).

### 2. Start Services in Order

```bash
# 1. Eureka Server (8761)
cd src/eureka-server && mvn spring-boot:run

# 2. Course Service (8082)
cd src/course-service && mvn spring-boot:run

# 3. Marks Service (8083)
cd src/marks-service && mvn spring-boot:run

# 4. Student Service (8081)
cd src/student-service && mvn spring-boot:run

# 5. API Gateway (8080)
cd src/api-gateway && mvn spring-boot:run
```

### 3. Run Unit Tests (JUnit 5 + Mockito)

```bash
cd src/student-service && mvn test
cd src/course-service && mvn test
cd src/marks-service && mvn test
```

## Key URLs

| Component | URL |
|---|---|
| Eureka Dashboard | `http://localhost:8761` |
| API Gateway (Students) | `http://localhost:8080/api/students` |
| API Gateway (Composite Details) | `http://localhost:8080/api/students/1/details` |
| API Gateway (Courses) | `http://localhost:8080/api/courses` |
| API Gateway (Marks) | `http://localhost:8080/api/marks` |
| Student Swagger UI | `http://localhost:8081/swagger-ui.html` |
| Course Swagger UI | `http://localhost:8082/swagger-ui.html` |
| Marks Swagger UI | `http://localhost:8083/swagger-ui.html` |
| Student Circuit Breakers | `http://localhost:8081/actuator/circuitbreakers` |
| Student Health | `http://localhost:8081/actuator/health` |
| Gateway Routes | `http://localhost:8080/actuator/gateway/routes` |

## GenAI Exercises Index

| Exercise | Document | Focus |
|---|---|---|
| **Ex 1** | [Ex1-GenAI-REST-Test-Cases.md](./docs/Ex1-GenAI-REST-Test-Cases.md) | Prompts, generated REST test cases, verification notes |
| **Ex 2** | [Ex2-GenAI-Exception-Debugging.md](./docs/Ex2-GenAI-Exception-Debugging.md) | Real Spring Boot stack trace, root cause, debugging steps |
| **Ex 3** | [Ex3-GenAI-SQL-Queries.md](./docs/Ex3-GenAI-SQL-Queries.md) | SQL analytics queries & verified expected outputs |
| **Ex 4** | [Ex4-GenAI-Code-Review.md](./docs/Ex4-GenAI-Code-Review.md) | Before/after `StudentService` review with improvements |
| **Arch** | [architecture-diagram.md](./docs/architecture-diagram.md) | Full Mermaid architecture & sequence diagrams |
