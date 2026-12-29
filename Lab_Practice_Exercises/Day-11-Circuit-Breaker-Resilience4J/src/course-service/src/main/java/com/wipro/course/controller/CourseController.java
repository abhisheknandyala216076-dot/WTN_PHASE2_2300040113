package com.wipro.course.controller;

import com.wipro.course.entity.Course;
import com.wipro.course.repository.CourseRepository;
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
public class CourseController {

    private static final Logger log = LoggerFactory.getLogger(CourseController.class);

    private final CourseRepository courseRepository;
    private final AtomicBoolean simulateFailure = new AtomicBoolean(false);

    public CourseController(CourseRepository courseRepository) {
        this.courseRepository = courseRepository;
    }

    @PostMapping("/simulate-failure")
    public Map<String, Object> setFailureSimulation(@RequestParam(name = "enabled", defaultValue = "true") boolean enabled) {
        simulateFailure.set(enabled);
        log.warn("Course Service simulateFailure set to: {}", enabled);
        return Map.of(
                "service", "COURSE-SERVICE",
                "simulateFailure", simulateFailure.get(),
                "message", enabled
                        ? "Failure simulation ENABLED — GET /courses endpoints will return HTTP 503."
                        : "Failure simulation DISABLED — endpoints restored to normal operation."
        );
    }

    @PostMapping("/simulate-failure/toggle")
    public Map<String, Object> toggleFailureSimulation() {
        boolean newState = !simulateFailure.get();
        return setFailureSimulation(newState);
    }

    @GetMapping("/simulate-failure")
    public Map<String, Object> getFailureSimulationStatus() {
        return Map.of("service", "COURSE-SERVICE", "simulateFailure", simulateFailure.get());
    }

    @PostMapping
    public ResponseEntity<Course> create(@Valid @RequestBody Course course) {
        return ResponseEntity.status(HttpStatus.CREATED).body(courseRepository.save(course));
    }

    @GetMapping
    public List<Course> getAll() {
        checkSimulatedFailure();
        return courseRepository.findAll();
    }

    @GetMapping("/{id}")
    public Course getById(@PathVariable Long id) {
        checkSimulatedFailure();
        return courseRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Course not found with id: " + id));
    }

    private void checkSimulatedFailure() {
        if (simulateFailure.get()) {
            log.error("Simulating COURSE-SERVICE outage (returning HTTP 503 Service Unavailable)");
            throw new ResponseStatusException(HttpStatus.SERVICE_UNAVAILABLE, "Simulated Course Service failure");
        }
    }
}
