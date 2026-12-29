CREATE DATABASE IF NOT EXISTS student_adv_db;
USE student_adv_db;

CREATE TABLE IF NOT EXISTS departments (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    department_name VARCHAR(80) NOT NULL UNIQUE,
    hod_name VARCHAR(120)
);

CREATE TABLE IF NOT EXISTS addresses (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    street VARCHAR(255) NOT NULL,
    city VARCHAR(100) NOT NULL,
    state VARCHAR(100) NOT NULL,
    postal_code VARCHAR(10) NOT NULL
);

CREATE TABLE IF NOT EXISTS courses (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    course_code VARCHAR(20) NOT NULL UNIQUE,
    course_title VARCHAR(120) NOT NULL,
    credits INT NOT NULL
);

CREATE TABLE IF NOT EXISTS students (
    student_id BIGINT AUTO_INCREMENT PRIMARY KEY,
    student_name VARCHAR(120) NOT NULL,
    email VARCHAR(150) NOT NULL UNIQUE,
    marks DOUBLE NOT NULL,
    address_id BIGINT UNIQUE,
    department_id BIGINT,
    FOREIGN KEY (address_id) REFERENCES addresses(id),
    FOREIGN KEY (department_id) REFERENCES departments(id)
);

CREATE TABLE IF NOT EXISTS student_courses (
    student_id BIGINT NOT NULL,
    course_id BIGINT NOT NULL,
    PRIMARY KEY (student_id, course_id),
    FOREIGN KEY (student_id) REFERENCES students(student_id),
    FOREIGN KEY (course_id) REFERENCES courses(id)
);

INSERT INTO departments (department_name, hod_name) VALUES
('CSE', 'Dr. Ramesh Rao'),
('ECE', 'Dr. Lakshmi Narayanan'),
('IT', 'Dr. Suresh Babu');

INSERT INTO addresses (street, city, state, postal_code) VALUES
('12 MG Road', 'Bengaluru', 'Karnataka', '560001'),
('45 Anna Salai', 'Chennai', 'Tamil Nadu', '600002'),
('88 Jubilee Hills', 'Hyderabad', 'Telangana', '500033');

INSERT INTO courses (course_code, course_title, credits) VALUES
('CS101', 'Spring Boot Microservices', 4),
('CS102', 'React JS Frontend', 3),
('CS103', 'Database Systems', 4);

INSERT INTO students (student_name, email, marks, address_id, department_id) VALUES
('Aarav Sharma', 'aarav@campus.edu', 91.5, 1, 1),
('Priya Nair', 'priya@campus.edu', 94.0, 2, 2),
('Rohan Kulkarni', 'rohan@campus.edu', 78.5, 3, 3);

INSERT INTO student_courses (student_id, course_id) VALUES
(1, 1), (1, 2),
(2, 1), (2, 3),
(3, 2), (3, 3);
