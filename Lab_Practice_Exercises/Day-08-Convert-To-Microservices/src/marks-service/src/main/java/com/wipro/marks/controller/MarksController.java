package com.wipro.marks.controller;

import com.wipro.marks.entity.Marks;
import com.wipro.marks.service.MarksService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/marks")
public class MarksController {

    private final MarksService marksService;

    public MarksController(MarksService marksService) {
        this.marksService = marksService;
    }

    @PostMapping
    public ResponseEntity<Marks> record(@Valid @RequestBody Marks marks) {
        return ResponseEntity.status(HttpStatus.CREATED).body(marksService.recordMarks(marks));
    }

    @GetMapping
    public List<Marks> getAll() {
        return marksService.getAllMarks();
    }

    @GetMapping("/{id}")
    public Marks getById(@PathVariable Long id) {
        return marksService.getMarksById(id);
    }

    @GetMapping("/student/{studentId}")
    public List<Marks> getByStudent(@PathVariable Long studentId) {
        return marksService.getMarksByStudent(studentId);
    }

    @GetMapping("/course/{courseId}")
    public List<Marks> getByCourse(@PathVariable Long courseId) {
        return marksService.getMarksByCourse(courseId);
    }

    @PutMapping("/{id}")
    public Marks update(@PathVariable Long id, @Valid @RequestBody Marks marks) {
        return marksService.updateMarks(id, marks);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        marksService.deleteMarks(id);
        return ResponseEntity.noContent().build();
    }
}
