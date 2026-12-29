# WTN-FullStack-Practice — Wipro TalentNext Full Stack Labs

Complete day-wise hands-on lab solutions for the **Wipro TalentNext Full Stack Development** curriculum (Backend Spring Boot & Microservices, React JS & Node.js, TypeScript & Angular, and End-to-End Capstone Project).

## Repository Structure

```text
WTN-FullStack-Practice/
├── Day-01-Spring-REST/
├── Day-02-Spring-Data-JPA/
├── Day-03-JPA-Advanced/
├── Day-04-Exception-Handling/
├── Day-05-Spring-Testing/
├── Day-06-OpenAPI-Swagger/
├── Day-07-Intro-Microservices/
├── Day-08-Convert-To-Microservices/
├── Day-09-Netflix-OSS-Spring-Cloud/
├── Day-10-Spring-Cloud-Gateway/
├── Day-11-Circuit-Breaker-Resilience4J/
├── Day-12-Kafka-Event-Driven/
├── Day-13-GenAI-Backend-Evaluation/
├── Day-14-React-Setup/
├── Day-15-React-Components/
├── Day-16-React-Props-State/
├── Day-17-React-Events-Refs-Lifecycle/
├── Day-18-React-Forms-Composable/
├── Day-19-React-HOC-RenderProps/
├── Day-20-React-Context-Router/
├── Day-21-React-Routing-NodeJS/
├── Day-22-React-Evaluation-Integration/
├── Day-24-TypeScript/
├── Day-25-Angular-CLI/
├── Day-26-Angular-Components-Binding/
├── Day-27-Angular-Directives-Pipes/
├── Day-28-Angular-Nested-Communication/
├── Day-29-Angular-Lifecycle/
├── Day-30-Angular-Services-DI/
├── Day-31-Angular-Routing-REST/
├── Day-32-Angular-Forms/
├── Day-33-Angular-Material-Evaluation/
└── Capstone-Project/
```

Each day folder follows the submission format:
- `src/` — Complete project source code
- `screenshots/` — Folder for execution output screenshots (with capture checklist)
- `README.md` — Exercise breakdown, concepts, run instructions, and expected output

## Lab Index

### Backend Hands-On Labs (Spring Boot & Microservices)

| Folder | Topic | Key Deliverables |
|---|---|---|
| [Day-01-Spring-REST](./Day-01-Spring-REST/) | Spring REST API Fundamentals | Student model, `StudentController`, CRUD endpoints, Postman collection |
| [Day-02-Spring-Data-JPA](./Day-02-Spring-Data-JPA/) | Spring Data JPA & MySQL | `studentdb`, `Student` entity, `StudentRepository`, custom finder methods, SQL script |
| [Day-03-JPA-Advanced](./Day-03-JPA-Advanced/) | Spring Data JPA Advanced | Pagination & sorting, 1-1/1-N/M-N entity relationships, custom JPQL queries |
| [Day-04-Exception-Handling](./Day-04-Exception-Handling/) | Exception Handling & Validation | Custom exceptions, `@ControllerAdvice`, `@ExceptionHandler`, `@Valid` annotations |
| [Day-05-Spring-Testing](./Day-05-Spring-Testing/) | Spring Testing & Mocking | JUnit 5, Mockito (`@Mock`, `@InjectMocks`, `when/thenReturn`, `verify`), `MockMvc` |
| [Day-06-OpenAPI-Swagger](./Day-06-OpenAPI-Swagger/) | API Documentation using OpenAPI | Springdoc OpenAPI, Swagger UI, endpoint descriptions, params, responses, schemas |
| [Day-07-Intro-Microservices](./Day-07-Intro-Microservices/) | Introduction to Microservices | Monolith with Student/Course/Marks/Department modules, dependency analysis, architecture |
| [Day-08-Convert-To-Microservices](./Day-08-Convert-To-Microservices/) | Convert Monolith to Microservices | Student (8081), Course (8082), Marks (8083) independent apps, DB schemas, Postman |
| [Day-09-Netflix-OSS-Spring-Cloud](./Day-09-Netflix-OSS-Spring-Cloud/) | Netflix OSS & Spring Cloud | Eureka Server (8761), service registration, OpenFeign + LoadBalancer |
| [Day-10-Spring-Cloud-Gateway](./Day-10-Spring-Cloud-Gateway/) | Spring Cloud Gateway | API Gateway (8080), `/api/students/**`, `/api/courses/**`, `/api/marks/**`, discovery routing |
| [Day-11-Circuit-Breaker-Resilience4J](./Day-11-Circuit-Breaker-Resilience4J/) | Circuit Breaker (Resilience4J) | Resilience4J config, fallback method, failure simulation, CLOSED/OPEN/HALF_OPEN states |
| [Day-12-Kafka-Event-Driven](./Day-12-Kafka-Event-Driven/) | Event-Driven Microservices (Kafka) | `student-events` topic, Kafka Producer (Student), Consumer (Marks), Docker Compose |
| [Day-13-GenAI-Backend-Evaluation](./Day-13-GenAI-Backend-Evaluation/) | GenAI & Backend Mini Project | GenAI exercises (tests, debugging, SQL, review) + complete Backend Mini Project |

### React JS & Node.js Hands-On Labs

| Folder | Topic | Key Deliverables |
|---|---|---|
| [Day-14-React-Setup](./Day-14-React-Setup/) | Intro to React & Vite Setup | Vite React project structure, `Welcome` component |
| [Day-15-React-Components](./Day-15-React-Components/) | React Components & JSX | `Header`, `Footer`, `StudentList`, `StudentDetails`, reusable `StudentCard` (5 records) |
| [Day-16-React-Props-State](./Day-16-React-Props-State/) | React Props & State | Props `StudentCard`, Counter (`useState`), Marks Calculator, Student Search |
| [Day-17-React-Events-Refs-Lifecycle](./Day-17-React-Events-Refs-Lifecycle/) | Events, Refs & Lifecycle | `onClick`/`onChange`/`onSubmit`, `useRef`, class lifecycle vs `useEffect` |
| [Day-18-React-Forms-Composable](./Day-18-React-Forms-Composable/) | Composable Components & Forms | Student Registration Form, controlled & uncontrolled components, validation |
| [Day-19-React-HOC-RenderProps](./Day-19-React-HOC-RenderProps/) | HOC & Render Props | `withLogger` HOC wrapping `StudentList` & `CourseList`, Render Props example, comparison |
| [Day-20-React-Context-Router](./Day-20-React-Context-Router/) | Context API & React Router | Home/Student/Courses/About routes, `AuthContext`, protected Dashboard route |
| [Day-21-React-Routing-NodeJS](./Day-21-React-Routing-NodeJS/) | Routing Transitions & Node.js | Nested & dynamic routing (`/students/:id`), Node `http` server, buffers/streams/fs, JSON API |
| [Day-22-React-Evaluation-Integration](./Day-22-React-Evaluation-Integration/) | React Evaluation & Integration | Full React Student Management mini-project integrated with Spring Boot REST APIs |

### TypeScript & Angular Hands-On Labs

| Folder | Topic | Key Deliverables |
|---|---|---|
| [Day-24-TypeScript](./Day-24-TypeScript/) | TypeScript Fundamentals | Variables, types, arrays, functions, loops, conditions, `Student` class, inheritance, interfaces |
| [Day-25-Angular-CLI](./Day-25-Angular-CLI/) | Angular Overview & CLI | Standalone Angular project structure, Header/Footer/Home/Student components |
| [Day-26-Angular-Components-Binding](./Day-26-Angular-Components-Binding/) | Components & Data Binding | Interpolation, property/event/two-way (`ngModel`) binding, Student Profile page |
| [Day-27-Angular-Directives-Pipes](./Day-27-Angular-Directives-Pipes/) | Directives & Pipes | `@if`/`@for`/`@switch`, `*ngIf`/`*ngFor`/`*ngSwitch`, `ngClass`/`ngStyle`, built-in pipes, filter |
| [Day-28-Angular-Nested-Communication](./Day-28-Angular-Nested-Communication/) | Nested Components & Communication | `Parent`/`Child`, `@Input`, `@Output` + `EventEmitter`, reusable `StudentCard` |
| [Day-29-Angular-Lifecycle](./Day-29-Angular-Lifecycle/) | Angular Lifecycle Methods | All 8 lifecycle hooks, `ngOnInit`, `ngOnChanges`, `ngOnDestroy`, console logging |
| [Day-30-Angular-Services-DI](./Day-30-Angular-Services-DI/) | Services & Dependency Injection | `StudentService` CRUD methods, DI into `StudentComponent` |
| [Day-31-Angular-Routing-REST](./Day-31-Angular-Routing-REST/) | Routing & REST API Integration | `/home`, `/students`, `/students/:id`, `/add-student`, `HttpClient`, loading & error handling |
| [Day-32-Angular-Forms](./Day-32-Angular-Forms/) | Angular Forms | Template-Driven & Reactive Forms, validators, error messages, API submit |
| [Day-33-Angular-Material-Evaluation](./Day-33-Angular-Material-Evaluation/) | Angular Material & Evaluation | Toolbar, Sidenav, Table, Paginator, Sort, FormField, Input, Button, Dialog, CRUD dashboard |

### Capstone Project

| Folder | Topic | Key Deliverables |
|---|---|---|
| [Capstone-Project](./Capstone-Project/) | End-to-End Full Stack App | React frontend, Student/Course/Marks microservices, Eureka, Gateway, JWT + RBAC, Kafka, Resilience4J, MySQL scripts, Postman, architecture diagram, JUnit/Mockito |

## Prerequisites

- **Java 17/21** & **Apache Maven 3.9+** (for Spring Boot labs)
- **MySQL 8.x** (for JPA, Microservices & Capstone labs)
- **Docker Desktop** (optional, recommended for Kafka & MySQL via `docker-compose.yml`)
- **Node.js 18+** & **npm** (for React, Node.js, TypeScript & Angular labs)
- **Angular CLI** (`npm install -g @angular/cli`) (optional, for running Angular labs)
- **Postman** (import the provided `.postman_collection.json` files)

## Evaluation Rubric (per PDF)

| Criteria | Marks |
|---|---|
| Program implementation | 4 |
| Successful execution | 2 |
| Output and screenshots | 1 |
| Understanding and explanation | 2 |
| GitHub submission | 1 |
| **Total** | **10** |
