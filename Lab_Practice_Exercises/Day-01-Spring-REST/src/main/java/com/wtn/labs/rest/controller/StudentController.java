package com.wtn.labs.rest.controller;

import com.wtn.labs.rest.model.Student;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.atomic.AtomicLong;

@RestController
@RequestMapping("/students")
public class StudentController {

    private final Map<Long, Student> store = new ConcurrentHashMap<>();
    private final AtomicLong idSequence = new AtomicLong(100);

    public StudentController() {
        seedInitialRecords();
    }

    private void seedInitialRecords() {
        addSeed("Aarav Sharma", "CSE", "aarav.sharma@campus.edu", 88.5);
        addSeed("Priya Nair", "ECE", "priya.nair@campus.edu", 92.0);
        addSeed("Rohan Kulkarni", "IT", "rohan.kulkarni@campus.edu", 76.5);
        addSeed("Sneha Reddy", "CSE", "sneha.reddy@campus.edu", 84.0);
        addSeed("Vikram Joshi", "MECH", "vikram.joshi@campus.edu", 71.0);
    }

    private void addSeed(String name, String dept, String email, double marks) {
        long id = idSequence.incrementAndGet();
        store.put(id, new Student(id, name, dept, email, marks));
    }

    @GetMapping
    public ResponseEntity<List<Student>> listAll() {
        return ResponseEntity.ok(new ArrayList<>(store.values()));
    }

    @GetMapping("/{id}")
    public ResponseEntity<Student> fetchOne(@PathVariable Long id) {
        Student found = store.get(id);
        if (found == null) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).build();
        }
        return ResponseEntity.ok(found);
    }

    @PostMapping
    public ResponseEntity<Student> create(@RequestBody Student payload) {
        long assignedId = (payload.getStudentId() != null)
                ? payload.getStudentId()
                : idSequence.incrementAndGet();
        payload.setStudentId(assignedId);
        store.put(assignedId, payload);
        return ResponseEntity.status(HttpStatus.CREATED).body(payload);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Student> replace(@PathVariable Long id, @RequestBody Student payload) {
        if (!store.containsKey(id)) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).build();
        }
        payload.setStudentId(id);
        store.put(id, payload);
        return ResponseEntity.ok(payload);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> remove(@PathVariable Long id) {
        Student deleted = store.remove(id);
        if (deleted == null) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).build();
        }
        return ResponseEntity.noContent().build();
    }
}
