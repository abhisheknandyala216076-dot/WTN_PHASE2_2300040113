package com.wipro.course.service;

import com.wipro.course.entity.Course;
import com.wipro.course.exception.ResourceNotFoundException;
import com.wipro.course.repository.CourseRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class CourseService {

    private final CourseRepository courseRepository;

    public CourseService(CourseRepository courseRepository) {
        this.courseRepository = courseRepository;
    }

    @Transactional
    public Course createCourse(Course course) {
        courseRepository.findByCode(course.getCode()).ifPresent(existing -> {
            throw new IllegalArgumentException("Course code already exists: " + course.getCode());
        });
        return courseRepository.save(course);
    }

    @Transactional(readOnly = true)
    public List<Course> getAllCourses() {
        return courseRepository.findAll();
    }

    @Transactional(readOnly = true)
    public Course getCourseById(Long id) {
        return courseRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Course not found with id: " + id));
    }

    @Transactional(readOnly = true)
    public List<Course> getCoursesByDepartment(String department) {
        return courseRepository.findByDepartmentIgnoreCase(department);
    }

    @Transactional
    public Course updateCourse(Long id, Course updated) {
        Course existing = getCourseById(id);
        existing.setCode(updated.getCode());
        existing.setName(updated.getName());
        existing.setDepartment(updated.getDepartment());
        existing.setCredits(updated.getCredits());
        return courseRepository.save(existing);
    }

    @Transactional
    public void deleteCourse(Long id) {
        courseRepository.delete(getCourseById(id));
    }
}
