package com.wipro.monolith.course;

import com.wipro.monolith.common.ResourceNotFoundException;
import com.wipro.monolith.department.Department;
import com.wipro.monolith.department.DepartmentService;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class CourseService {

    private final CourseRepository courseRepository;
    private final DepartmentService departmentService;

    public CourseService(CourseRepository courseRepository, DepartmentService departmentService) {
        this.courseRepository = courseRepository;
        this.departmentService = departmentService;
    }

    public Course createCourse(Course course) {
        courseRepository.findByCode(course.getCode()).ifPresent(existing -> {
            throw new IllegalArgumentException("Course code already exists: " + course.getCode());
        });
        Department department = departmentService.getDepartmentById(course.getDepartment().getId());
        course.setDepartment(department);
        return courseRepository.save(course);
    }

    public List<Course> getAllCourses() {
        return courseRepository.findAll();
    }

    public Course getCourseById(Long id) {
        return courseRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Course not found with id: " + id));
    }

    public List<Course> getCoursesByDepartment(Long departmentId) {
        departmentService.getDepartmentById(departmentId);
        return courseRepository.findByDepartmentId(departmentId);
    }

    public Course updateCourse(Long id, Course updated) {
        Course existing = getCourseById(id);
        Department department = departmentService.getDepartmentById(updated.getDepartment().getId());
        existing.setCode(updated.getCode());
        existing.setName(updated.getName());
        existing.setCredits(updated.getCredits());
        existing.setDepartment(department);
        return courseRepository.save(existing);
    }

    public void deleteCourse(Long id) {
        Course existing = getCourseById(id);
        courseRepository.delete(existing);
    }
}
