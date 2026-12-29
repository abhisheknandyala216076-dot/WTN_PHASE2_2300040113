package com.wtn.capstone.course.service;

import com.wtn.capstone.course.dto.CourseRequest;
import com.wtn.capstone.course.dto.CourseResponse;
import com.wtn.capstone.course.entity.Course;
import com.wtn.capstone.course.exception.DuplicateResourceException;
import com.wtn.capstone.course.exception.ResourceNotFoundException;
import com.wtn.capstone.course.repository.CourseRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class CourseService {

    private final CourseRepository courseRepository;

    public CourseService(CourseRepository courseRepository) {
        this.courseRepository = courseRepository;
    }

    public List<CourseResponse> getAllCourses(String search, String department) {
        List<Course> courses;
        if (search != null && !search.isBlank()) {
            String q = search.trim();
            courses = courseRepository.findByTitleContainingIgnoreCaseOrCourseCodeContainingIgnoreCase(q, q);
        } else if (department != null && !department.isBlank()) {
            courses = courseRepository.findByDepartmentIgnoreCase(department.trim());
        } else {
            courses = courseRepository.findAll();
        }
        return courses.stream().map(this::toResponse).toList();
    }

    public CourseResponse getCourseById(Long id) {
        return toResponse(findOrThrow(id));
    }

    @Transactional
    public CourseResponse createCourse(CourseRequest request) {
        String code = request.courseCode().trim().toUpperCase();
        if (courseRepository.existsByCourseCode(code)) {
            throw new DuplicateResourceException("Course code '" + code + "' already exists");
        }
        Course c = new Course();
        c.setCourseCode(code);
        c.setTitle(request.title().trim());
        c.setDescription(request.description());
        c.setDepartment(request.department().trim());
        c.setCredits(request.credits());
        c.setFacultyName(request.facultyName().trim());
        c.setSemester(request.semester());
        c.setActive(request.active() == null || request.active());
        return toResponse(courseRepository.save(c));
    }

    @Transactional
    public CourseResponse updateCourse(Long id, CourseRequest request) {
        Course c = findOrThrow(id);
        String newCode = request.courseCode().trim().toUpperCase();
        if (!c.getCourseCode().equalsIgnoreCase(newCode) && courseRepository.existsByCourseCode(newCode)) {
            throw new DuplicateResourceException("Course code '" + newCode + "' already exists");
        }
        c.setCourseCode(newCode);
        c.setTitle(request.title().trim());
        c.setDescription(request.description());
        c.setDepartment(request.department().trim());
        c.setCredits(request.credits());
        c.setFacultyName(request.facultyName().trim());
        c.setSemester(request.semester());
        if (request.active() != null) {
            c.setActive(request.active());
        }
        return toResponse(courseRepository.save(c));
    }

    @Transactional
    public void deleteCourse(Long id) {
        courseRepository.delete(findOrThrow(id));
    }

    private Course findOrThrow(Long id) {
        return courseRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Course not found with id: " + id));
    }

    private CourseResponse toResponse(Course c) {
        return new CourseResponse(
                c.getId(), c.getCourseCode(), c.getTitle(), c.getDescription(),
                c.getDepartment(), c.getCredits(), c.getFacultyName(), c.getSemester(),
                c.isActive(), c.getCreatedAt(), c.getUpdatedAt()
        );
    }
}
