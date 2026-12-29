# System Architecture Diagrams

## 1. High-Level Microservices Architecture

```mermaid
flowchart LR
    UI["React 18 + Vite Frontend\n(Port 5173)\nAxios + JWT Interceptor"] -->|HTTP / CORS\nBearer JWT| GW["API Gateway\nSpring Cloud Gateway\n(Port 8080)\nJWT Logging Filter"]

    GW -->|Eureka Discovery| EU["Eureka Server\n(Port 8761)"]

    GW -->|/api/auth/**\n/api/students/**| SS["student-service\n(Port 8081)\nSpring Security + JWT\nOpenFeign + Resilience4J"]
    GW -->|/api/courses/**| CS["course-service\n(Port 8082)\nJWT Resource Filter + RBAC"]
    GW -->|/api/marks/**\n/api/notifications/**| MS["marks-service\n(Port 8083)\nJWT Resource Filter + RBAC\nNotification Service"]

    SS -.->|Register / Heartbeat| EU
    CS -.->|Register / Heartbeat| EU
    MS -.->|Register / Heartbeat| EU
    GW -.->|Fetch Registry| EU

    SS -->|OpenFeign + Circuit Breaker\nForward Authorization Header| CS
    SS -->|OpenFeign + Circuit Breaker\nForward Authorization Header| MS

    SS -->|Kafka Producer\nStudentRegisteredEvent| KF["Apache Kafka (KRaft)\nTopic: student-events\n(Port 9092)"]
    KF -->|@KafkaListener\nmarks-notification-group| MS

    SS --> DB1[("MySQL 8\ncapstone_student_db")]
    CS --> DB2[("MySQL 8\ncapstone_course_db")]
    MS --> DB3[("MySQL 8\ncapstone_marks_db")]
```

## 2. Sequence Diagram: Registration, Kafka Event & JWT Protected Request

```mermaid
sequenceDiagram
    actor User as Student / Browser
    participant FE as React Frontend (:5173)
    participant GW as API Gateway (:8080)
    participant SS as student-service (:8081)
    participant K as Kafka Broker (student-events)
    participant MS as marks-service (:8083)
    participant CS as course-service (:8082)

    User->>FE: Submit Registration Form
    FE->>GW: POST /api/auth/register
    GW->>SS: Forward request + X-Correlation-Id
    SS->>SS: Hash password (BCrypt), save User + Student
    SS-->>K: Publish StudentRegisteredEvent
    SS-->>GW: 201 Created { token, role, studentId, studentCode }
    GW-->>FE: 201 Created
    FE->>FE: Store JWT in React State + sessionStorage

    K-->>MS: Deliver StudentRegisteredEvent
    MS->>MS: NotificationService saves Welcome Notification

    User->>FE: Open Dashboard
    FE->>GW: GET /api/students/{id}/dashboard (Bearer JWT)
    GW->>GW: JwtLoggingGlobalFilter logs principal + role
    GW->>SS: Forward request + Authorization header
    SS->>CS: Feign GET /api/courses (CircuitBreaker: courseServiceCB)
    CS-->>SS: 200 OK [courses] (or fallback empty list)
    SS->>MS: Feign GET /api/marks/student/{id} (CircuitBreaker: marksServiceCB)
    MS-->>SS: 200 OK [marks] (or fallback empty list)
    SS-->>FE: 200 OK StudentDashboardResponse
```

## 3. Entity-Relationship (ER) Diagrams

### `capstone_student_db`
```mermaid
erDiagram
    USERS ||--o| STUDENTS : "links via user_id"
    USERS {
        BIGINT id PK
        VARCHAR username UK
        VARCHAR email UK
        VARCHAR password
        VARCHAR full_name
        VARCHAR role
        BOOLEAN enabled
        TIMESTAMP created_at
    }
    STUDENTS {
        BIGINT id PK
        VARCHAR student_code UK
        VARCHAR first_name
        VARCHAR last_name
        VARCHAR email UK
        VARCHAR phone
        VARCHAR department
        INT semester
        DATE enrollment_date
        BIGINT user_id FK
        TIMESTAMP created_at
        TIMESTAMP updated_at
    }
```

### `capstone_course_db`
```mermaid
erDiagram
    COURSES {
        BIGINT id PK
        VARCHAR course_code UK
        VARCHAR title
        VARCHAR description
        VARCHAR department
        INT credits
        VARCHAR faculty_name
        INT semester
        BOOLEAN active
        TIMESTAMP created_at
        TIMESTAMP updated_at
    }
```

### `capstone_marks_db`
```mermaid
erDiagram
    MARKS {
        BIGINT id PK
        BIGINT student_id
        VARCHAR student_code
        VARCHAR student_email
        BIGINT course_id
        VARCHAR course_code
        VARCHAR course_title
        DOUBLE marks_obtained
        DOUBLE max_marks
        VARCHAR grade
        VARCHAR status
        INT semester
        VARCHAR exam_type
        TIMESTAMP created_at
        TIMESTAMP updated_at
    }
    NOTIFICATIONS {
        BIGINT id PK
        VARCHAR recipient_email
        BIGINT student_id
        VARCHAR student_code
        VARCHAR type
        VARCHAR title
        VARCHAR message
        BOOLEAN read_status
        TIMESTAMP created_at
    }
```
