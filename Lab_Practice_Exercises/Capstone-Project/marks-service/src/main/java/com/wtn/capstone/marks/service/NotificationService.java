package com.wtn.capstone.marks.service;

import com.wtn.capstone.marks.dto.NotificationResponse;
import com.wtn.capstone.marks.entity.Notification;
import com.wtn.capstone.marks.exception.ResourceNotFoundException;
import com.wtn.capstone.marks.repository.NotificationRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Map;

@Service
public class NotificationService {

    private static final Logger log = LoggerFactory.getLogger(NotificationService.class);
    private final NotificationRepository notificationRepository;

    public NotificationService(NotificationRepository notificationRepository) {
        this.notificationRepository = notificationRepository;
    }

    @Transactional
    public NotificationResponse createNotification(
            String recipientEmail, Long studentId, String studentCode, String type, String title, String message) {
        Notification n = new Notification();
        n.setRecipientEmail(recipientEmail.toLowerCase());
        n.setStudentId(studentId);
        n.setStudentCode(studentCode);
        n.setType(type);
        n.setTitle(title);
        n.setMessage(message);
        n.setReadStatus(false);
        Notification saved = notificationRepository.save(n);
        log.info("[NOTIFICATION] Stored {} for {} ({})", type, recipientEmail, studentCode);
        return toResponse(saved);
    }

    public List<NotificationResponse> getNotifications(Authentication auth) {
        boolean isStaff = isStaff(auth);
        if (isStaff) {
            return notificationRepository.findAllByOrderByCreatedAtDesc().stream().map(this::toResponse).toList();
        }
        String email = extractEmail(auth);
        if (email == null || email.isBlank()) {
            return List.of();
        }
        return notificationRepository.findByRecipientEmailIgnoreCaseOrderByCreatedAtDesc(email)
                .stream().map(this::toResponse).toList();
    }

    @Transactional
    public NotificationResponse markAsRead(Long id, Authentication auth) {
        Notification n = notificationRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Notification not found with id: " + id));
        if (!isStaff(auth)) {
            String email = extractEmail(auth);
            if (email == null || !n.getRecipientEmail().equalsIgnoreCase(email)) {
                throw new AccessDeniedException("Students can only update their own notifications");
            }
        }
        n.setReadStatus(true);
        return toResponse(notificationRepository.save(n));
    }

    private boolean isStaff(Authentication auth) {
        return auth != null && auth.getAuthorities().stream()
                .anyMatch(a -> a.getAuthority().equals("ROLE_ADMIN") || a.getAuthority().equals("ROLE_FACULTY"));
    }

    @SuppressWarnings("unchecked")
    private String extractEmail(Authentication auth) {
        if (auth != null && auth.getCredentials() instanceof Map<?, ?> map) {
            Object email = ((Map<String, Object>) map).get("email");
            return email != null ? email.toString() : null;
        }
        return null;
    }

    private NotificationResponse toResponse(Notification n) {
        return new NotificationResponse(
                n.getId(), n.getRecipientEmail(), n.getStudentId(), n.getStudentCode(),
                n.getType(), n.getTitle(), n.getMessage(), n.isReadStatus(), n.getCreatedAt()
        );
    }
}
