# Screenshots Checklist — Day 13: GenAI & Backend Mini Project

Capture the following screenshots locally and save them inside this `screenshots/` folder:

- [ ] `01-docker-compose-up.png` — `docker ps` showing both `day13-mysql` (`3306`) and `day13-kafka` (`9092`) healthy
- [ ] `02-eureka-dashboard.png` — `http://localhost:8761` showing `API-GATEWAY`, `STUDENT-SERVICE`, `COURSE-SERVICE`, and `MARKS-SERVICE` all `UP`
- [ ] `03-swagger-ui-student.png` — `http://localhost:8081/swagger-ui.html` displaying documented Student endpoints
- [ ] `04-swagger-ui-course-marks.png` — Swagger UI on `8082` and `8083`
- [ ] `05-gateway-student-details.png` — Postman `GET http://localhost:8080/api/students/1/details` returning live aggregated response
- [ ] `06-kafka-event-flow.png` — Postman `POST http://localhost:8080/api/students` + console logs showing Kafka publish & marks auto-initialization
- [ ] `07-resilience4j-fallback.png` — Fallback DTO returned after enabling `/api/courses/simulate-failure?enabled=true`
- [ ] `08-junit-mockito-tests.png` — Terminal showing `mvn test` passing (`BUILD SUCCESS`) across `student-service`, `course-service`, and `marks-service`
- [ ] `09-sql-queries-output.png` — MySQL Workbench results matching `docs/Ex3-GenAI-SQL-Queries.md`
