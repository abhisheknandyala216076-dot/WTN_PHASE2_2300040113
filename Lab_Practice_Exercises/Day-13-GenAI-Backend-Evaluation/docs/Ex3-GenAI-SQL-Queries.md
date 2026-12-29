# Exercise 3 — GenAI-Assisted SQL Queries & Verified Outputs

All queries below match the seed data in [`sql/mini-project-schema.sql`](../sql/mini-project-schema.sql).

## Sample Prompt Used

> "Given three MySQL 8 schemas (`student_service_db.students`, `course_service_db.courses`, `marks_service_db.marks`), generate analytical SQL queries for student counts by department, top scorers, pass/fail breakdown, average score per course, and students enrolled in each course with their grades. Include expected outputs for the seed data."

---

### Query 1: Student Count per Department
```sql
SELECT department, COUNT(*) AS student_count
FROM student_service_db.students
GROUP BY department
ORDER BY student_count DESC, department ASC;
```

**Verified Expected Output:**
| department | student_count |
|---|---|
| CSE | 3 |
| ECE | 1 |
| IT | 1 |

---

### Query 2: Average Score per Course (Cross-Schema Analytical Query)
> *Note: In production microservices, cross-DB joins are avoided at runtime; this query is intended strictly for offline BI/analytics reporting.*

```sql
SELECT c.code, c.name AS course_name, ROUND(AVG(m.score), 2) AS avg_score, COUNT(m.id) AS total_records
FROM course_service_db.courses c
LEFT JOIN marks_service_db.marks m ON c.id = m.course_id
GROUP BY c.id, c.code, c.name
ORDER BY avg_score DESC;
```

**Verified Expected Output:**
| code | course_name | avg_score | total_records |
|---|---|---|---|
| CS305 | Cloud Native Engineering | 92.00 | 1 |
| EC204 | Digital Signal Processing | 76.00 | 1 |
| IT210 | Database Engineering | 67.50 | 1 |
| CS301 | Microservices Architecture | 65.75 | 2 |

---

### Query 3: Top Performing Students (`score >= 80`)
```sql
SELECT s.name, s.department, c.code AS course_code, m.score, m.grade
FROM marks_service_db.marks m
JOIN student_service_db.students s ON m.student_id = s.id
JOIN course_service_db.courses c ON m.course_id = c.id
WHERE m.score >= 80
ORDER BY m.score DESC;
```

**Verified Expected Output:**
| name | department | course_code | score | grade |
|---|---|---|---|---|
| Rohan Verma | CSE | CS305 | 92.0 | A+ |
| Aarav Sharma | CSE | CS301 | 88.5 | A |

---

### Query 4: Pass vs Fail Summary
```sql
SELECT status, COUNT(*) AS count, ROUND(COUNT(*) * 100.0 / (SELECT COUNT(*) FROM marks_service_db.marks), 1) AS percentage
FROM marks_service_db.marks
GROUP BY status
ORDER BY status DESC;
```

**Verified Expected Output:**
| status | count | percentage |
|---|---|---|
| PASS | 4 | 80.0 |
| FAIL | 1 | 20.0 |

---

### Query 5: Identify Failing Students for Academic Follow-Up
```sql
SELECT s.id, s.name, s.email, c.code AS course_code, m.score, m.semester
FROM marks_service_db.marks m
JOIN student_service_db.students s ON m.student_id = s.id
JOIN course_service_db.courses c ON m.course_id = c.id
WHERE m.status = 'FAIL';
```

**Verified Expected Output:**
| id | name | email | course_code | score | semester |
|---|---|---|---|---|---|
| 5 | Vikram Joshi | vikram.joshi@wipro.com | CS301 | 43.0 | Sem 5 |

---

### Query 6: Courses with Highest Enrollment
```sql
SELECT c.code, c.name, COUNT(s.id) AS enrolled_students
FROM course_service_db.courses c
LEFT JOIN student_service_db.students s ON s.course_id = c.id
GROUP BY c.id, c.code, c.name
ORDER BY enrolled_students DESC, c.code ASC;
```

**Verified Expected Output:**
| code | name | enrolled_students |
|---|---|---|
| CS301 | Microservices Architecture | 2 |
| CS305 | Cloud Native Engineering | 1 |
| EC204 | Digital Signal Processing | 1 |
| IT210 | Database Engineering | 1 |
