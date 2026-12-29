package com.wipro.marks.service;

import com.wipro.marks.entity.Marks;
import com.wipro.marks.repository.MarksRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class MarksService {

    private static final Logger log = LoggerFactory.getLogger(MarksService.class);

    private final MarksRepository marksRepository;

    public MarksService(MarksRepository marksRepository) {
        this.marksRepository = marksRepository;
    }

    public void initializeMarksForStudent(Long studentId, Long courseId) {
        if (marksRepository.existsByStudentIdAndCourseId(studentId, courseId)) {
            log.info("Marks record already initialized for studentId={} courseId={}; skipping duplicate event",
                    studentId, courseId);
            return;
        }
        Marks marks = new Marks();
        marks.setStudentId(studentId);
        marks.setCourseId(courseId);
        marks.setScore(0.0);
        marks.setSemester("Sem 1");
        marks.setGrade("PENDING");
        marks.setStatus("INITIALIZED");
        Marks saved = marksRepository.save(marks);
        log.info("Initialized empty marks record id={} for studentId={} courseId={}",
                saved.getId(), studentId, courseId);
    }

    public Marks recordMarks(Marks marks) {
        double s = marks.getScore();
        if (s >= 90) marks.setGrade("A+");
        else if (s >= 80) marks.setGrade("A");
        else if (s >= 70) marks.setGrade("B");
        else if (s >= 60) marks.setGrade("C");
        else if (s >= 50) marks.setGrade("D");
        else marks.setGrade("F");
        marks.setStatus(s >= 50 ? "PASS" : "FAIL");
        return marksRepository.save(marks);
    }

    public List<Marks> getAllMarks() {
        return marksRepository.findAll();
    }

    public List<Marks> getMarksByStudent(Long studentId) {
        return marksRepository.findByStudentId(studentId);
    }
}
