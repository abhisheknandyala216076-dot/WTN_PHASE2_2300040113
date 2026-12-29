package com.wtn.capstone.student.service;

import com.wtn.capstone.student.client.ExternalIntegrationService;
import com.wtn.capstone.student.dto.CourseDto;
import com.wtn.capstone.student.dto.MarkDto;
import com.wtn.capstone.student.dto.StudentDashboardResponse;
import com.wtn.capstone.student.dto.StudentRequest;
import com.wtn.capstone.student.dto.StudentResponse;
import com.wtn.capstone.student.entity.Student;
import com.wtn.capstone.student.entity.User;
import com.wtn.capstone.student.event.StudentRegisteredEvent;
import com.wtn.capstone.student.exception.DuplicateResourceException;
import com.wtn.capstone.student.exception.ResourceNotFoundException;
import com.wtn.capstone.student.kafka.StudentEventProducer;
import com.wtn.capstone.student.repository.StudentRepository;
import com.wtn.capstone.student.repository.UserRepository;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.Year;
import java.util.Collections;
import java.util.List;
import java.util.UUID;

@Service
public class StudentService {

    private final StudentRepository studentRepository;
    private final UserRepository userRepository;
    private final ExternalIntegrationService externalIntegrationService;
    private final StudentEventProducer studentEventProducer;

    public StudentService(
            StudentRepository studentRepository,
            UserRepository userRepository,
            ExternalIntegrationService externalIntegrationService,
            StudentEventProducer studentEventProducer) {
        this.studentRepository = studentRepository;
        this.userRepository = userRepository;
        this.externalIntegrationService = externalIntegrationService;
        this.studentEventProducer = studentEventProducer;
    }

    public List<StudentResponse> getAllStudents(String search) {
        List<Student> students = (search != null && !search.isBlank())
                ? studentRepository.search(search.trim())
                : studentRepository.findAll();
        return students.stream().map(this::toResponse).toList();
    }

    public StudentResponse getStudentById(Long id, Authentication auth) {
        Student student = findStudentOrThrow(id);
        enforceStudentOwnershipIfNotStaff(student, auth);
        return toResponse(student);
    }

    public StudentResponse getMyProfile(String username) {
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new ResourceNotFoundException("User not found: " + username));
        Student student = studentRepository.findByUserId(user.getId())
                .or(() -> studentRepository.findByEmail(user.getEmail()))
                .orElseThrow(() -> new ResourceNotFoundException("No student profile linked to user: " + username));
        return toResponse(student);
    }

    @Transactional
    public StudentResponse createStudent(StudentRequest request) {
        String email = request.email().trim().toLowerCase();
        if (studentRepository.existsByEmail(email)) {
            throw new DuplicateResourceException("Student with email '" + email + "' already exists");
        }

        String code = (request.studentCode() != null && !request.studentCode().isBlank())
                ? request.studentCode().trim().toUpperCase()
                : "STU-" + Year.now().getValue() + "-" + UUID.randomUUID().toString().substring(0, 4).toUpperCase();

        if (studentRepository.existsByStudentCode(code)) {
            throw new DuplicateResourceException("Student code '" + code + "' already exists");
        }

        Student student = new Student();
        student.setStudentCode(code);
        student.setFirstName(request.firstName().trim());
        student.setLastName(request.lastName().trim());
        student.setEmail(email);
        student.setPhone(request.phone());
        student.setDepartment(request.department().trim());
        student.setSemester(request.semester());
        student.setEnrollmentDate(request.enrollmentDate() != null ? request.enrollmentDate() : LocalDate.now());

        Student saved = studentRepository.save(student);

        studentEventProducer.publishStudentRegistered(new StudentRegisteredEvent(
                saved.getId(),
                saved.getStudentCode(),
                saved.getFirstName() + " " + saved.getLastName(),
                saved.getEmail(),
                saved.getDepartment(),
                saved.getSemester(),
                LocalDateTime.now()
        ));

        return toResponse(saved);
    }

    @Transactional
    public StudentResponse updateStudent(Long id, StudentRequest request) {
        Student student = findStudentOrThrow(id);
        String newEmail = request.email().trim().toLowerCase();

        if (!student.getEmail().equalsIgnoreCase(newEmail) && studentRepository.existsByEmail(newEmail)) {
            throw new DuplicateResourceException("Email '" + newEmail + "' is already used by another student");
        }

        if (request.studentCode() != null && !request.studentCode().isBlank()) {
            String newCode = request.studentCode().trim().toUpperCase();
            if (!student.getStudentCode().equalsIgnoreCase(newCode) && studentRepository.existsByStudentCode(newCode)) {
                throw new DuplicateResourceException("Student code '" + newCode + "' already exists");
            }
            student.setStudentCode(newCode);
        }

        student.setFirstName(request.firstName().trim());
        student.setLastName(request.lastName().trim());
        student.setEmail(newEmail);
        student.setPhone(request.phone());
        student.setDepartment(request.department().trim());
        student.setSemester(request.semester());
        if (request.enrollmentDate() != null) {
            student.setEnrollmentDate(request.enrollmentDate());
        }

        return toResponse(studentRepository.save(student));
    }

    @Transactional
    public void deleteStudent(Long id) {
        Student student = findStudentOrThrow(id);
        studentRepository.delete(student);
    }

    public StudentDashboardResponse getStudentDashboard(Long id, Authentication auth) {
        Student student = findStudentOrThrow(id);
        enforceStudentOwnershipIfNotStaff(student, auth);

        List<CourseDto> rawCourses = externalIntegrationService.fetchCourses();
        boolean courseFallback = (rawCourses == null);
        List<CourseDto> courses = courseFallback ? Collections.emptyList() : rawCourses;

        List<MarkDto> rawMarks = externalIntegrationService.fetchMarksForStudent(student.getId());
        boolean marksFallback = (rawMarks == null);
        List<MarkDto> marks = marksFallback ? Collections.emptyList() : rawMarks;

        double avgPercentage = marks.isEmpty() ? 0.0 :
                marks.stream()
                        .mapToDouble(m -> m.percentage() != null ? m.percentage()
                                : (m.maxMarks() != null && m.maxMarks() > 0
                                ? (m.marksObtained() / m.maxMarks()) * 100.0 : 0.0))
                        .average()
                        .orElse(0.0);

        String message;
        if (courseFallback && marksFallback) {
            message = "Both course-service and marks-service are temporarily unavailable; returning cached fallback.";
        } else if (courseFallback) {
            message = "course-service is temporarily unavailable; displaying fallback empty course list.";
        } else if (marksFallback) {
            message = "marks-service is temporarily unavailable; displaying fallback empty marks list.";
        } else {
            message = "Live dashboard aggregated from student-service, course-service, and marks-service.";
        }

        return new StudentDashboardResponse(
                toResponse(student),
                courses,
                marks,
                Math.round(avgPercentage * 100.0) / 100.0,
                courseFallback,
                marksFallback,
                message
        );
    }

    private Student findStudentOrThrow(Long id) {
        return studentRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Student not found with id: " + id));
    }

    private void enforceStudentOwnershipIfNotStaff(Student student, Authentication auth) {
        if (auth == null) return;
        boolean isStaff = auth.getAuthorities().stream()
                .anyMatch(a -> a.getAuthority().equals("ROLE_ADMIN") || a.getAuthority().equals("ROLE_FACULTY"));
        if (isStaff) return;

        User user = userRepository.findByUsername(auth.getName())
                .orElseThrow(() -> new AccessDeniedException("User not found"));
        boolean ownsRecord = (student.getUserId() != null && student.getUserId().equals(user.getId()))
                || student.getEmail().equalsIgnoreCase(user.getEmail());
        if (!ownsRecord) {
            throw new AccessDeniedException("Students can only access their own profile");
        }
    }

    private StudentResponse toResponse(Student s) {
        return new StudentResponse(
                s.getId(),
                s.getStudentCode(),
                s.getFirstName(),
                s.getLastName(),
                (s.getFirstName() + " " + s.getLastName()).trim(),
                s.getEmail(),
                s.getPhone(),
                s.getDepartment(),
                s.getSemester(),
                s.getEnrollmentDate(),
                s.getUserId(),
                s.getCreatedAt(),
                s.getUpdatedAt()
        );
    }
}
