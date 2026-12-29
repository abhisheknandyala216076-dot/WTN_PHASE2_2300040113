package com.wipro.student.service;

import com.wipro.student.client.CourseClient;
import com.wipro.student.client.MarksClient;
import com.wipro.student.dto.CourseDto;
import com.wipro.student.dto.MarksDto;
import com.wipro.student.dto.StudentDetailsResponse;
import com.wipro.student.entity.Student;
import com.wipro.student.exception.ResourceNotFoundException;
import com.wipro.student.repository.StudentRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class StudentService {

    private final StudentRepository studentRepository;
    private final CourseClient courseClient;
    private final MarksClient marksClient;

    public StudentService(StudentRepository studentRepository,
                          CourseClient courseClient,
                          MarksClient marksClient) {
        this.studentRepository = studentRepository;
        this.courseClient = courseClient;
        this.marksClient = marksClient;
    }

    public Student createStudent(Student student) {
        return studentRepository.save(student);
    }

    public List<Student> getAllStudents() {
        return studentRepository.findAll();
    }

    public Student getStudentById(Long id) {
        return studentRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Student not found with id: " + id));
    }

    public StudentDetailsResponse getStudentDetails(Long id) {
        Student student = getStudentById(id);
        CourseDto course = courseClient.getCourseById(student.getCourseId());
        List<MarksDto> marks = marksClient.getMarksByStudentId(student.getId());
        return new StudentDetailsResponse(student, course, marks);
    }

    public Student updateStudent(Long id, Student updated) {
        Student existing = getStudentById(id);
        existing.setName(updated.getName());
        existing.setEmail(updated.getEmail());
        existing.setDepartment(updated.getDepartment());
        existing.setCourseId(updated.getCourseId());
        return studentRepository.save(existing);
    }

    public void deleteStudent(Long id) {
        studentRepository.delete(getStudentById(id));
    }
}
