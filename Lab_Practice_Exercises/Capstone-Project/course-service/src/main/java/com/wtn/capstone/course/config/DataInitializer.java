package com.wtn.capstone.course.config;

import com.wtn.capstone.course.entity.Course;
import com.wtn.capstone.course.repository.CourseRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

@Component
public class DataInitializer implements CommandLineRunner {

    private static final Logger log = LoggerFactory.getLogger(DataInitializer.class);
    private final CourseRepository courseRepository;

    public DataInitializer(CourseRepository courseRepository) {
        this.courseRepository = courseRepository;
    }

    @Override
    public void run(String... args) {
        if (courseRepository.count() > 0) return;
        seed("CS501", "Full Stack Microservices", "Spring Boot 3, Spring Cloud, React 18, JWT, and Kafka.", "Computer Science", 4, "Dr. Vikram Mehta", 5);
        seed("CS502", "Database Systems & SQL", "Relational modeling, indexing, transactions, and tuning.", "Computer Science", 4, "Prof. Ananya Iyer", 5);
        seed("CS503", "Cloud Native Architecture", "Docker, Kubernetes, observability, and circuit breakers.", "Computer Science", 3, "Dr. Vikram Mehta", 5);
        seed("IT501", "Web Security & Cryptography", "OAuth2, JWT, OWASP Top 10, and secure coding practices.", "Information Technology", 3, "Prof. Karan Rao", 5);
        seed("DS501", "Applied Machine Learning", "Supervised/unsupervised learning and model evaluation.", "Data Science", 4, "Dr. Neha Kulkarni", 5);
        log.info("Seeded default courses into capstone_course_db");
    }

    private void seed(String code, String title, String desc, String dept, int credits, String faculty, int sem) {
        Course c = new Course();
        c.setCourseCode(code);
        c.setTitle(title);
        c.setDescription(desc);
        c.setDepartment(dept);
        c.setCredits(credits);
        c.setFacultyName(faculty);
        c.setSemester(sem);
        c.setActive(true);
        courseRepository.save(c);
    }
}
