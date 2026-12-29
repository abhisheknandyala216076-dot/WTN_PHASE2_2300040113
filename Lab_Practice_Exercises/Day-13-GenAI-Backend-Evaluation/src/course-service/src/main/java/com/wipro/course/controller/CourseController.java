package com.wipro.course.controller;

import com.wipro.course.entity.Course;
import com.wipro.course.service.CourseService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;
import java.util.Map;
import java.util.concurrent.atomic.AtomicBoolean;

@RestController
@RequestMapping("/courses")
@Tag(name = "Courses", description = "Course catalog CRUD and failure simulation APIs")
public class CourseController {

    private static final Logger log = LoggerFactory.getLogger(CourseController.class);

    private final CourseService courseService;
    private final AtomicBoolean simulateFailure = new AtomicBoolean(false);

    public CourseController(CourseService courseService) {
        this.courseService = courseService;
    }

    @PostMapping("/simulate-failure")
    @Operation(summary = "Enable or disable simulated 503 failure for Resilience4J testing")
    public Map<String, Object> setFailureSimulation(@RequestParam(name = "enabled", defaultValue = "true") boolean enabled) {
        simulateFailure.set(enabled);
        log.warn("COURSE-SERVICE simulateFailure set to {}", enabled);
        return Map.of("service", "COURSE-SERVICE", "simulateFailure", simulateFailure.get());
    }

    @GetMapping("/simulate-failure")
    public Map<String, Object> getFailureSimulation() {
        return Map.of("service", "COURSE-SERVICE", "simulateFailure", simulateFailure.get());
    }

    @PostMapping
    @Operation(summary = "Create a new course")
    public ResponseEntity<Course> create(@Valid @RequestBody Course course) {
        return ResponseEntity.status(HttpStatus.CREATED).body(courseService.createCourse(course));
    }

    @GetMapping
    @Operation(summary = "List all courses")
    public List<Course> getAll() {
        checkFailure();
        return courseService.getAllCourses();
    }

    @GetMapping("/{id}")
    @Operation(summary = "Get course by ID")
    public Course getById(@PathVariable Long id) {
        checkFailure();
        return courseService.getCourseById(id);
    }

    @GetMapping("/department/{department}")
    public List<Course> getByDepartment(@PathVariable String department) {
        checkFailure();
        return courseService.getCoursesByDepartment(department);
    }

    @PutMapping("/{id}")
    public Course update(@PathVariable Long id, @Valid @RequestBody Course course) {
        return courseService.updateCourse(id, course);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        courseService.deleteCourse(id);
        return ResponseEntity.noContent().build();
    }

    private void checkFailure() {
        if (simulateFailure.get()) {
            throw new ResponseStatusException(HttpStatus.SERVICE_UNAVAILABLE, "Simulated Course Service failure");
        }
    }
}
