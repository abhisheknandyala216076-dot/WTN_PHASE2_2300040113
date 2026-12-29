-- ============================================================================
-- Capstone Project: Step 2 - Schema & Seed Data
-- ============================================================================
-- IMPORTANT PASSWORD NOTE:
-- The placeholder BCrypt hashes below are intentionally formatted as valid
-- placeholders for documentation/SQL initialization clarity.
-- When student-service starts, DataInitializer automatically seeds/updates
-- real Spring Security BCrypt (cost 10) password hashes for the demo accounts:
--   Admin   : admin   / admin123   (ROLE_ADMIN)
--   Faculty : faculty / faculty123 (ROLE_FACULTY)
--   Student : aarav   / student123 (ROLE_STUDENT)
--   Student : priya   / student123 (ROLE_STUDENT)
--
-- To generate your own BCrypt hash externally:
--   python3 -c "import bcrypt; print(bcrypt.hashpw(b'YourPass', bcrypt.gensalt(10)).decode())"
-- or use POST /api/auth/register which hashes passwords via BCryptPasswordEncoder.
-- ============================================================================

-- ----------------------------------------------------------------------------
-- 1. STUDENT SERVICE DATABASE (capstone_student_db)
-- ----------------------------------------------------------------------------
USE capstone_student_db;

CREATE TABLE IF NOT EXISTS users (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) NOT NULL UNIQUE,
    email VARCHAR(120) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    full_name VARCHAR(120) NOT NULL,
    role VARCHAR(30) NOT NULL,
    enabled BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT chk_user_role CHECK (role IN ('ROLE_ADMIN', 'ROLE_FACULTY', 'ROLE_STUDENT'))
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS students (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    student_code VARCHAR(30) NOT NULL UNIQUE,
    first_name VARCHAR(60) NOT NULL,
    last_name VARCHAR(60) NOT NULL,
    email VARCHAR(120) NOT NULL UNIQUE,
    phone VARCHAR(20),
    department VARCHAR(80) NOT NULL,
    semester INT NOT NULL DEFAULT 1,
    enrollment_date DATE NOT NULL,
    user_id BIGINT NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_student_dept (department),
    INDEX idx_student_email (email),
    CONSTRAINT fk_student_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Seed users (real BCrypt hashes ensured/replaced by student-service DataInitializer on boot)
INSERT IGNORE INTO users (username, email, password, full_name, role, enabled) VALUES
('admin',   'admin@capstone.edu',   '$2a$10$REPLACE_WITH_BCRYPT_HASH_FOR_admin123_VIA_APP_BOOT',   'System Administrator', 'ROLE_ADMIN',   TRUE),
('faculty', 'faculty@capstone.edu', '$2a$10$REPLACE_WITH_BCRYPT_HASH_FOR_faculty123_VIA_APP_BOOT', 'Dr. Vikram Mehta',     'ROLE_FACULTY', TRUE),
('aarav',   'aarav@capstone.edu',   '$2a$10$REPLACE_WITH_BCRYPT_HASH_FOR_student123_VIA_APP_BOOT', 'Aarav Sharma',         'ROLE_STUDENT', TRUE),
('priya',   'priya@capstone.edu',   '$2a$10$REPLACE_WITH_BCRYPT_HASH_FOR_student123_VIA_APP_BOOT', 'Priya Nair',           'ROLE_STUDENT', TRUE);

INSERT IGNORE INTO students (student_code, first_name, last_name, email, phone, department, semester, enrollment_date, user_id)
SELECT 'STU-2026-001', 'Aarav', 'Sharma', 'aarav@capstone.edu', '9876543210', 'Computer Science', 5, '2024-08-01', id
FROM users WHERE username = 'aarav';

INSERT IGNORE INTO students (student_code, first_name, last_name, email, phone, department, semester, enrollment_date, user_id)
SELECT 'STU-2026-002', 'Priya', 'Nair', 'priya@capstone.edu', '9876543211', 'Information Technology', 5, '2024-08-01', id
FROM users WHERE username = 'priya';

INSERT IGNORE INTO students (student_code, first_name, last_name, email, phone, department, semester, enrollment_date, user_id) VALUES
('STU-2026-003', 'Rohan', 'Verma', 'rohan.verma@capstone.edu', '9876543212', 'Computer Science', 3, '2025-08-01', NULL),
('STU-2026-004', 'Sneha', 'Patel', 'sneha.patel@capstone.edu', '9876543213', 'Data Science',     5, '2024-08-01', NULL);

-- ----------------------------------------------------------------------------
-- 2. COURSE SERVICE DATABASE (capstone_course_db)
-- ----------------------------------------------------------------------------
USE capstone_course_db;

CREATE TABLE IF NOT EXISTS courses (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    course_code VARCHAR(30) NOT NULL UNIQUE,
    title VARCHAR(150) NOT NULL,
    description VARCHAR(500),
    department VARCHAR(80) NOT NULL,
    credits INT NOT NULL,
    faculty_name VARCHAR(100) NOT NULL,
    semester INT NOT NULL,
    active BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_course_dept (department),
    INDEX idx_course_semester (semester)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT IGNORE INTO courses (course_code, title, description, department, credits, faculty_name, semester, active) VALUES
('CS501', 'Full Stack Microservices',    'Spring Boot 3, Spring Cloud, React 18, JWT, and Kafka.', 'Computer Science',       4, 'Dr. Vikram Mehta',  5, TRUE),
('CS502', 'Database Systems & SQL',      'Relational modeling, indexing, transactions, and tuning.', 'Computer Science',       4, 'Prof. Ananya Iyer', 5, TRUE),
('CS503', 'Cloud Native Architecture',   'Docker, Kubernetes, observability, and circuit breakers.', 'Computer Science',       3, 'Dr. Vikram Mehta',  5, TRUE),
('IT501', 'Web Security & Cryptography', 'OAuth2, JWT, OWASP Top 10, and secure coding practices.',  'Information Technology', 3, 'Prof. Karan Rao',   5, TRUE),
('DS501', 'Applied Machine Learning',    'Supervised/unsupervised learning and model evaluation.',   'Data Science',           4, 'Dr. Neha Kulkarni', 5, TRUE);

-- ----------------------------------------------------------------------------
-- 3. MARKS SERVICE DATABASE (capstone_marks_db)
-- ----------------------------------------------------------------------------
USE capstone_marks_db;

CREATE TABLE IF NOT EXISTS marks (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    student_id BIGINT NOT NULL,
    student_code VARCHAR(30) NOT NULL,
    student_email VARCHAR(120) NOT NULL,
    course_id BIGINT NOT NULL,
    course_code VARCHAR(30) NOT NULL,
    course_title VARCHAR(150) NOT NULL,
    marks_obtained DOUBLE NOT NULL,
    max_marks DOUBLE NOT NULL DEFAULT 100,
    grade VARCHAR(5) NOT NULL,
    status VARCHAR(10) NOT NULL,
    semester INT NOT NULL,
    exam_type VARCHAR(30) NOT NULL DEFAULT 'FINAL',
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_marks_student (student_id),
    INDEX idx_marks_student_email (student_email),
    INDEX idx_marks_course (course_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS notifications (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    recipient_email VARCHAR(120) NOT NULL,
    student_id BIGINT NULL,
    student_code VARCHAR(30) NULL,
    type VARCHAR(40) NOT NULL,
    title VARCHAR(150) NOT NULL,
    message VARCHAR(600) NOT NULL,
    read_status BOOLEAN NOT NULL DEFAULT FALSE,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_notif_email (recipient_email),
    INDEX idx_notif_type (type)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT IGNORE INTO marks (id, student_id, student_code, student_email, course_id, course_code, course_title, marks_obtained, max_marks, grade, status, semester, exam_type) VALUES
(1, 1, 'STU-2026-001', 'aarav@capstone.edu', 1, 'CS501', 'Full Stack Microservices',    91.0, 100.0, 'A+', 'PASS', 5, 'FINAL'),
(2, 1, 'STU-2026-001', 'aarav@capstone.edu', 2, 'CS502', 'Database Systems & SQL',      84.5, 100.0, 'A',  'PASS', 5, 'FINAL'),
(3, 1, 'STU-2026-001', 'aarav@capstone.edu', 3, 'CS503', 'Cloud Native Architecture',   78.0, 100.0, 'B+', 'PASS', 5, 'FINAL'),
(4, 2, 'STU-2026-002', 'priya@capstone.edu', 1, 'CS501', 'Full Stack Microservices',    88.0, 100.0, 'A',  'PASS', 5, 'FINAL'),
(5, 2, 'STU-2026-002', 'priya@capstone.edu', 4, 'IT501', 'Web Security & Cryptography', 93.0, 100.0, 'A+', 'PASS', 5, 'FINAL'),
(6, 3, 'STU-2026-003', 'rohan.verma@capstone.edu', 2, 'CS502', 'Database Systems & SQL', 34.0, 100.0, 'F',  'FAIL', 3, 'MIDTERM');

INSERT IGNORE INTO notifications (id, recipient_email, student_id, student_code, type, title, message, read_status) VALUES
(1, 'aarav@capstone.edu', 1, 'STU-2026-001', 'STUDENT_REGISTERED', 'Welcome to Student Management System', 'Welcome Aarav Sharma (STU-2026-001)! Your account for Computer Science is active.', TRUE),
(2, 'priya@capstone.edu', 2, 'STU-2026-002', 'STUDENT_REGISTERED', 'Welcome to Student Management System', 'Welcome Priya Nair (STU-2026-002)! Your account for Information Technology is active.', FALSE),
(3, 'aarav@capstone.edu', 1, 'STU-2026-001', 'MARKS_PUBLISHED',    'Marks Published: CS501',               'Your FINAL marks for CS501 (Full Stack Microservices) have been published: 91.0/100 (A+).', FALSE);
