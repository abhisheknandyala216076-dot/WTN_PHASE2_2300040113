package com.wipro.marks.kafka;

import com.wipro.marks.event.StudentRegisteredEvent;
import com.wipro.marks.service.MarksService;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.kafka.annotation.KafkaListener;
import org.springframework.stereotype.Component;

@Component
public class StudentEventConsumer {

    private static final Logger log = LoggerFactory.getLogger(StudentEventConsumer.class);

    private final MarksService marksService;

    public StudentEventConsumer(MarksService marksService) {
        this.marksService = marksService;
    }

    @KafkaListener(topics = "student-events", groupId = "marks-group")
    public void consumeStudentRegistered(StudentRegisteredEvent event) {
        log.info("Received StudentRegisteredEvent from student-events: studentId={}, name={}, department={}, courseId={}",
                event.studentId(), event.name(), event.department(), event.courseId());
        marksService.initializeMarksForStudent(event.studentId(), event.courseId());
    }
}
