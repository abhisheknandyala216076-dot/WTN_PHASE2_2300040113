# Screenshots Checklist — Day 08: Convert Monolith into Microservices

Capture these screenshots locally and store them in this `screenshots/` folder:

- [ ] `01-mysql-three-databases.png` — MySQL Workbench showing `student_service_db`, `course_service_db`, and `marks_service_db` with seeded tables
- [ ] `02-student-service-startup.png` — Console showing `student-service` started on port `8081`
- [ ] `03-course-service-startup.png` — Console showing `course-service` started on port `8082`
- [ ] `04-marks-service-startup.png` — Console showing `marks-service` started on port `8083`
- [ ] `05-postman-student-crud.png` — Postman responses from `http://localhost:8081/students`
- [ ] `06-postman-course-crud.png` — Postman responses from `http://localhost:8082/courses`
- [ ] `07-postman-marks-crud.png` — Postman responses from `http://localhost:8083/marks`
- [ ] `08-independent-failure-isolation.png` — Proof that `student-service` (`8081`) still responds even after stopping `course-service` (`8082`)
