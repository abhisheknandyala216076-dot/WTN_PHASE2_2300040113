package com.wtn.student.dto;

import com.wtn.student.entity.Student;

public class StudentResponse {

    private Long id;
    private String studentName;
    private String email;
    private Integer marks;

    public StudentResponse() {
    }

    public StudentResponse(Long id, String studentName, String email, Integer marks) {
        this.id = id;
        this.studentName = studentName;
        this.email = email;
        this.marks = marks;
    }

    public static StudentResponse fromEntity(Student student) {
        return new StudentResponse(
                student.getId(),
                student.getStudentName(),
                student.getEmail(),
                student.getMarks()
        );
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getStudentName() {
        return studentName;
    }

    public void setStudentName(String studentName) {
        this.studentName = studentName;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public Integer getMarks() {
        return marks;
    }

    public void setMarks(Integer marks) {
        this.marks = marks;
    }
}
