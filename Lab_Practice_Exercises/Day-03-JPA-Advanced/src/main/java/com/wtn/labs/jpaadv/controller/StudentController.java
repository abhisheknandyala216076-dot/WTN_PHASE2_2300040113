package com.wtn.labs.jpaadv.controller;

import com.wtn.labs.jpaadv.entity.Course;
import com.wtn.labs.jpaadv.entity.Department;
import com.wtn.labs.jpaadv.entity.Student;
import com.wtn.labs.jpaadv.repository.CourseRepository;
import com.wtn.labs.jpaadv.repository.DepartmentRepository;
import com.wtn.labs.jpaadv.repository.StudentRepository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/students")
public class StudentController {

    private final StudentRepository studentRepository;
    private final DepartmentRepository departmentRepository;
    private final CourseRepository courseRepository;

    public StudentController(StudentRepository studentRepository,
                             DepartmentRepository departmentRepository,
                             CourseRepository courseRepository) {
        this.studentRepository = studentRepository;
        this.departmentRepository = departmentRepository;
        this.courseRepository = courseRepository;
    }

    // Exercise 1: Pagination, sorting by name/marks, and department filter
    @GetMapping
    public Page<Student> browseStudents(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "5") int size,
            @RequestParam(defaultValue = "studentName") String sortBy,
            @RequestParam(defaultValue = "asc") String direction,
            @RequestParam(required = false) String department) {

        Sort sort = direction.equalsIgnoreCase("desc")
                ? Sort.by(sortBy).descending()
                : Sort.by(sortBy).ascending();
        Pageable pageable = PageRequest.of(page, size, sort);

        if (department != null && !department.isBlank()) {
            return studentRepository.findByDepartment_DepartmentNameIgnoreCase(department, pageable);
        }
        return studentRepository.findAll(pageable);
    }

    @GetMapping("/sort/by-name")
    public List<Student> sortByName(@RequestParam(defaultValue = "asc") String direction) {
        Sort sort = direction.equalsIgnoreCase("desc")
                ? Sort.by("studentName").descending()
                : Sort.by("studentName").ascending();
        return studentRepository.findAll(sort);
    }

    @GetMapping("/sort/by-marks")
    public List<Student> sortByMarks(@RequestParam(defaultValue = "desc") String direction) {
        Sort sort = direction.equalsIgnoreCase("asc")
                ? Sort.by("marks").ascending()
                : Sort.by("marks").descending();
        return studentRepository.findAll(sort);
    }

    @PostMapping
    public ResponseEntity<Student> createStudent(
            @RequestBody Student student,
            @RequestParam(required = false) Long departmentId) {
        if (departmentId != null) {
            Department dept = departmentRepository.findById(departmentId)
                    .orElseThrow(() -> new IllegalArgumentException("Department not found: " + departmentId));
            student.setDepartment(dept);
        }
        return ResponseEntity.status(HttpStatus.CREATED).body(studentRepository.save(student));
    }

    @PostMapping("/{studentId}/courses/{courseId}")
    public ResponseEntity<Student> enrollInCourse(@PathVariable Long studentId, @PathVariable Long courseId) {
        Student student = studentRepository.findById(studentId).orElse(null);
        Course course = courseRepository.findById(courseId).orElse(null);
        if (student == null || course == null) {
            return ResponseEntity.notFound().build();
        }
        student.getCourses().add(course);
        return ResponseEntity.ok(studentRepository.save(student));
    }

    // Exercise 3: Custom JPQL query endpoints
    @GetMapping("/jpql/marks-range")
    public List<Student> marksRange(@RequestParam Double min, @RequestParam Double max) {
        return studentRepository.findStudentsInMarksRange(min, max);
    }

    @GetMapping("/jpql/top-scorers")
    public List<Student> topScorers(@RequestParam(defaultValue = "3") int limit) {
        return studentRepository.findTopScorers(PageRequest.of(0, limit));
    }

    @GetMapping("/jpql/search")
    public List<Student> search(@RequestParam String q) {
        return studentRepository.searchByKeyword(q);
    }

    @GetMapping("/jpql/department-summary")
    public List<Map<String, Object>> departmentSummary() {
        return studentRepository.summarizeByDepartment().stream().map(row -> {
            Map<String, Object> item = new LinkedHashMap<>();
            item.put("department", row[0]);
            item.put("studentCount", row[1]);
            item.put("averageMarks", row[2]);
            return item;
        }).toList();
    }

    @GetMapping("/jpql/course/{code}")
    public List<Student> enrolledInCourse(@PathVariable String code) {
        return studentRepository.findEnrolledInCourse(code);
    }
}
