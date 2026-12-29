package com.wtn.capstone.student.kafka;

import com.wtn.capstone.student.event.StudentRegisteredEvent;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.kafka.core.KafkaTemplate;
import org.springframework.stereotype.Service;

@Service
public class StudentEventProducer {

    private static final Logger log = LoggerFactory.getLogger(StudentEventProducer.class);

    private final KafkaTemplate<String, StudentRegisteredEvent> kafkaTemplate;
    private final String studentEventsTopic;

    public StudentEventProducer(
            KafkaTemplate<String, StudentRegisteredEvent> kafkaTemplate,
            @Value("${app.kafka.topic.student-events:student-events}") String studentEventsTopic) {
        this.kafkaTemplate = kafkaTemplate;
        this.studentEventsTopic = studentEventsTopic;
    }

    public void publishStudentRegistered(StudentRegisteredEvent event) {
        try {
            kafkaTemplate.send(studentEventsTopic, event.studentCode(), event)
                    .whenComplete((result, ex) -> {
                        if (ex != null) {
                            log.error("Failed to publish StudentRegisteredEvent for {} to topic {}: {}",
                                    event.studentCode(), studentEventsTopic, ex.getMessage());
                        } else {
                            log.info("Published StudentRegisteredEvent for {} to topic {} [partition={}, offset={}]",
                                    event.studentCode(),
                                    studentEventsTopic,
                                    result.getRecordMetadata().partition(),
                                    result.getRecordMetadata().offset());
                        }
                    });
        } catch (Exception ex) {
            log.warn("Kafka broker unavailable while publishing event for {}: {}", event.studentCode(), ex.getMessage());
        }
    }
}
