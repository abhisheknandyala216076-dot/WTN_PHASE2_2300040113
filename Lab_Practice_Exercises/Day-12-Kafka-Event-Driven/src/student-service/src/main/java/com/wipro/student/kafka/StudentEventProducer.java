package com.wipro.student.kafka;

import com.wipro.student.config.KafkaTopicConfig;
import com.wipro.student.event.StudentRegisteredEvent;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.kafka.core.KafkaTemplate;
import org.springframework.stereotype.Service;

@Service
public class StudentEventProducer {

    private static final Logger log = LoggerFactory.getLogger(StudentEventProducer.class);

    private final KafkaTemplate<String, StudentRegisteredEvent> kafkaTemplate;

    public StudentEventProducer(KafkaTemplate<String, StudentRegisteredEvent> kafkaTemplate) {
        this.kafkaTemplate = kafkaTemplate;
    }

    public void publishStudentRegistered(StudentRegisteredEvent event) {
        String key = String.valueOf(event.studentId());
        kafkaTemplate.send(KafkaTopicConfig.STUDENT_EVENTS_TOPIC, key, event)
                .whenComplete((result, ex) -> {
                    if (ex != null) {
                        log.error("Failed to publish StudentRegisteredEvent for studentId={} | error={}",
                                key, ex.getMessage(), ex);
                    } else {
                        log.info("Published StudentRegisteredEvent to topic={} partition={} offset={} key={}",
                                result.getRecordMetadata().topic(),
                                result.getRecordMetadata().partition(),
                                result.getRecordMetadata().offset(),
                                key);
                    }
                });
    }
}
