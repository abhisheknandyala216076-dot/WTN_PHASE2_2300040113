package com.wtn.labs.openapi.dto;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.*;

@Schema(name = "Student", description = "Student profile and academic marks payload")
public class StudentDto {

    @Schema(description = "Unique auto-assigned identifier", example = "101", accessMode = Schema.AccessMode.READ_ONLY)
    private Long studentId;

    @NotBlank(message = "Student name must not be empty")
    @Schema(description = "Full name of the student", example = "Aarav Sharma", requiredMode = Schema.RequiredMode.REQUIRED)
    private String studentName;

    @NotBlank(message = "Department must not be empty")
    @Schema(description = "Academic department code", example = "CSE", requiredMode = Schema.RequiredMode.REQUIRED)
    private String department;

    @NotBlank(message = "Email must not be empty")
    @Email(message = "Email must be valid")
    @Schema(description = "Unique university email address", example = "aarav.sharma@campus.edu", requiredMode = Schema.RequiredMode.REQUIRED)
    private String email;

    @NotNull(message = "Marks are required")
    @Min(value = 0, message = "Marks must be at least 0")
    @Max(value = 100, message = "Marks must not exceed 100")
    @Schema(description = "Percentage marks scored (0 to 100)", example = "89.5", minimum = "0", maximum = "100")
    private Double marks;

    public StudentDto() {
    }

    public StudentDto(Long studentId, String studentName, String department, String email, Double marks) {
        this.studentId = studentId;
        this.studentName = studentName;
        this.department = department;
        this.email = email;
        this.marks = marks;
    }

    public Long getStudentId() { return studentId; }
    public void setStudentId(Long studentId) { this.studentId = studentId; }
    public String getStudentName() { return studentName; }
    public void setStudentName(String studentName) { this.studentName = studentName; }
    public String getDepartment() { return department; }
    public void setDepartment(String department) { this.department = department; }
    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }
    public Double getMarks() { return marks; }
    public void setMarks(Double marks) { this.marks = marks; }
}
