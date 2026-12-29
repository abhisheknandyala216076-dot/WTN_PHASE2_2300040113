package com.wtn.student.service;

import com.wtn.student.dto.StudentRequest;
import com.wtn.student.dto.StudentResponse;
import com.wtn.student.entity.Student;
import com.wtn.student.exception.DuplicateStudentException;
import com.wtn.student.exception.InvalidMarksException;
import com.wtn.student.exception.StudentNotFoundException;
import com.wtn.student.repository.StudentRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class StudentService {

    private final StudentRepository studentRepository;

    public StudentService(StudentRepository studentRepository) {
        this.studentRepository = studentRepository;
    }

    @Transactional(readOnly = true)
    public List<StudentResponse> getAllStudents() {
        return studentRepository.findAll()
                .stream()
                .map(StudentResponse::fromEntity)
                .toList();
    }

    @Transactional(readOnly = true)
    public StudentResponse getStudentById(Long id) {
        Student student = findOrThrow(id);
        return StudentResponse.fromEntity(student);
    }

    @Transactional
    public StudentResponse createStudent(StudentRequest request) {
        validateMarks(request.getMarks());
        if (studentRepository.existsByEmailIgnoreCase(request.getEmail())) {
            throw new DuplicateStudentException(request.getEmail());
        }
        Student student = new Student(
                request.getStudentName().trim(),
                request.getEmail().trim().toLowerCase(),
                request.getMarks()
        );
        return StudentResponse.fromEntity(studentRepository.save(student));
    }

    @Transactional
    public StudentResponse updateStudent(Long id, StudentRequest request) {
        Student existing = findOrThrow(id);
        validateMarks(request.getMarks());
        if (studentRepository.existsByEmailIgnoreCaseAndIdNot(request.getEmail(), id)) {
            throw new DuplicateStudentException(request.getEmail());
        }
        existing.setStudentName(request.getStudentName().trim());
        existing.setEmail(request.getEmail().trim().toLowerCase());
        existing.setMarks(request.getMarks());
        return StudentResponse.fromEntity(studentRepository.save(existing));
    }

    @Transactional
    public StudentResponse updateMarks(Long id, Integer marks) {
        Student existing = findOrThrow(id);
        validateMarks(marks);
        existing.setMarks(marks);
        return StudentResponse.fromEntity(studentRepository.save(existing));
    }

    @Transactional
    public void deleteStudent(Long id) {
        Student existing = findOrThrow(id);
        studentRepository.delete(existing);
    }

    private Student findOrThrow(Long id) {
        return studentRepository.findById(id)
                .orElseThrow(() -> new StudentNotFoundException(id));
    }

    private void validateMarks(Integer marks) {
        if (marks == null || marks < 0 || marks > 100) {
            throw new InvalidMarksException(marks);
        }
    }
}
