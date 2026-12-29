package com.wtn.capstone.marks.service;

import com.wtn.capstone.marks.dto.MarkRequest;
import com.wtn.capstone.marks.dto.MarkResponse;
import com.wtn.capstone.marks.dto.MarksSummaryResponse;
import com.wtn.capstone.marks.entity.Mark;
import com.wtn.capstone.marks.exception.ResourceNotFoundException;
import com.wtn.capstone.marks.repository.MarkRepository;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Map;

@Service
public class MarkService {

    private final MarkRepository markRepository;
    private final NotificationService notificationService;

    public MarkService(MarkRepository markRepository, NotificationService notificationService) {
        this.markRepository = markRepository;
        this.notificationService = notificationService;
    }

    public List<MarkResponse> getAllMarks(Authentication auth) {
        if (isStaff(auth)) {
            return markRepository.findAll().stream().map(this::toResponse).toList();
        }
        return getMyMarks(auth);
    }

    public List<MarkResponse> getMyMarks(Authentication auth) {
        String email = extractClaim(auth, "email", String.class);
        if (email != null && !email.isBlank()) {
            return markRepository.findByStudentEmailIgnoreCase(email).stream().map(this::toResponse).toList();
        }
        Long studentId = extractClaim(auth, "studentId", Long.class);
        if (studentId != null) {
            return markRepository.findByStudentId(studentId).stream().map(this::toResponse).toList();
        }
        return List.of();
    }

    public List<MarkResponse> getMarksByStudentId(Long studentId, Authentication auth) {
        if (!isStaff(auth)) {
            Long tokenStudentId = extractClaim(auth, "studentId", Long.class);
            String tokenEmail = extractClaim(auth, "email", String.class);
            List<Mark> studentMarks = markRepository.findByStudentId(studentId);
            boolean owns = (tokenStudentId != null && tokenStudentId.equals(studentId))
                    || (!studentMarks.isEmpty() && tokenEmail != null
                    && studentMarks.stream().allMatch(m -> m.getStudentEmail().equalsIgnoreCase(tokenEmail)));
            if (!owns) {
                throw new AccessDeniedException("Students can only view their own marks");
            }
            return studentMarks.stream().map(this::toResponse).toList();
        }
        return markRepository.findByStudentId(studentId).stream().map(this::toResponse).toList();
    }

    public MarkResponse getMarkById(Long id, Authentication auth) {
        Mark m = findOrThrow(id);
        if (!isStaff(auth)) {
            String tokenEmail = extractClaim(auth, "email", String.class);
            Long tokenStudentId = extractClaim(auth, "studentId", Long.class);
            boolean owns = (tokenEmail != null && m.getStudentEmail().equalsIgnoreCase(tokenEmail))
                    || (tokenStudentId != null && tokenStudentId.equals(m.getStudentId()));
            if (!owns) {
                throw new AccessDeniedException("Students can only view their own marks");
            }
        }
        return toResponse(m);
    }

    public MarksSummaryResponse getSummary(Authentication auth) {
        List<MarkResponse> records = getAllMarks(auth);
        if (records.isEmpty()) {
            return new MarksSummaryResponse(0, 0.0, 0.0, 0, 0);
        }
        double avgPct = records.stream().mapToDouble(MarkResponse::percentage).average().orElse(0.0);
        double avgGpa = records.stream().mapToDouble(r -> gradeToGpa(r.grade())).average().orElse(0.0);
        long passed = records.stream().filter(r -> "PASS".equalsIgnoreCase(r.status())).count();
        long failed = records.size() - passed;

        return new MarksSummaryResponse(
                records.size(),
                round2(avgPct),
                round2(avgGpa),
                passed,
                failed
        );
    }

    @Transactional
    public MarkResponse createMark(MarkRequest request) {
        validateMarksBounds(request.marksObtained(), request.maxMarks());
        Mark m = new Mark();
        applyRequest(m, request);
        Mark saved = markRepository.save(m);

        notificationService.createNotification(
                saved.getStudentEmail(),
                saved.getStudentId(),
                saved.getStudentCode(),
                "MARKS_PUBLISHED",
                "Marks Published: " + saved.getCourseCode(),
                String.format("Your %s marks for %s (%s) have been published: %.1f/%.1f (%s - %s).",
                        saved.getExamType(), saved.getCourseCode(), saved.getCourseTitle(),
                        saved.getMarksObtained(), saved.getMaxMarks(), saved.getGrade(), saved.getStatus())
        );

        return toResponse(saved);
    }

    @Transactional
    public MarkResponse updateMark(Long id, MarkRequest request) {
        validateMarksBounds(request.marksObtained(), request.maxMarks());
        Mark m = findOrThrow(id);
        applyRequest(m, request);
        Mark saved = markRepository.save(m);

        notificationService.createNotification(
                saved.getStudentEmail(),
                saved.getStudentId(),
                saved.getStudentCode(),
                "MARKS_UPDATED",
                "Marks Updated: " + saved.getCourseCode(),
                String.format("Your %s marks for %s have been updated to %.1f/%.1f (%s - %s).",
                        saved.getExamType(), saved.getCourseCode(),
                        saved.getMarksObtained(), saved.getMaxMarks(), saved.getGrade(), saved.getStatus())
        );

        return toResponse(saved);
    }

    @Transactional
    public void deleteMark(Long id) {
        markRepository.delete(findOrThrow(id));
    }

    private void applyRequest(Mark m, MarkRequest r) {
        m.setStudentId(r.studentId());
        m.setStudentCode(r.studentCode().trim().toUpperCase());
        m.setStudentEmail(r.studentEmail().trim().toLowerCase());
        m.setCourseId(r.courseId());
        m.setCourseCode(r.courseCode().trim().toUpperCase());
        m.setCourseTitle(r.courseTitle().trim());
        m.setMarksObtained(r.marksObtained());
        m.setMaxMarks(r.maxMarks());
        m.setSemester(r.semester());
        m.setExamType(r.examType().trim().toUpperCase());

        double pct = (r.marksObtained() / r.maxMarks()) * 100.0;
        m.setGrade(calculateGrade(pct));
        m.setStatus(pct >= 40.0 ? "PASS" : "FAIL");
    }

    private void validateMarksBounds(Double obtained, Double max) {
        if (obtained > max) {
            throw new IllegalArgumentException("Marks obtained (" + obtained + ") cannot exceed max marks (" + max + ")");
        }
    }

    public String calculateGrade(double pct) {
        if (pct >= 90) return "A+";
        if (pct >= 80) return "A";
        if (pct >= 70) return "B+";
        if (pct >= 60) return "B";
        if (pct >= 50) return "C";
        if (pct >= 40) return "D";
        return "F";
    }

    public double gradeToGpa(String grade) {
        return switch (grade) {
            case "A+" -> 4.0;
            case "A" -> 3.7;
            case "B+" -> 3.3;
            case "B" -> 3.0;
            case "C" -> 2.3;
            case "D" -> 1.7;
            default -> 0.0;
        };
    }

    private Mark findOrThrow(Long id) {
        return markRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Mark record not found with id: " + id));
    }

    private boolean isStaff(Authentication auth) {
        return auth != null && auth.getAuthorities().stream()
                .anyMatch(a -> a.getAuthority().equals("ROLE_ADMIN") || a.getAuthority().equals("ROLE_FACULTY"));
    }

    @SuppressWarnings("unchecked")
    private <T> T extractClaim(Authentication auth, String key, Class<T> type) {
        if (auth != null && auth.getCredentials() instanceof Map<?, ?> map) {
            Object val = ((Map<String, Object>) map).get(key);
            if (val != null && type.isInstance(val)) {
                return type.cast(val);
            }
        }
        return null;
    }

    private double round2(double v) {
        return Math.round(v * 100.0) / 100.0;
    }

    private MarkResponse toResponse(Mark m) {
        double pct = m.getMaxMarks() > 0 ? round2((m.getMarksObtained() / m.getMaxMarks()) * 100.0) : 0.0;
        return new MarkResponse(
                m.getId(), m.getStudentId(), m.getStudentCode(), m.getStudentEmail(),
                m.getCourseId(), m.getCourseCode(), m.getCourseTitle(),
                m.getMarksObtained(), m.getMaxMarks(), pct, m.getGrade(), m.getStatus(),
                m.getSemester(), m.getExamType(), m.getCreatedAt(), m.getUpdatedAt()
        );
    }
}
