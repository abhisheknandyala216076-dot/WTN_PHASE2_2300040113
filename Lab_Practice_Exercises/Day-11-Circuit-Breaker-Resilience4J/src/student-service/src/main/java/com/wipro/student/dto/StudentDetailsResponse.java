package com.wipro.student.dto;

import com.wipro.student.entity.Student;

public record StudentDetailsResponse(Student student, CourseDto course) {
}
