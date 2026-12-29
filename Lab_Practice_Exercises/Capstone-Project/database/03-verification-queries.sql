-- ============================================================================
-- Capstone Project: Step 3 - Verification Queries
-- Run after starting services or importing 02-schema-and-seed.sql
-- ============================================================================

-- 1. Verify record counts across all three microservice databases
SELECT 'capstone_student_db.users' AS table_name, COUNT(*) AS row_count FROM capstone_student_db.users
UNION ALL
SELECT 'capstone_student_db.students', COUNT(*) FROM capstone_student_db.students
UNION ALL
SELECT 'capstone_course_db.courses', COUNT(*) FROM capstone_course_db.courses
UNION ALL
SELECT 'capstone_marks_db.marks', COUNT(*) FROM capstone_marks_db.marks
UNION ALL
SELECT 'capstone_marks_db.notifications', COUNT(*) FROM capstone_marks_db.notifications;

-- 2. Verify users joined with student profiles
SELECT u.id AS user_id, u.username, u.role, s.student_code, s.department, s.semester
FROM capstone_student_db.users u
LEFT JOIN capstone_student_db.students s ON s.user_id = u.id
ORDER BY u.id;

-- 3. Verify active courses grouped by department
SELECT department, COUNT(*) AS total_courses, SUM(credits) AS total_credits
FROM capstone_course_db.courses
WHERE active = TRUE
GROUP BY department
ORDER BY department;

-- 4. Verify student performance summary (Average %, Pass/Fail counts)
SELECT
    student_code,
    student_email,
    COUNT(*) AS exams_taken,
    ROUND(AVG((marks_obtained / max_marks) * 100), 2) AS avg_percentage,
    SUM(CASE WHEN status = 'PASS' THEN 1 ELSE 0 END) AS passed_count,
    SUM(CASE WHEN status = 'FAIL' THEN 1 ELSE 0 END) AS failed_count
FROM capstone_marks_db.marks
GROUP BY student_code, student_email
ORDER BY avg_percentage DESC;

-- 5. Verify cross-database join report (Student + Course + Marks)
SELECT
    s.student_code,
    CONCAT(s.first_name, ' ', s.last_name) AS student_name,
    c.course_code,
    c.title AS course_title,
    m.marks_obtained,
    m.max_marks,
    m.grade,
    m.status,
    m.exam_type
FROM capstone_marks_db.marks m
JOIN capstone_student_db.students s ON s.id = m.student_id
JOIN capstone_course_db.courses c ON c.id = m.course_id
ORDER BY s.student_code, c.course_code;

-- 6. Verify latest Kafka-driven and marks notifications
SELECT id, recipient_email, student_code, type, title, read_status, created_at
FROM capstone_marks_db.notifications
ORDER BY created_at DESC
LIMIT 20;
