package com.wtn.capstone.marks.repository;

import com.wtn.capstone.marks.entity.Notification;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface NotificationRepository extends JpaRepository<Notification, Long> {
    List<Notification> findAllByOrderByCreatedAtDesc();
    List<Notification> findByRecipientEmailIgnoreCaseOrderByCreatedAtDesc(String email);
    List<Notification> findByStudentIdOrderByCreatedAtDesc(Long studentId);
}
