# Day 12 — Event-Driven Microservices using Apache Kafka

## Overview

Implements **asynchronous, event-driven communication** between microservices using **Apache Kafka** (KRaft mode — no Zookeeper required). When a new student registers via `POST /students`, `student-service` persists the record and publishes a `StudentRegisteredEvent` to the **`student-events`** topic. `marks-service` consumes the event from consumer group `marks-group` and automatically initializes an empty marks record (`score: 0.0`, `grade: "PENDING"`, `status: "INITIALIZED"`) for that student.

## Complete Event-Driven Workflow Diagram

```mermaid
flowchart LR
    Client["Client / Postman<br/>POST /students"] --> SC["StudentController<br/>(:8081)"]
    SC --> SS["StudentService"]
    SS --> SDB[("student_service_db")]
    SS --> Prod["StudentEventProducer<br/>(KafkaTemplate)"]
    Prod -->|"Publish JSON Event<br/>key = studentId"| Topic[("Apache Kafka (:9092)<br/>Topic: student-events<br/>(3 partitions)")]
    Topic -->|"@KafkaListener<br/>groupId = marks-group"| Cons["StudentEventConsumer<br/>(:8083)"]
    Cons --> MS["MarksService<br/>initializeMarksForStudent()"]
    MS --> MDB[("marks_service_db<br/>grade='PENDING', status='INITIALIZED'")]
```

## Project Structure

```text
Day-12-Kafka-Event-Driven/
├── README.md
├── docker-compose.yml
├── screenshots/
│   └── README.md
├── scripts/
│   ├── create-topic.bat
│   └── create-topic.sh
└── src/
    ├── student-service/    (Port 8081 — Kafka Producer)
    └── marks-service/      (Port 8083 — Kafka Consumer)
```

## How to Run

### Step 1: Start Apache Kafka (KRaft Mode) via Docker Compose

```bash
cd Day-12-Kafka-Event-Driven
docker compose up -d
```

Kafka broker listens on **`localhost:9092`**.

### Step 2: Create the `student-events` Topic

**Linux / macOS / Git Bash:**
```bash
bash scripts/create-topic.sh
```

**Windows (CMD / PowerShell):**
```bat
scripts\create-topic.bat
```

*(Note: `KafkaTopicConfig` in `student-service` also declares the `NewTopic` bean automatically on startup.)*

### Step 3: Start `marks-service` and `student-service`

```bash
# Terminal 1 — Marks Service (Kafka Consumer, Port 8083)
cd Day-12-Kafka-Event-Driven/src/marks-service
mvn spring-boot:run

# Terminal 2 — Student Service (Kafka Producer, Port 8081)
cd Day-12-Kafka-Event-Driven/src/student-service
mvn spring-boot:run
```

### Step 4: Trigger & Verify the Event Flow

Register a student:
```bash
curl -X POST http://localhost:8081/students \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Priya Menon",
    "email": "priya.menon@wipro.com",
    "department": "CSE",
    "courseId": 1
  }'
```

1. Check **`student-service` console**:
   ```text
   Published StudentRegisteredEvent to topic=student-events partition=1 offset=0 key=4
   ```
2. Check **`marks-service` console**:
   ```text
   Received StudentRegisteredEvent from student-events: studentId=4, name=Priya Menon, courseId=1
   Initialized empty marks record id=4 for studentId=4
   ```
3. Verify in **`marks-service`**:
   ```bash
   curl http://localhost:8083/marks/student/4
   ```
   Expected output:
   ```json
   [
     {
       "id": 4,
       "studentId": 4,
       "courseId": 1,
       "score": 0.0,
       "semester": "Sem 1",
       "grade": "PENDING",
       "status": "INITIALIZED"
     }
   ]
   ```

### Optional: Inspect Messages Directly from Kafka CLI

```bash
docker exec -it day12-kafka /opt/kafka/bin/kafka-console-consumer.sh \
  --bootstrap-server localhost:9092 \
  --topic student-events \
  --from-beginning
```
