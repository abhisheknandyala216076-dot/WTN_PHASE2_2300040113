package com.wipro.marks.service;

import com.wipro.marks.entity.Marks;
import com.wipro.marks.repository.MarksRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
public class MarksService {

    private static final Logger log = LoggerFactory.getLogger(MarksService.class);

    private final MarksRepository marksRepository;

    public MarksService(MarksRepository marksRepository) {
        this.marksRepository = marksRepository;
    }

    @Transactional
    public void initializeMarksForStudent(Long studentId, Long courseId) {
        if (marksRepository.existsByStudentIdAndCourseId(studentId, courseId)) {
            log.info("Marks already initialized for studentId={} courseId={}", studentId, courseId);
            return;
        }
        Marks marks = new Marks();
        marks.setStudentId(studentId);
        marks.setCourseId(courseId);
        marks.setScore(0.0);
        marks.setSemester("Sem 1");
        marks.setGrade("PENDING");
        marks.setStatus("INITIALIZED");
        marksRepository.save(marks);
        log.info("Initialized empty marks record for studentId={} courseId={}", studentId, courseId);
    }

    @Transactional
    public Marks recordMarks(Marks marks) {
        applyGradeAndStatus(marks);
        return marksRepository.save(marks);
    }

    @Transactional(readOnly = true)
    public List<Marks> getAllMarks() {
        return marksRepository.findAll();
    }

    @Transactional(readOnly = true)
    public Marks getMarksById(Long id) {
        return marksRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Marks not found with id: " + id));
    }

    @Transactional(readOnly = true)
    public List<Marks> getMarksByStudent(Long studentId) {
        return marksRepository.findByStudentId(studentId);
    }

    @Transactional
    public Marks updateMarks(Long id, Marks updated) {
        Marks existing = getMarksById(id);
        existing.setStudentId(updated.getStudentId());
        existing.setCourseId(updated.getCourseId());
        existing.setScore(updated.getScore());
        existing.setSemester(updated.getSemester());
        applyGradeAndStatus(existing);
        return marksRepository.save(existing);
    }

    @Transactional
    public void deleteMarks(Long id) {
        marksRepository.delete(getMarksById(id));
    }

    private void applyGradeAndStatus(Marks marks) {
        double s = marks.getScore();
        if (s >= 90) marks.setGrade("A+");
        else if (s >= 80) marks.setGrade("A");
        else if (s >= 70) marks.setGrade("B");
        else if (s >= 60) marks.setGrade("C");
        else if (s >= 50) marks.setGrade("D");
        else marks.setGrade("F");
        marks.setStatus(s >= 50 ? "PASS" : "FAIL");
    }
}
