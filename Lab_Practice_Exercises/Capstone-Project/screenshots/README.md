# Screenshots Checklist

Capture and save real screenshots from your running Capstone Project into this directory. Do not place fabricated or mocked images here.

## Required Screenshots

- [ ] `01-eureka-dashboard.png` — Eureka Server (`http://localhost:8761`) showing `STUDENT-SERVICE`, `COURSE-SERVICE`, `MARKS-SERVICE`, and `API-GATEWAY` registered as `UP`.
- [ ] `02-swagger-student-service.png` — Swagger UI (`http://localhost:8081/swagger-ui.html`) showing Auth and Student endpoints with Bearer JWT lock icon.
- [ ] `03-swagger-course-service.png` — Swagger UI (`http://localhost:8082/swagger-ui.html`) showing Course CRUD endpoints.
- [ ] `04-swagger-marks-service.png` — Swagger UI (`http://localhost:8083/swagger-ui.html`) showing Marks and Notifications endpoints.
- [ ] `05-postman-auth-jwt.png` — Postman login response showing JWT token, user role, and expiration.
- [ ] `06-postman-rbac-403.png` — Postman showing `401 Unauthorized` (missing token) and `403 Forbidden` (STUDENT attempting ADMIN/FACULTY write).
- [ ] `07-kafka-notification-event.png` — `marks-service` console logs / `GET /api/notifications` proving `StudentRegisteredEvent` was consumed from topic `student-events`.
- [ ] `08-resilience4j-fallback.png` — `GET /api/students/{id}/dashboard` returning graceful fallback payload when `course-service` or `marks-service` is stopped.
- [ ] `09-frontend-login.png` — React Login page with demo credentials hint.
- [ ] `10-frontend-register.png` — React Student Registration page.
- [ ] `11-frontend-dashboard.png` — React Dashboard showing profile, stats, GPA summary, and notifications.
- [ ] `12-frontend-students-crud.png` — React Students page with search, add/edit modal, and RBAC actions.
- [ ] `13-frontend-courses-crud.png` — React Courses page showing CRUD table.
- [ ] `14-frontend-marks-gpa.png` — React Marks page showing GPA/Pass-Fail summary and notifications panel.
- [ ] `15-unit-tests-pass.png` — Terminal output of `mvn test` passing for `student-service`, `course-service`, and `marks-service`.
- [ ] `16-mysql-verification.png` — Output of `database/03-verification-queries.sql` in MySQL Workbench / CLI.
