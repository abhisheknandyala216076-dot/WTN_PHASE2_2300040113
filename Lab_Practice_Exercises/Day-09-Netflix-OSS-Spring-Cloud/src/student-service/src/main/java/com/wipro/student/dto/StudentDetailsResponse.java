package com.wipro.student.dto;

import com.wipro.student.entity.Student;

import java.util.List;

public record StudentDetailsResponse(Student student, CourseDto course, List<MarksDto> marks) {
}
