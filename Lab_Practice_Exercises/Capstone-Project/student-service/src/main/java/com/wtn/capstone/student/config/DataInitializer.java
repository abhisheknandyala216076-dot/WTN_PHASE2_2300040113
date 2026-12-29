package com.wtn.capstone.student.config;

import com.wtn.capstone.student.entity.Role;
import com.wtn.capstone.student.entity.Student;
import com.wtn.capstone.student.entity.User;
import com.wtn.capstone.student.repository.StudentRepository;
import com.wtn.capstone.student.repository.UserRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.time.LocalDate;

@Component
public class DataInitializer implements CommandLineRunner {

    private static final Logger log = LoggerFactory.getLogger(DataInitializer.class);

    private final UserRepository userRepository;
    private final StudentRepository studentRepository;
    private final PasswordEncoder passwordEncoder;

    public DataInitializer(
            UserRepository userRepository,
            StudentRepository studentRepository,
            PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.studentRepository = studentRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    public void run(String... args) {
        seedOrRepairUser("admin", "admin@capstone.edu", "admin123", "System Administrator", Role.ROLE_ADMIN);
        seedOrRepairUser("faculty", "faculty@capstone.edu", "faculty123", "Dr. Vikram Mehta", Role.ROLE_FACULTY);
        User aarav = seedOrRepairUser("aarav", "aarav@capstone.edu", "student123", "Aarav Sharma", Role.ROLE_STUDENT);
        User priya = seedOrRepairUser("priya", "priya@capstone.edu", "student123", "Priya Nair", Role.ROLE_STUDENT);

        seedStudentIfAbsent("STU-2026-001", "Aarav", "Sharma", "aarav@capstone.edu", "9876543210",
                "Computer Science", 5, LocalDate.of(2024, 8, 1), aarav.getId());
        seedStudentIfAbsent("STU-2026-002", "Priya", "Nair", "priya@capstone.edu", "9876543211",
                "Information Technology", 5, LocalDate.of(2024, 8, 1), priya.getId());
        seedStudentIfAbsent("STU-2026-003", "Rohan", "Verma", "rohan.verma@capstone.edu", "9876543212",
                "Computer Science", 3, LocalDate.of(2025, 8, 1), null);
        seedStudentIfAbsent("STU-2026-004", "Sneha", "Patel", "sneha.patel@capstone.edu", "9876543213",
                "Data Science", 5, LocalDate.of(2024, 8, 1), null);
    }

    private User seedOrRepairUser(String username, String email, String rawPassword, String fullName, Role role) {
        return userRepository.findByUsername(username)
                .map(existing -> {
                    if (existing.getPassword().contains("REPLACE_WITH_BCRYPT")) {
                        existing.setPassword(passwordEncoder.encode(rawPassword));
                        log.info("Replaced SQL placeholder password with BCrypt hash for user '{}'", username);
                        return userRepository.save(existing);
                    }
                    return existing;
                })
                .orElseGet(() -> {
                    User user = new User(username, email, passwordEncoder.encode(rawPassword), fullName, role);
                    log.info("Seeded default user '{}' with role {}", username, role);
                    return userRepository.save(user);
                });
    }

    private void seedStudentIfAbsent(
            String code, String firstName, String lastName, String email, String phone,
            String department, int semester, LocalDate enrollmentDate, Long userId) {
        if (!studentRepository.existsByStudentCode(code)) {
            Student s = new Student();
            s.setStudentCode(code);
            s.setFirstName(firstName);
            s.setLastName(lastName);
            s.setEmail(email);
            s.setPhone(phone);
            s.setDepartment(department);
            s.setSemester(semester);
            s.setEnrollmentDate(enrollmentDate);
            s.setUserId(userId);
            studentRepository.save(s);
            log.info("Seeded student '{}'", code);
        }
    }
}
