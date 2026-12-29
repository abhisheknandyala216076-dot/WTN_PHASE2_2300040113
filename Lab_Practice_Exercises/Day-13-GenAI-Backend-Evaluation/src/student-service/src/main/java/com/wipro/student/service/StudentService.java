package com.wipro.student.service;

import com.wipro.student.client.MarksClient;
import com.wipro.student.dto.CourseDto;
import com.wipro.student.dto.MarksDto;
import com.wipro.student.dto.StudentDetailsResponse;
import com.wipro.student.entity.Student;
import com.wipro.student.event.StudentRegisteredEvent;
import com.wipro.student.exception.ResourceNotFoundException;
import com.wipro.student.kafka.StudentEventProducer;
import com.wipro.student.repository.StudentRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.util.List;

@Service
public class StudentService {

    private static final Logger log = LoggerFactory.getLogger(StudentService.class);

    private final StudentRepository studentRepository;
    private final CourseIntegrationService courseIntegrationService;
    private final MarksClient marksClient;
    private final StudentEventProducer eventProducer;

    public StudentService(StudentRepository studentRepository,
                          CourseIntegrationService courseIntegrationService,
                          MarksClient marksClient,
                          StudentEventProducer eventProducer) {
        this.studentRepository = studentRepository;
        this.courseIntegrationService = courseIntegrationService;
        this.marksClient = marksClient;
        this.eventProducer = eventProducer;
    }

    @Transactional
    public Student registerStudent(Student student) {
        studentRepository.findByEmail(student.getEmail()).ifPresent(existing -> {
            throw new IllegalArgumentException("Student email already exists: " + student.getEmail());
        });
        Student saved = studentRepository.save(student);
        log.info("Registered student id={} email={}", saved.getId(), saved.getEmail());
        eventProducer.publishStudentRegistered(new StudentRegisteredEvent(
                saved.getId(), saved.getName(), saved.getEmail(),
                saved.getDepartment(), saved.getCourseId(), Instant.now()));
        return saved;
    }

    @Transactional(readOnly = true)
    public List<Student> getAllStudents() {
        return studentRepository.findAll();
    }

    @Transactional(readOnly = true)
    public Student getStudentById(Long id) {
        return studentRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Student not found with id: " + id));
    }

    @Transactional(readOnly = true)
    public StudentDetailsResponse getStudentDetails(Long id) {
        Student student = getStudentById(id);
        CourseDto course = courseIntegrationService.fetchCourse(student.getCourseId());
        List<MarksDto> marks = marksClient.getMarksByStudentId(student.getId());
        return new StudentDetailsResponse(student, course, marks);
    }

    @Transactional
    public Student updateStudent(Long id, Student updated) {
        Student existing = getStudentById(id);
        existing.setName(updated.getName());
        existing.setEmail(updated.getEmail());
        existing.setDepartment(updated.getDepartment());
        existing.setCourseId(updated.getCourseId());
        return studentRepository.save(existing);
    }

    @Transactional
    public void deleteStudent(Long id) {
        studentRepository.delete(getStudentById(id));
    }
}
