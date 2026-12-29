CREATE DATABASE IF NOT EXISTS studentdb;
USE studentdb;

CREATE TABLE IF NOT EXISTS students (
    student_id BIGINT AUTO_INCREMENT PRIMARY KEY,
    student_name VARCHAR(120) NOT NULL,
    department VARCHAR(60) NOT NULL,
    email VARCHAR(150) NOT NULL UNIQUE,
    marks DOUBLE NOT NULL
);

INSERT INTO students (student_name, department, email, marks) VALUES
('Aarav Sharma', 'CSE', 'aarav.sharma@campus.edu', 89.5),
('Divya Menon', 'ECE', 'divya.menon@campus.edu', 93.0),
('Karthik Rao', 'IT', 'karthik.rao@campus.edu', 78.0),
('Ananya Verma', 'CSE', 'ananya.verma@campus.edu', 85.5),
('Nikhil Patil', 'MECH', 'nikhil.patil@campus.edu', 69.0);

-- Verification Queries (Exercise 3)
SELECT * FROM students;
SELECT * FROM students WHERE department = 'CSE';
SELECT * FROM students WHERE marks > 80 ORDER BY marks DESC;
