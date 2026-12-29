package com.wtn.labs.jpa.controller;

import com.wtn.labs.jpa.entity.Student;
import com.wtn.labs.jpa.service.StudentService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/students")
public class StudentController {

    private final StudentService service;

    public StudentController(StudentService service) {
        this.service = service;
    }

    @PostMapping
    public ResponseEntity<Student> create(@RequestBody Student student) {
        return ResponseEntity.status(HttpStatus.CREATED).body(service.saveStudent(student));
    }

    @GetMapping
    public List<Student> listAll() {
        return service.findAllStudents();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Student> getById(@PathVariable Long id) {
        return service.findStudentById(id)
                .map(ResponseEntity::ok)
                .orElseGet(() -> ResponseEntity.notFound().build());
    }

    @PutMapping("/{id}")
    public ResponseEntity<Student> update(@PathVariable Long id, @RequestBody Student student) {
        return service.updateStudent(id, student)
                .map(ResponseEntity::ok)
                .orElseGet(() -> ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        if (!service.deleteStudentById(id)) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/department/{department}")
    public List<Student> searchByDepartment(@PathVariable String department) {
        return service.findByDepartment(department);
    }

    @GetMapping("/name/{name}")
    public List<Student> searchByName(@PathVariable String name) {
        return service.findByStudentName(name);
    }

    @GetMapping("/marks-greater/{marks}")
    public List<Student> searchByMarksAbove(@PathVariable Double marks) {
        return service.findByMarksGreaterThan(marks);
    }
}
