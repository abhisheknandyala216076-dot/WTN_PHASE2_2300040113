# Day 10 — Spring Cloud Gateway

## Overview

Introduces **Spring Cloud Gateway** (`api-gateway`, port `8080`) as the **single entry point** for all backend microservices registered in Eureka. Clients call `/api/students/**`, `/api/courses/**`, and `/api/marks/**` on port `8080`, and the Gateway dynamically discovers, load-balances (`lb://`), strips the `/api` prefix, logs request metadata with a correlation ID, applies global CORS rules, and forwards requests to the target microservice.

## Architecture Diagram

```mermaid
flowchart LR
    Client["Browser / React / Angular / Postman"] -->|"Single Entry :8080"| GW["API Gateway (:8080)<br/>GlobalFilter + CORS + StripPrefix"]
    GW -.->|"Discovery Lookup"| Eureka["Eureka Server (:8761)"]
    GW -->|"/api/students/** -> lb://STUDENT-SERVICE"| SS["STUDENT-SERVICE (:8081)"]
    GW -->|"/api/courses/** -> lb://COURSE-SERVICE"| CS["COURSE-SERVICE (:8082)"]
    GW -->|"/api/marks/** -> lb://MARKS-SERVICE"| MS["MARKS-SERVICE (:8083)"]
```

## Project Structure

```text
Day-10-Spring-Cloud-Gateway/
├── README.md
├── docs/
│   └── gateway-vs-direct-comparison.md
├── postman/
│   └── Day-10-Gateway.postman_collection.json
├── screenshots/
│   └── README.md
└── src/
    └── api-gateway/
        ├── pom.xml
        └── src/main/
            ├── java/com/wipro/gateway/
            │   ├── ApiGatewayApplication.java
            │   ├── config/
            │   │   └── CorsConfig.java
            │   └── filter/
            │       └── LoggingGlobalFilter.java
            └── resources/
                └── application.yml
```

## Configured Routes

| Gateway Path | Target URI (via Eureka) | Filter | Downstream Path |
|---|---|---|---|
| `/api/students/**` | `lb://STUDENT-SERVICE` | `StripPrefix=1` | `/students/**` |
| `/api/courses/**` | `lb://COURSE-SERVICE` | `StripPrefix=1` | `/courses/**` |
| `/api/marks/**` | `lb://MARKS-SERVICE` | `StripPrefix=1` | `/marks/**` |

## Startup Order

1. Start **Day 09** services first:
   - `eureka-server` (`8761`)
   - `course-service` (`8082`)
   - `marks-service` (`8083`)
   - `student-service` (`8081`)
2. Start **API Gateway** (`8080`):

```bash
cd Day-10-Spring-Cloud-Gateway/src/api-gateway
mvn spring-boot:run
```

## Verification

1. Confirm `API-GATEWAY` appears in Eureka at `http://localhost:8761`.
2. Import `postman/Day-10-Gateway.postman_collection.json` and send requests through **`http://localhost:8080`**:
   - `GET http://localhost:8080/api/students`
   - `GET http://localhost:8080/api/students/1/details`
   - `GET http://localhost:8080/api/courses`
   - `GET http://localhost:8080/api/marks/student/1`
3. Check Gateway console logs for `[GATEWAY]` entries showing correlation ID, HTTP method, path, status code, and latency (`ms`).
4. Check `GET http://localhost:8080/actuator/gateway/routes` to inspect active route definitions.
