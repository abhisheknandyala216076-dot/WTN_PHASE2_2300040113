package com.wtn.capstone.marks.service;

import com.wtn.capstone.marks.dto.MarkRequest;
import com.wtn.capstone.marks.dto.MarkResponse;
import com.wtn.capstone.marks.dto.MarksSummaryResponse;
import com.wtn.capstone.marks.entity.Mark;
import com.wtn.capstone.marks.exception.ResourceNotFoundException;
import com.wtn.capstone.marks.repository.MarkRepository;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.authority.SimpleGrantedAuthority;

import java.util.List;
import java.util.Map;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class MarksServiceTest {

    @Mock
    private MarkRepository markRepository;

    @Mock
    private NotificationService notificationService;

    @InjectMocks
    private MarkService markService;

    @Test
    void createMark_validScore_computesGradePassAndCreatesNotification() {
        MarkRequest req = new MarkRequest(
                1L, "STU-2026-001", "aarav@capstone.edu",
                1L, "CS501", "Full Stack Microservices",
                92.0, 100.0, 5, "FINAL"
        );
        when(markRepository.save(any(Mark.class))).thenAnswer(inv -> {
            Mark m = inv.getArgument(0);
            m.setId(50L);
            return m;
        });

        MarkResponse res = markService.createMark(req);

        assertEquals(50L, res.id());
        assertEquals("A+", res.grade());
        assertEquals("PASS", res.status());
        assertEquals(92.0, res.percentage());
        verify(notificationService, times(1)).createNotification(
                eq("aarav@capstone.edu"), eq(1L), eq("STU-2026-001"),
                eq("MARKS_PUBLISHED"), anyString(), anyString()
        );
    }

    @Test
    void createMark_obtainedExceedsMax_throwsBadRequest() {
        MarkRequest req = new MarkRequest(
                1L, "STU-2026-001", "aarav@capstone.edu",
                1L, "CS501", "Full Stack", 110.0, 100.0, 5, "FINAL"
        );
        assertThrows(IllegalArgumentException.class, () -> markService.createMark(req));
        verify(markRepository, never()).save(any());
    }

    @Test
    void getMarkById_studentAccessingOtherStudentMark_throwsAccessDenied() {
        Mark m = new Mark();
        m.setId(1L);
        m.setStudentId(2L);
        m.setStudentEmail("priya@capstone.edu");
        m.setMarksObtained(88.0);
        m.setMaxMarks(100.0);
        m.setGrade("A");
        m.setStatus("PASS");
        when(markRepository.findById(1L)).thenReturn(Optional.of(m));

        var studentAuth = new UsernamePasswordAuthenticationToken(
                "aarav",
                Map.of("email", "aarav@capstone.edu", "studentId", 1L),
                List.of(new SimpleGrantedAuthority("ROLE_STUDENT"))
        );

        assertThrows(AccessDeniedException.class, () -> markService.getMarkById(1L, studentAuth));
    }

    @Test
    void getSummary_calculatesGpaAndPassFailCounts() {
        Mark m1 = new Mark();
        m1.setId(1L); m1.setStudentId(1L); m1.setMarksObtained(90.0); m1.setMaxMarks(100.0);
        m1.setGrade("A+"); m1.setStatus("PASS"); m1.setStudentEmail("a@b.edu"); m1.setCourseCode("C1");
        Mark m2 = new Mark();
        m2.setId(2L); m2.setStudentId(1L); m2.setMarksObtained(30.0); m2.setMaxMarks(100.0);
        m2.setGrade("F"); m2.setStatus("FAIL"); m2.setStudentEmail("a@b.edu"); m2.setCourseCode("C2");
        when(markRepository.findAll()).thenReturn(List.of(m1, m2));

        var adminAuth = new UsernamePasswordAuthenticationToken(
                "admin", Map.of(), List.of(new SimpleGrantedAuthority("ROLE_ADMIN"))
        );

        MarksSummaryResponse summary = markService.getSummary(adminAuth);

        assertEquals(2, summary.totalRecords());
        assertEquals(60.0, summary.averagePercentage());
        assertEquals(2.0, summary.gpa());
        assertEquals(1, summary.passedCount());
        assertEquals(1, summary.failedCount());
    }

    @Test
    void deleteMark_notFound_throwsResourceNotFound() {
        when(markRepository.findById(404L)).thenReturn(Optional.empty());
        assertThrows(ResourceNotFoundException.class, () -> markService.deleteMark(404L));
    }
}
