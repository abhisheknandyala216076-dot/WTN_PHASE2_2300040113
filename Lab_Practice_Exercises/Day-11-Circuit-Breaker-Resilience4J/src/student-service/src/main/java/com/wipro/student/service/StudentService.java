package com.wipro.student.service;

import com.wipro.student.dto.CourseDto;
import com.wipro.student.dto.StudentDetailsResponse;
import com.wipro.student.entity.Student;
import com.wipro.student.repository.StudentRepository;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
public class StudentService {

    private final StudentRepository studentRepository;
    private final CourseIntegrationService courseIntegrationService;

    public StudentService(StudentRepository studentRepository,
                          CourseIntegrationService courseIntegrationService) {
        this.studentRepository = studentRepository;
        this.courseIntegrationService = courseIntegrationService;
    }

    public Student createStudent(Student student) {
        return studentRepository.save(student);
    }

    public List<Student> getAllStudents() {
        return studentRepository.findAll();
    }

    public Student getStudentById(Long id) {
        return studentRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Student not found with id: " + id));
    }

    public StudentDetailsResponse getStudentDetails(Long id) {
        Student student = getStudentById(id);
        CourseDto course = courseIntegrationService.fetchCourse(student.getCourseId());
        return new StudentDetailsResponse(student, course);
    }
}
