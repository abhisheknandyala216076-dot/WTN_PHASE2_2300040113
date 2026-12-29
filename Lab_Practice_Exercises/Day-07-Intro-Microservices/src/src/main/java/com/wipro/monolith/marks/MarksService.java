package com.wipro.monolith.marks;

import com.wipro.monolith.common.ResourceNotFoundException;
import com.wipro.monolith.course.Course;
import com.wipro.monolith.course.CourseService;
import com.wipro.monolith.student.Student;
import com.wipro.monolith.student.StudentService;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class MarksService {

    private final MarksRepository marksRepository;
    private final StudentService studentService;
    private final CourseService courseService;

    public MarksService(MarksRepository marksRepository,
                        StudentService studentService,
                        CourseService courseService) {
        this.marksRepository = marksRepository;
        this.studentService = studentService;
        this.courseService = courseService;
    }

    public Marks recordMarks(Marks marks) {
        Student student = studentService.getStudentById(marks.getStudent().getId());
        Course course = courseService.getCourseById(marks.getCourse().getId());
        marks.setStudent(student);
        marks.setCourse(course);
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
        studentService.getStudentById(studentId);
        return marksRepository.findByStudentId(studentId);
    }

    public Marks updateMarks(Long id, Marks updated) {
        Marks existing = getMarksById(id);
        Student student = studentService.getStudentById(updated.getStudent().getId());
        Course course = courseService.getCourseById(updated.getCourse().getId());
        existing.setStudent(student);
        existing.setCourse(course);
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
