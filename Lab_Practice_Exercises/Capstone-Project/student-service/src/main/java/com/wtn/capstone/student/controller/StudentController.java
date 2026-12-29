package com.wtn.capstone.student.controller;

import com.wtn.capstone.student.dto.StudentDashboardResponse;
import com.wtn.capstone.student.dto.StudentRequest;
import com.wtn.capstone.student.dto.StudentResponse;
import com.wtn.capstone.student.service.StudentService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/students")
@Tag(name = "Students", description = "Student CRUD management and aggregated Resilience4J dashboard")
public class StudentController {

    private final StudentService studentService;

    public StudentController(StudentService studentService) {
        this.studentService = studentService;
    }

    @GetMapping
    @PreAuthorize("hasAnyRole('ADMIN', 'FACULTY')")
    @Operation(summary = "List or search all students (ADMIN / FACULTY only)")
    public ResponseEntity<List<StudentResponse>> getAllStudents(
            @RequestParam(value = "search", required = false) String search) {
        return ResponseEntity.ok(studentService.getAllStudents(search));
    }

    @GetMapping("/me")
    @Operation(summary = "Get the student profile linked to the logged-in user")
    public ResponseEntity<StudentResponse> getMyProfile(Authentication authentication) {
        return ResponseEntity.ok(studentService.getMyProfile(authentication.getName()));
    }

    @GetMapping("/{id}")
    @Operation(summary = "Get student by ID (ADMIN/FACULTY or owning STUDENT)")
    public ResponseEntity<StudentResponse> getStudentById(@PathVariable Long id, Authentication authentication) {
        return ResponseEntity.ok(studentService.getStudentById(id, authentication));
    }

    @GetMapping("/{id}/dashboard")
    @Operation(summary = "Aggregated student dashboard via OpenFeign + Resilience4J Circuit Breaker")
    public ResponseEntity<StudentDashboardResponse> getDashboard(@PathVariable Long id, Authentication authentication) {
        return ResponseEntity.ok(studentService.getStudentDashboard(id, authentication));
    }

    @PostMapping
    @PreAuthorize("hasAnyRole('ADMIN', 'FACULTY')")
    @Operation(summary = "Create a new student record (ADMIN / FACULTY only)")
    public ResponseEntity<StudentResponse> createStudent(@Valid @RequestBody StudentRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(studentService.createStudent(request));
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'FACULTY')")
    @Operation(summary = "Update an existing student record (ADMIN / FACULTY only)")
    public ResponseEntity<StudentResponse> updateStudent(
            @PathVariable Long id,
            @Valid @RequestBody StudentRequest request) {
        return ResponseEntity.ok(studentService.updateStudent(id, request));
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    @Operation(summary = "Delete a student record (ADMIN only)")
    public ResponseEntity<Void> deleteStudent(@PathVariable Long id) {
        studentService.deleteStudent(id);
        return ResponseEntity.noContent().build();
    }
}
