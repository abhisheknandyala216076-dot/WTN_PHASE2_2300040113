package com.wtn.labs.openapi.controller;

import com.wtn.labs.openapi.dto.ErrorResponse;
import com.wtn.labs.openapi.dto.StudentDto;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.media.ArraySchema;
import io.swagger.v3.oas.annotations.media.Content;
import io.swagger.v3.oas.annotations.media.Schema;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.*;

import java.time.Instant;
import java.util.*;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.atomic.AtomicLong;

@RestController
@RequestMapping("/api/students")
@Tag(name = "Student Management", description = "CRUD operations for student records")
public class StudentController {

    private final Map<Long, StudentDto> store = new ConcurrentHashMap<>();
    private final AtomicLong seq = new AtomicLong(100);

    public StudentController() {
        long id1 = seq.incrementAndGet();
        store.put(id1, new StudentDto(id1, "Aarav Sharma", "CSE", "aarav@campus.edu", 89.5));
        long id2 = seq.incrementAndGet();
        store.put(id2, new StudentDto(id2, "Priya Nair", "ECE", "priya@campus.edu", 93.0));
    }

    @GetMapping
    @Operation(summary = "List all students", description = "Returns all student records, optionally filtered by department.")
    @ApiResponses({
            @ApiResponse(responseCode = "200", description = "Students retrieved successfully",
                    content = @Content(array = @ArraySchema(schema = @Schema(implementation = StudentDto.class))))
    })
    public List<StudentDto> listAll(
            @Parameter(description = "Optional department filter", example = "CSE")
            @RequestParam(required = false) String department) {
        if (department == null || department.isBlank()) {
            return new ArrayList<>(store.values());
        }
        return store.values().stream()
                .filter(s -> s.getDepartment().equalsIgnoreCase(department))
                .toList();
    }

    @GetMapping("/{id}")
    @Operation(summary = "Get student by ID", description = "Retrieves a single student record by numeric identifier.")
    @ApiResponses({
            @ApiResponse(responseCode = "200", description = "Student found",
                    content = @Content(schema = @Schema(implementation = StudentDto.class))),
            @ApiResponse(responseCode = "404", description = "Student not found",
                    content = @Content(schema = @Schema(implementation = ErrorResponse.class)))
    })
    public ResponseEntity<?> getById(
            @Parameter(description = "Numeric student ID", required = true, example = "101")
            @PathVariable Long id) {
        StudentDto found = store.get(id);
        if (found == null) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body(new ErrorResponse(Instant.now(), 404, "Student not found with ID: " + id, null));
        }
        return ResponseEntity.ok(found);
    }

    @PostMapping
    @Operation(summary = "Create a new student", description = "Registers a validated student record and rejects duplicate emails.")
    @ApiResponses({
            @ApiResponse(responseCode = "201", description = "Student created successfully",
                    content = @Content(schema = @Schema(implementation = StudentDto.class))),
            @ApiResponse(responseCode = "400", description = "Validation failed",
                    content = @Content(schema = @Schema(implementation = ErrorResponse.class))),
            @ApiResponse(responseCode = "409", description = "Duplicate email address",
                    content = @Content(schema = @Schema(implementation = ErrorResponse.class)))
    })
    public ResponseEntity<?> create(@Valid @RequestBody StudentDto payload) {
        boolean duplicate = store.values().stream()
                .anyMatch(s -> s.getEmail().equalsIgnoreCase(payload.getEmail()));
        if (duplicate) {
            return ResponseEntity.status(HttpStatus.CONFLICT)
                    .body(new ErrorResponse(Instant.now(), 409, "Email already registered: " + payload.getEmail(), null));
        }
        long id = seq.incrementAndGet();
        payload.setStudentId(id);
        store.put(id, payload);
        return ResponseEntity.status(HttpStatus.CREATED).body(payload);
    }

    @PutMapping("/{id}")
    @Operation(summary = "Update an existing student", description = "Replaces student fields for the specified ID.")
    @ApiResponses({
            @ApiResponse(responseCode = "200", description = "Student updated",
                    content = @Content(schema = @Schema(implementation = StudentDto.class))),
            @ApiResponse(responseCode = "400", description = "Validation failed",
                    content = @Content(schema = @Schema(implementation = ErrorResponse.class))),
            @ApiResponse(responseCode = "404", description = "Student not found",
                    content = @Content(schema = @Schema(implementation = ErrorResponse.class)))
    })
    public ResponseEntity<?> update(
            @Parameter(description = "Numeric student ID", required = true, example = "101")
            @PathVariable Long id,
            @Valid @RequestBody StudentDto payload) {
        if (!store.containsKey(id)) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body(new ErrorResponse(Instant.now(), 404, "Student not found with ID: " + id, null));
        }
        payload.setStudentId(id);
        store.put(id, payload);
        return ResponseEntity.ok(payload);
    }

    @DeleteMapping("/{id}")
    @Operation(summary = "Delete a student", description = "Removes a student record by ID.")
    @ApiResponses({
            @ApiResponse(responseCode = "204", description = "Student deleted"),
            @ApiResponse(responseCode = "404", description = "Student not found",
                    content = @Content(schema = @Schema(implementation = ErrorResponse.class)))
    })
    public ResponseEntity<?> delete(
            @Parameter(description = "Numeric student ID", required = true, example = "102")
            @PathVariable Long id) {
        if (store.remove(id) == null) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body(new ErrorResponse(Instant.now(), 404, "Student not found with ID: " + id, null));
        }
        return ResponseEntity.noContent().build();
    }

    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ResponseEntity<ErrorResponse> handleValidation(MethodArgumentNotValidException ex) {
        Map<String, String> fieldErrors = new LinkedHashMap<>();
        ex.getBindingResult().getFieldErrors()
                .forEach(err -> fieldErrors.put(err.getField(), err.getDefaultMessage()));
        return ResponseEntity.badRequest()
                .body(new ErrorResponse(Instant.now(), 400, "Validation failed", fieldErrors));
    }
}
