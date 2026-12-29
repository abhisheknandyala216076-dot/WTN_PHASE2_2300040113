# EduSphere — Full Stack Microservices Capstone Project

End-to-end **Student, Course & Marks Management System** built with **React 18 + Vite**, **Spring Boot 3.3.5 (Java 21)**, **Spring Cloud Gateway**, **Netflix Eureka**, **OpenFeign + Resilience4J**, **Spring Security 6 + JWT (`jjwt` 0.12.6) + BCrypt**, **MySQL 8 (Database-per-Service)**, and **Apache Kafka (KRaft)**.

## Project Structure

```text
Capstone-Project/
├── frontend/               # React 18 + Vite + React Router + Axios + JWT Auth (Port 5173)
├── student-service/        # Registration, Auth/JWT, Students CRUD, Feign/Resilience4J, Kafka Producer (Port 8081)
├── course-service/         # Course Management CRUD + JWT RBAC (Port 8082)
├── marks-service/          # Marks CRUD, GPA Summary, Kafka Consumer & Notifications (Port 8083)
├── api-gateway/            # Spring Cloud Gateway, CORS & JWT Logging Filter (Port 8080)
├── eureka-server/          # Netflix Eureka Discovery Server (Port 8761)
├── database/               # MySQL creation, schema + seed data, and verification scripts
├── documentation/          # Mermaid diagrams, API spec, Postman collection, GenAI log, Demo checklist
├── screenshots/            # Real screenshot verification checklist
├── docker-compose.yml      # MySQL 8.0 + Apache Kafka KRaft
├── .env.example            # Shared environment variable reference
└── README.md
```

## Tech Stack & Ports

| Component | Port | Database / Topic | Role |
|-----------|------|------------------|------|
| `eureka-server` | `8761` | — | Service Discovery |
| `api-gateway` | `8080` | — | Routing, CORS, Correlation ID & JWT Logging |
| `student-service` | `8081` | `capstone_student_db` / Produces `student-events` | Auth/JWT Issuance, Student CRUD, Aggregated Dashboard |
| `course-service` | `8082` | `capstone_course_db` | Course CRUD with RBAC |
| `marks-service` | `8083` | `capstone_marks_db` / Consumes `student-events` | Marks CRUD, GPA Summary, Notifications |
| `frontend` | `5173` | — | React 18 SPA |
| MySQL 8 | `3306` | 3 schemas | Persistence |
| Apache Kafka (KRaft) | `9092` | `student-events` | Async Event Streaming |

## Demo Accounts

`student-service`'s `DataInitializer` automatically seeds (and replaces SQL placeholder hashes with real BCrypt hashes on first startup):

| Role | Username | Password | Email |
|------|----------|----------|-------|
| `ROLE_ADMIN` | `admin` | `admin123` | `admin@capstone.edu` |
| `ROLE_FACULTY` | `faculty` | `faculty123` | `faculty@capstone.edu` |
| `ROLE_STUDENT` | `aarav` | `student123` | `aarav@capstone.edu` |
| `ROLE_STUDENT` | `priya` | `student123` | `priya@capstone.edu` |

## Prerequisites
- Java 21 (JDK) & Maven 3.9+
- Node.js 18+ & npm
- Docker Desktop (for MySQL 8 + Apache Kafka KRaft)

## Setup & Startup Guide

### 1. Start Infrastructure (MySQL 8 + Kafka KRaft)
```bash
cd Capstone-Project
docker compose up -d
```
Wait until both containers report `healthy` (`docker compose ps`). MySQL automatically executes `database/01-create-databases.sql` and `database/02-schema-and-seed.sql`.

### 2. Optional Environment Variables
All microservices share the same JWT secret env var with a safe development default:
- `JWT_SECRET` (default: `WTNCapstoneSuperSecretKeyForJWTSigning2026MustBeAtLeast32BytesLong!`)
- `JWT_EXPIRATION_MS` (default: `86400000` — 24h)
- `DB_HOST`, `DB_PORT`, `DB_USERNAME`, `DB_PASSWORD`
- `KAFKA_BOOTSTRAP_SERVERS` (default: `localhost:9092`)
- `EUREKA_URI` (default: `http://localhost:8761/eureka/`)

See `.env.example` for the full list.

### 3. Start Backend Microservices (in separate terminals, in order)
```bash
# Terminal 1: Eureka Server
cd eureka-server && mvn spring-boot:run

# Terminal 2: Student Service
cd student-service && mvn spring-boot:run

# Terminal 3: Course Service
cd course-service && mvn spring-boot:run

# Terminal 4: Marks Service
cd marks-service && mvn spring-boot:run

# Terminal 5: API Gateway
cd api-gateway && mvn spring-boot:run
```

Verify all services show `UP` at `http://localhost:8761`.

### 4. Start React Frontend
```bash
cd frontend
npm install
npm run dev
```
Open `http://localhost:5173`.

## Running Unit Tests
```bash
cd student-service && mvn test
cd course-service && mvn test
cd marks-service && mvn test
```

## Swagger UI Links
- Student Service: `http://localhost:8081/swagger-ui.html`
- Course Service: `http://localhost:8082/swagger-ui.html`
- Marks Service: `http://localhost:8083/swagger-ui.html`

## Documentation Links
- [Architecture, Sequence & ER Diagrams](documentation/architecture-diagram.md)
- [REST API & Kafka Specification](documentation/api-endpoints.md)
- [Postman Collection](documentation/Capstone-Postman-Collection.postman_collection.json)
- [GenAI Usage Log (Ex 6)](documentation/genai-usage-log.md)
- [12-Point Demo & Evaluation Checklist](documentation/demo-and-evaluation-checklist.md)
- [Screenshots Checklist](screenshots/README.md)
