# Day 07 — Architecture Analysis & Monolith vs Microservices Comparison

---

## Exercise 2: Identified Dependencies Between Modules

In the monolithic Student Management application (`com.wipro.monolith`), all four modules share the **same JVM process**, **same Maven artifact**, and **same relational database (`monolith_student_db`)**. Direct JPA object references (`@ManyToOne`) and Spring bean injections (`@Autowired` / constructor injection) create tight compile-time and runtime coupling.

### Dependency Matrix

| Source Module | Depends On | Dependency Type | Specific Coupling Point | Impact of Change |
|---|---|---|---|---|
| `department` | *(none)* | Independent / Leaf | Core reference entity (`departments` table) | Changing department schema cascades to `course` and `student` |
| `course` | `department` | Entity (`@ManyToOne`) + Service (`DepartmentService`) | `Course.department` FK (`department_id`); `CourseService` validates department exists | Cannot deploy or test `course` in isolation without `department` |
| `student` | `department`, `course` | Entity (`@ManyToOne`) + Services (`DepartmentService`, `CourseService`) | `Student.department` FK (`department_id`), `Student.course` FK (`course_id`) | Any change to `Department` or `Course` entity triggers recompilation of `student` |
| `marks` | `student`, `course` | Entity (`@ManyToOne`) + Services (`StudentService`, `CourseService`) | `Marks.student` FK (`student_id`), `Marks.course` FK (`course_id`) | Cannot calculate/validate marks independently; database FK constraints lock rows across tables |

### Direct Code-Level Coupling Issues Observed

1. **Shared Database & Foreign Key Constraints**: All 4 tables live in `monolith_student_db` with hard SQL `FOREIGN KEY` constraints. Deleting a `Department` or `Course` directly fails if referenced by `Student` or `Marks`.
2. **In-Memory Service Calls**: `StudentService` directly injects `DepartmentService` and `CourseService`. A bug or unhandled exception in `CourseService` can roll back transactions inside `StudentService`.
3. **Single Failure Domain**: An OutOfMemoryError or uncaught resource exhaustion caused by a heavy `marks` report query brings down `student`, `course`, and `department` endpoints simultaneously.
4. **Coarse-Grained Scaling**: Even if `marks` only spikes during exam week, you must scale the **entire** monolith JAR (including idle `department` and `course` logic).
5. **Single Technology Lock-In**: Every module must use Java 21, Spring Boot 3.3.5, and the same relational database engine.

### Decomposition Strategy for Day 08

| Monolith Module | Target Microservice (Day 08) | Port | Independent Database | Cross-Service Reference |
|---|---|---|---|---|
| `student` + `department` (name field) | `student-service` | `8081` | `student_service_db` | Stores `courseId` (scalar `Long`) instead of JPA `@ManyToOne Course` |
| `course` + `department` (name field) | `course-service` | `8082` | `course_service_db` | Standalone catalog |
| `marks` | `marks-service` | `8083` | `marks_service_db` | Stores `studentId` and `courseId` (scalar `Long`) instead of JPA foreign keys |

---

## Exercise 3: Monolithic Architecture Diagram

```mermaid
flowchart TB
    subgraph Clients["Clients"]
        Web["Browser / Angular / React"]
        PM["Postman / curl"]
    end

    subgraph Monolith["Single Deployable JAR — StudentManagementMonolithApplication (:8080)"]
        direction TB
        Ex["GlobalExceptionHandler (@RestControllerAdvice)"]

        subgraph DeptMod["com.wipro.monolith.department"]
            DC["DepartmentController"] --> DS["DepartmentService"] --> DR["DepartmentRepository"]
        end

        subgraph CourseMod["com.wipro.monolith.course"]
            CC["CourseController"] --> CS["CourseService"] --> CR["CourseRepository"]
        end

        subgraph StudentMod["com.wipro.monolith.student"]
            SC["StudentController"] --> SS["StudentService"] --> SR["StudentRepository"]
        end

        subgraph MarksMod["com.wipro.monolith.marks"]
            MC["MarksController"] --> MS["MarksService"] --> MR["MarksRepository"]
        end

        CS -->|"validates department"| DS
        SS -->|"validates dept & course"| DS
        SS -->|"validates course"| CS
        MS -->|"validates student"| SS
        MS -->|"validates course"| CS
    end

    subgraph DB["Single Shared Relational Database (monolith_student_db)"]
        TD[("departments")]
        TC[("courses (FK: department_id)")]
        TS[("students (FK: dept_id, course_id)")]
        TM[("marks (FK: student_id, course_id)")]
    end

    Clients -->|"HTTP / JSON"| DC
    Clients -->|"HTTP / JSON"| CC
    Clients -->|"HTTP / JSON"| SC
    Clients -->|"HTTP / JSON"| MC

    DR --> TD
    CR --> TC
    SR --> TS
    MR --> TM

    TC -.->|"FK"| TD
    TS -.->|"FK"| TD
    TS -.->|"FK"| TC
    TM -.->|"FK"| TS
    TM -.->|"FK"| TC
```

### Request Flow Example (`POST /marks`)

```mermaid
sequenceDiagram
    participant C as Client
    participant MC as MarksController
    participant MS as MarksService
    participant SS as StudentService
    participant CS as CourseService
    participant DB as monolith_student_db

    C->>MC: POST /marks {student.id, course.id, score}
    MC->>MS: recordMarks(marks)
    MS->>SS: getStudentById(studentId)
    SS->>DB: SELECT * FROM students WHERE id = ?
    DB-->>SS: Student row
    MS->>CS: getCourseById(courseId)
    CS->>DB: SELECT * FROM courses WHERE id = ?
    DB-->>CS: Course row
    MS->>MS: calculateGrade(score) & deriveStatus()
    MS->>DB: INSERT INTO marks ...
    DB-->>MS: Saved Marks row
    MS-->>MC: Marks entity
    MC-->>C: 201 Created (JSON)
```

---

## Exercise 4: Monolithic vs Microservices Comparison

### Comprehensive Comparison Table

| Dimension | Monolithic Architecture | Microservices Architecture |
|---|---|---|
| **Codebase Structure** | Single codebase, single Maven/Gradle build (`StudentManagementMonolith`) | Multiple independent codebases/builds (`student-service`, `course-service`, `marks-service`) |
| **Deployment Unit** | One deployable JAR/WAR containing all modules | Each service builds, packages, and deploys independently |
| **Database Design** | Shared database (`monolith_student_db`) with cross-table foreign keys | Database-per-service (`student_service_db`, `course_service_db`, `marks_service_db`) |
| **Communication** | Fast in-process Java method calls | Network calls over HTTP/REST (OpenFeign) or async events (Apache Kafka) |
| **Data Consistency** | Strong ACID transactions via single local DB transaction manager | Eventual consistency (Saga pattern, idempotent event consumers) |
| **Scalability** | Scale entire application uniformly (wastes resources for low-traffic modules) | Scale individual services independently based on demand (e.g., scale `marks-service` during exams) |
| **Fault Isolation** | Low — crash or memory leak in one module brings down the entire app | High — circuit breakers (Resilience4J) & fallbacks isolate failing services |
| **Technology Flexibility** | Single language/framework stack across all modules | Polyglot — each service can adopt the best language, runtime, or DB |
| **Development Velocity** | Fast for small teams; slows down as codebase & merge conflicts grow | High autonomy for multiple teams owning distinct bounded contexts |
| **Testing Complexity** | Simpler end-to-end integration tests in one process | Requires unit, contract, and distributed integration testing |
| **Operational Overhead** | Low — one process, one log stream, one health check | High — requires Service Discovery (Eureka), API Gateway, distributed tracing, Docker/K8s |
| **Debugging & Monitoring** | Straightforward stack traces inside a single JVM | Requires centralized logging, correlation IDs, Prometheus/Grafana, Zipkin |
| **Latency** | Very low (in-memory method calls) | Slightly higher (network serialization, gateway hop, load balancing) |
| **Best Suited For** | Early-stage startups, MVPs, small teams, simple CRUD apps | Large, evolving domains with multiple teams and independent scaling needs |

### When to Choose Each?

- **Start with a Monolith (or Modular Monolith)** when:
  - The domain boundaries are not yet well understood.
  - A small team (2–6 developers) wants rapid iteration without distributed systems overhead.
  - Strong ACID joins across tables are critical and traffic is modest.
- **Migrate to Microservices** when:
  - Specific modules experience drastically different traffic patterns or deployment frequencies.
  - Teams are blocked waiting on coordinated monolith releases.
  - Fault isolation (e.g., `course-service` outage should not block `student-service`) is a business requirement.
  - Clear bounded contexts exist (as demonstrated in this curriculum across Days 08 → 13).
