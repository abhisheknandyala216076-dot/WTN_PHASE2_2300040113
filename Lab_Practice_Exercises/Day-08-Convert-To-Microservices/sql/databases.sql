-- ============================================================
-- Day 08: Database-per-Service Schema & Seed Data
-- ============================================================

-- 1. Student Service Database
CREATE DATABASE IF NOT EXISTS student_service_db;
USE student_service_db;

CREATE TABLE IF NOT EXISTS students (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(120) NOT NULL UNIQUE,
    department VARCHAR(80) NOT NULL,
    course_id BIGINT NOT NULL
);

INSERT INTO students (name, email, department, course_id) VALUES
    ('Aarav Sharma', 'aarav.sharma@wipro.com', 'CSE', 1),
    ('Diya Nair', 'diya.nair@wipro.com', 'ECE', 2),
    ('Rohan Verma', 'rohan.verma@wipro.com', 'CSE', 3)
ON DUPLICATE KEY UPDATE name = VALUES(name);

-- 2. Course Service Database
CREATE DATABASE IF NOT EXISTS course_service_db;
USE course_service_db;

CREATE TABLE IF NOT EXISTS courses (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    code VARCHAR(20) NOT NULL UNIQUE,
    name VARCHAR(120) NOT NULL,
    department VARCHAR(80) NOT NULL,
    credits INT NOT NULL
);

INSERT INTO courses (code, name, department, credits) VALUES
    ('CS301', 'Microservices Architecture', 'CSE', 4),
    ('EC204', 'Digital Signal Processing', 'ECE', 4),
    ('CS305', 'Cloud Native Engineering', 'CSE', 3)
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
    status VARCHAR(20) NOT NULL
);

INSERT INTO marks (student_id, course_id, score, semester, grade, status) VALUES
    (1, 1, 88.5, 'Sem 5', 'A', 'PASS'),
    (2, 2, 76.0, 'Sem 4', 'B', 'PASS'),
    (3, 3, 92.0, 'Sem 5', 'A+', 'PASS');
