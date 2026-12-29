# Day 11 — Circuit Breaker using Resilience4J

## Overview

Protects inter-service calls from cascading failures using **Resilience4J Circuit Breaker** and **Spring Boot Actuator**. When `course-service` (`8082`) becomes unavailable or throws errors, `student-service` (`8081`) trips the `courseServiceCB` circuit breaker and returns a graceful degraded fallback DTO instead of propagating HTTP 500 errors.

`course-service` also exposes a runtime `/courses/simulate-failure` toggle so you can trigger, inspect, and recover circuit breaker transitions without stopping processes.

## Circuit Breaker State Machine

```mermaid
stateDiagram-v2
    [*] --> CLOSED
    CLOSED --> OPEN: Failure rate >= 50%\n(after minimum 5 calls)
    OPEN --> HALF_OPEN: Wait duration elapsed\n(15s)
    HALF_OPEN --> CLOSED: Trial calls succeed\n(3 permitted calls)
    HALF_OPEN --> OPEN: Trial call fails
```

## Configuration Summary (`courseServiceCB`)

| Property | Value | Purpose |
|---|---|---|
| `slidingWindowType` | `COUNT_BASED` | Tracks the last *N* calls |
| `slidingWindowSize` | `10` | Window size used to calculate failure rate |
| `minimumNumberOfCalls` | `5` | Minimum calls required before evaluating failure rate |
| `failureRateThreshold` | `50` | Percentage of failed calls that trips `OPEN` |
| `waitDurationInOpenState` | `15s` | Time circuit stays `OPEN` (fast-fail to fallback) |
| `permittedNumberOfCallsInHalfOpenState` | `3` | Probe calls allowed in `HALF_OPEN` state |
| `automaticTransitionFromOpenToHalfOpenEnabled` | `true` | Automatically transitions to `HALF_OPEN` after 15s |
| `registerHealthIndicator` | `true` | Publishes circuit breaker state in `/actuator/health` |

## Project Structure

```text
Day-11-Circuit-Breaker-Resilience4J/
├── README.md
├── screenshots/
│   └── README.md
└── src/
    ├── course-service/     (Port 8082 — with /courses/simulate-failure toggle)
    └── student-service/    (Port 8081 — with Resilience4J courseServiceCB + fallback + Actuator)
```

## How to Run

1. Start **MySQL** (with Day 08 databases) and **Eureka Server** (`Day-09-Netflix-OSS-Spring-Cloud/src/eureka-server`, port `8761`) and **Marks Service** (`Day-09-Netflix-OSS-Spring-Cloud/src/marks-service`, port `8083`).
2. Start Day 11 `course-service` (`8082`):
   ```bash
   cd Day-11-Circuit-Breaker-Resilience4J/src/course-service
   mvn spring-boot:run
   ```
3. Start Day 11 `student-service` (`8081`):
   ```bash
   cd Day-11-Circuit-Breaker-Resilience4J/src/student-service
   mvn spring-boot:run
   ```

## Step-by-Step: Observing `CLOSED` → `OPEN` → `HALF_OPEN` → `CLOSED`

### 1. Verify Normal State (`CLOSED`)
```bash
curl http://localhost:8081/students/1/details
curl http://localhost:8081/actuator/circuitbreakers
curl http://localhost:8081/actuator/health
```
- `course.status` = `"AVAILABLE"`, `course.fallback` = `false`
- `courseServiceCB.state` = `"CLOSED"`

### 2. Enable Failure Simulation on `course-service`
```bash
curl -X POST "http://localhost:8082/courses/simulate-failure?enabled=true"
```

### 3. Send 5+ Requests to Trip the Breaker (`CLOSED` → `OPEN`)
```bash
for i in 1 2 3 4 5 6; do
  curl -s http://localhost:8081/students/1/details
  echo ""
done
```
- Every response returns HTTP `200 OK` with the **fallback DTO**:
```json
{
  "id": 1,
  "code": "UNAVAILABLE",
  "name": "Course service temporarily unavailable (Fallback)",
  "department": "N/A",
  "credits": 0,
  "status": "DEGRADED",
  "fallback": true,
  "message": "Returning graceful fallback response because course-service is unreachable or failing."
}
```
- Check `http://localhost:8081/actuator/circuitbreakers` → `state` is now **`OPEN`**.
- Check `http://localhost:8081/actuator/health` → `components.circuitBreakers.details.courseServiceCB.details.state` is **`OPEN`**.

### 4. Wait 15 Seconds (`OPEN` → `HALF_OPEN`)
Wait `15s` (the `waitDurationInOpenState`) and check:
```bash
curl http://localhost:8081/actuator/circuitbreakers
```
- `state` is now **`HALF_OPEN`**.

### 5. Recover `course-service` (`HALF_OPEN` → `CLOSED`)
```bash
curl -X POST "http://localhost:8082/courses/simulate-failure?enabled=false"
```
Send **3 successful requests** (`permittedNumberOfCallsInHalfOpenState: 3`):
```bash
for i in 1 2 3; do
  curl -s http://localhost:8081/students/1/details
  echo ""
done
curl http://localhost:8081/actuator/circuitbreakers
```
- `state` transitions back to **`CLOSED`** and `course.fallback` returns `false`.
