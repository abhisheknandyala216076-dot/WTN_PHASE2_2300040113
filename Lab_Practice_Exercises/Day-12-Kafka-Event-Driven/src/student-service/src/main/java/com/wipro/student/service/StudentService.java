package com.wipro.student.service;

import com.wipro.student.entity.Student;
import com.wipro.student.event.StudentRegisteredEvent;
import com.wipro.student.kafka.StudentEventProducer;
import com.wipro.student.repository.StudentRepository;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.time.Instant;
import java.util.List;

@Service
public class StudentService {

    private final StudentRepository studentRepository;
    private final StudentEventProducer eventProducer;

    public StudentService(StudentRepository studentRepository, StudentEventProducer eventProducer) {
        this.studentRepository = studentRepository;
        this.eventProducer = eventProducer;
    }

    public Student registerStudent(Student student) {
        Student saved = studentRepository.save(student);
        StudentRegisteredEvent event = new StudentRegisteredEvent(
                saved.getId(),
                saved.getName(),
                saved.getEmail(),
                saved.getDepartment(),
                saved.getCourseId(),
                Instant.now()
        );
        eventProducer.publishStudentRegistered(event);
        return saved;
    }

    public List<Student> getAllStudents() {
        return studentRepository.findAll();
    }

    public Student getStudentById(Long id) {
        return studentRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Student not found with id: " + id));
    }
}
