package com.wtn.capstone.marks.config;

import com.wtn.capstone.marks.entity.Mark;
import com.wtn.capstone.marks.entity.Notification;
import com.wtn.capstone.marks.repository.MarkRepository;
import com.wtn.capstone.marks.repository.NotificationRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

@Component
public class DataInitializer implements CommandLineRunner {

    private static final Logger log = LoggerFactory.getLogger(DataInitializer.class);
    private final MarkRepository markRepository;
    private final NotificationRepository notificationRepository;

    public DataInitializer(MarkRepository markRepository, NotificationRepository notificationRepository) {
        this.markRepository = markRepository;
        this.notificationRepository = notificationRepository;
    }

    @Override
    public void run(String... args) {
        if (markRepository.count() == 0) {
            seedMark(1L, "STU-2026-001", "aarav@capstone.edu", 1L, "CS501", "Full Stack Microservices", 91.0, 100.0, "A+", "PASS", 5, "FINAL");
            seedMark(1L, "STU-2026-001", "aarav@capstone.edu", 2L, "CS502", "Database Systems & SQL", 84.5, 100.0, "A", "PASS", 5, "FINAL");
            seedMark(1L, "STU-2026-001", "aarav@capstone.edu", 3L, "CS503", "Cloud Native Architecture", 78.0, 100.0, "B+", "PASS", 5, "FINAL");
            seedMark(2L, "STU-2026-002", "priya@capstone.edu", 1L, "CS501", "Full Stack Microservices", 88.0, 100.0, "A", "PASS", 5, "FINAL");
            seedMark(2L, "STU-2026-002", "priya@capstone.edu", 4L, "IT501", "Web Security & Cryptography", 93.0, 100.0, "A+", "PASS", 5, "FINAL");
            seedMark(3L, "STU-2026-003", "rohan.verma@capstone.edu", 2L, "CS502", "Database Systems & SQL", 34.0, 100.0, "F", "FAIL", 3, "MIDTERM");
            log.info("Seeded default marks into capstone_marks_db");
        }
        if (notificationRepository.count() == 0) {
            seedNotif("aarav@capstone.edu", 1L, "STU-2026-001", "STUDENT_REGISTERED",
                    "Welcome to Student Management System",
                    "Welcome Aarav Sharma (STU-2026-001)! Your account for Computer Science is active.", true);
            seedNotif("priya@capstone.edu", 2L, "STU-2026-002", "STUDENT_REGISTERED",
                    "Welcome to Student Management System",
                    "Welcome Priya Nair (STU-2026-002)! Your account for Information Technology is active.", false);
            seedNotif("aarav@capstone.edu", 1L, "STU-2026-001", "MARKS_PUBLISHED",
                    "Marks Published: CS501",
                    "Your FINAL marks for CS501 (Full Stack Microservices) have been published: 91.0/100 (A+).", false);
            log.info("Seeded default notifications into capstone_marks_db");
        }
    }

    private void seedMark(Long sid, String sCode, String sEmail, Long cid, String cCode, String cTitle,
                          double obtained, double max, String grade, String status, int sem, String exam) {
        Mark m = new Mark();
        m.setStudentId(sid);
        m.setStudentCode(sCode);
        m.setStudentEmail(sEmail);
        m.setCourseId(cid);
        m.setCourseCode(cCode);
        m.setCourseTitle(cTitle);
        m.setMarksObtained(obtained);
        m.setMaxMarks(max);
        m.setGrade(grade);
        m.setStatus(status);
        m.setSemester(sem);
        m.setExamType(exam);
        markRepository.save(m);
    }

    private void seedNotif(String email, Long sid, String code, String type, String title, String msg, boolean read) {
        Notification n = new Notification();
        n.setRecipientEmail(email);
        n.setStudentId(sid);
        n.setStudentCode(code);
        n.setType(type);
        n.setTitle(title);
        n.setMessage(msg);
        n.setReadStatus(read);
        notificationRepository.save(n);
    }
}
