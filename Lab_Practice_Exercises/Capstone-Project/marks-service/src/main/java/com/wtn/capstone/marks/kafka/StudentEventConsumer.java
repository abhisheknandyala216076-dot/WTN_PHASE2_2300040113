package com.wtn.capstone.marks.kafka;

import com.wtn.capstone.marks.event.StudentRegisteredEvent;
import com.wtn.capstone.marks.service.NotificationService;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.kafka.annotation.KafkaListener;
import org.springframework.stereotype.Component;

@Component
public class StudentEventConsumer {

    private static final Logger log = LoggerFactory.getLogger(StudentEventConsumer.class);
    private final NotificationService notificationService;

    public StudentEventConsumer(NotificationService notificationService) {
        this.notificationService = notificationService;
    }

    @KafkaListener(
            topics = "${app.kafka.topic.student-events:student-events}",
            groupId = "${spring.kafka.consumer.group-id:marks-notification-group}"
    )
    public void consumeStudentRegisteredEvent(StudentRegisteredEvent event) {
        log.info("[KAFKA-CONSUMER] Received StudentRegisteredEvent: studentCode={}, email={}, dept={}",
                event.studentCode(), event.email(), event.department());

        String title = "Welcome to Student Management System";
        String message = String.format(
                "Welcome %s (%s)! Your enrollment in %s (Semester %d) has been confirmed via event-driven onboarding.",
                event.fullName(), event.studentCode(), event.department(),
                event.semester() != null ? event.semester() : 1
        );

        notificationService.createNotification(
                event.email(),
                event.studentId(),
                event.studentCode(),
                "STUDENT_REGISTERED",
                title,
                message
        );
    }
}
