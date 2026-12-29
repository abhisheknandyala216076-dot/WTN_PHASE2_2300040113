package com.wtn.capstone.course.repository;

import com.wtn.capstone.course.entity.Course;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;

public interface CourseRepository extends JpaRepository<Course, Long> {
    Optional<Course> findByCourseCode(String courseCode);
    boolean existsByCourseCode(String courseCode);
    List<Course> findByDepartmentIgnoreCase(String department);
    List<Course> findBySemester(Integer semester);
    List<Course> findByTitleContainingIgnoreCaseOrCourseCodeContainingIgnoreCase(String title, String code);
}
