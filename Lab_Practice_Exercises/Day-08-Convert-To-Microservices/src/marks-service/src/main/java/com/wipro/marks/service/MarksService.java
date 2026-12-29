package com.wipro.marks.service;

import com.wipro.marks.entity.Marks;
import com.wipro.marks.exception.ResourceNotFoundException;
import com.wipro.marks.repository.MarksRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class MarksService {

    private final MarksRepository marksRepository;

    public MarksService(MarksRepository marksRepository) {
        this.marksRepository = marksRepository;
    }

    public Marks recordMarks(Marks marks) {
        applyGradeAndStatus(marks);
        return marksRepository.save(marks);
    }

    public List<Marks> getAllMarks() {
        return marksRepository.findAll();
    }

    public Marks getMarksById(Long id) {
        return marksRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Marks record not found with id: " + id));
    }

    public List<Marks> getMarksByStudent(Long studentId) {
        return marksRepository.findByStudentId(studentId);
    }

    public List<Marks> getMarksByCourse(Long courseId) {
        return marksRepository.findByCourseId(courseId);
    }

    public Marks updateMarks(Long id, Marks updated) {
        Marks existing = getMarksById(id);
        existing.setStudentId(updated.getStudentId());
        existing.setCourseId(updated.getCourseId());
        existing.setScore(updated.getScore());
        existing.setSemester(updated.getSemester());
        applyGradeAndStatus(existing);
        return marksRepository.save(existing);
    }

    public void deleteMarks(Long id) {
        Marks existing = getMarksById(id);
        marksRepository.delete(existing);
    }

    private void applyGradeAndStatus(Marks marks) {
        double score = marks.getScore();
        if (score >= 90) {
            marks.setGrade("A+");
        } else if (score >= 80) {
            marks.setGrade("A");
        } else if (score >= 70) {
            marks.setGrade("B");
        } else if (score >= 60) {
            marks.setGrade("C");
        } else if (score >= 50) {
            marks.setGrade("D");
        } else {
            marks.setGrade("F");
        }
        marks.setStatus(score >= 50 ? "PASS" : "FAIL");
    }
}
