-- ============================================================
-- Day 13: Backend Mini Project — Complete MySQL Schema & Seed
-- ============================================================

-- 1. Student Service Database
CREATE DATABASE IF NOT EXISTS student_service_db;
USE student_service_db;

CREATE TABLE IF NOT EXISTS students (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(120) NOT NULL UNIQUE,
    department VARCHAR(80) NOT NULL,
    course_id BIGINT NOT NULL,
    INDEX idx_student_dept (department),
    INDEX idx_student_course (course_id)
);

INSERT INTO students (id, name, email, department, course_id) VALUES
    (1, 'Aarav Sharma', 'aarav.sharma@wipro.com', 'CSE', 1),
    (2, 'Diya Nair', 'diya.nair@wipro.com', 'ECE', 2),
    (3, 'Rohan Verma', 'rohan.verma@wipro.com', 'CSE', 3),
    (4, 'Ananya Kulkarni', 'ananya.kulkarni@wipro.com', 'IT', 4),
    (5, 'Vikram Joshi', 'vikram.joshi@wipro.com', 'CSE', 1)
ON DUPLICATE KEY UPDATE name = VALUES(name);

-- 2. Course Service Database
CREATE DATABASE IF NOT EXISTS course_service_db;
USE course_service_db;

CREATE TABLE IF NOT EXISTS courses (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    code VARCHAR(20) NOT NULL UNIQUE,
    name VARCHAR(120) NOT NULL,
    department VARCHAR(80) NOT NULL,
    credits INT NOT NULL,
    INDEX idx_course_dept (department)
);

INSERT INTO courses (id, code, name, department, credits) VALUES
    (1, 'CS301', 'Microservices Architecture', 'CSE', 4),
    (2, 'EC204', 'Digital Signal Processing', 'ECE', 4),
    (3, 'CS305', 'Cloud Native Engineering', 'CSE', 3),
    (4, 'IT210', 'Database Engineering', 'IT', 4)
ON DUPLICATE KEY UPDATE name = VALUES(name);

-- 3. Marks Service Database
CREATE DATABASE IF NOT EXISTS marks_service_db;
USE marks_service_db;

CREATE TABLE IF NOT EXISTS marks (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    student_id BIGINT NOT NULL,
    course_id BIGINT NOT NULL,
    score DOUBLE NOT NULL,
    semester VARCHAR(30) NOT NULL,
    grade VARCHAR(10) NOT NULL,
    status VARCHAR(20) NOT NULL,
    INDEX idx_marks_student (student_id),
    INDEX idx_marks_course (course_id)
);

INSERT INTO marks (id, student_id, course_id, score, semester, grade, status) VALUES
    (1, 1, 1, 88.5, 'Sem 5', 'A', 'PASS'),
    (2, 2, 2, 76.0, 'Sem 4', 'B', 'PASS'),
    (3, 3, 3, 92.0, 'Sem 5', 'A+', 'PASS'),
    (4, 4, 4, 67.5, 'Sem 3', 'C', 'PASS'),
    (5, 5, 1, 43.0, 'Sem 5', 'F', 'FAIL')
ON DUPLICATE KEY UPDATE score = VALUES(score);
