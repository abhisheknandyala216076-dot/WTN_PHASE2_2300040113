package com.wipro.marks.service;

import com.wipro.marks.entity.Marks;
import com.wipro.marks.repository.MarksRepository;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.ArgumentCaptor;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class MarksServiceTest {

    @Mock
    private MarksRepository marksRepository;

    @InjectMocks
    private MarksService marksService;

    @Test
    void recordMarks_computesGradeAndPass() {
        Marks marks = new Marks();
        marks.setStudentId(1L);
        marks.setCourseId(1L);
        marks.setScore(92.0);
        marks.setSemester("Sem 5");

        when(marksRepository.save(any(Marks.class))).thenAnswer(inv -> inv.getArgument(0));

        Marks result = marksService.recordMarks(marks);

        assertEquals("A+", result.getGrade());
        assertEquals("PASS", result.getStatus());
    }

    @Test
    void recordMarks_belowFifty_computesFail() {
        Marks marks = new Marks();
        marks.setStudentId(5L);
        marks.setCourseId(1L);
        marks.setScore(42.0);
        marks.setSemester("Sem 5");

        when(marksRepository.save(any(Marks.class))).thenAnswer(inv -> inv.getArgument(0));

        Marks result = marksService.recordMarks(marks);

        assertEquals("F", result.getGrade());
        assertEquals("FAIL", result.getStatus());
    }

    @Test
    void initializeMarksForStudent_createsPendingRecordWhenAbsent() {
        when(marksRepository.existsByStudentIdAndCourseId(10L, 2L)).thenReturn(false);

        marksService.initializeMarksForStudent(10L, 2L);

        ArgumentCaptor<Marks> captor = ArgumentCaptor.forClass(Marks.class);
        verify(marksRepository).save(captor.capture());
        assertEquals("PENDING", captor.getValue().getGrade());
        assertEquals("INITIALIZED", captor.getValue().getStatus());
    }

    @Test
    void initializeMarksForStudent_skipsDuplicateEvent() {
        when(marksRepository.existsByStudentIdAndCourseId(10L, 2L)).thenReturn(true);

        marksService.initializeMarksForStudent(10L, 2L);

        verify(marksRepository, never()).save(any());
    }
}
