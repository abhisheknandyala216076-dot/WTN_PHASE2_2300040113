# Screenshots Checklist — Day 12: Event-Driven Microservices (Apache Kafka)

Capture the following screenshots locally and save them inside this `screenshots/` folder:

- [ ] `01-docker-kafka-running.png` — `docker ps` showing `day12-kafka` container running on port `9092`
- [ ] `02-topic-created.png` — Output of `create-topic.sh` / `create-topic.bat` listing topic `student-events` (3 partitions)
- [ ] `03-post-register-student.png` — Postman `POST http://localhost:8081/students` returning `201 Created`
- [ ] `04-producer-log.png` — Console output from `student-service` showing `Published StudentRegisteredEvent to topic=student-events ...`
- [ ] `05-consumer-log.png` — Console output from `marks-service` showing `Received StudentRegisteredEvent ...` and `Initialized empty marks record ...`
- [ ] `06-auto-initialized-marks.png` — Postman `GET http://localhost:8083/marks/student/{id}` displaying the auto-created `PENDING` / `INITIALIZED` marks record
- [ ] `07-kafka-console-consumer.png` — `kafka-console-consumer.sh` displaying the JSON event payload on `student-events`
