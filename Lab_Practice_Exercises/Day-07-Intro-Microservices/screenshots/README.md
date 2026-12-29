# Screenshots Checklist — Day 07: Introduction to Microservices

Capture the following screenshots locally after running the monolithic application and save them inside this `screenshots/` folder:

- [ ] `01-project-structure.png` — IDE project explorer showing `student`, `course`, `marks`, and `department` packages inside `com.wipro.monolith`
- [ ] `02-app-startup.png` — Console output showing Spring Boot started on port `8080` with Hibernate tables created
- [ ] `03-post-department.png` — Postman `POST /departments` returning `201 Created`
- [ ] `04-post-course.png` — Postman `POST /courses` returning `201 Created` with linked `department`
- [ ] `05-post-student.png` — Postman `POST /students` returning `201 Created` with linked `department` and `course`
- [ ] `06-post-marks.png` — Postman `POST /marks` returning `201 Created` with auto-calculated `grade` and `status`
- [ ] `07-get-all-students.png` — Postman `GET /students` displaying stored student records
- [ ] `08-database-tables.png` — MySQL Workbench or H2 Console showing `departments`, `courses`, `students`, and `marks` tables in the single shared database `monolith_student_db`
- [ ] `09-architecture-diagram.png` — Rendered Mermaid diagram from `docs/architecture-and-comparison.md`
