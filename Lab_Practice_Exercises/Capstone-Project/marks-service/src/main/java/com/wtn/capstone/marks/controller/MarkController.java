package com.wtn.capstone.marks.controller;

import com.wtn.capstone.marks.dto.MarkRequest;
import com.wtn.capstone.marks.dto.MarkResponse;
import com.wtn.capstone.marks.dto.MarksSummaryResponse;
import com.wtn.capstone.marks.service.MarkService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/marks")
@Tag(name = "Marks", description = "Marks CRUD API (ADMIN/FACULTY write; STUDENT read own marks)")
public class MarkController {

    private final MarkService markService;

    public MarkController(MarkService markService) {
        this.markService = markService;
    }

    @GetMapping
    @Operation(summary = "List marks (ADMIN/FACULTY see all; STUDENT sees own marks)")
    public ResponseEntity<List<MarkResponse>> getAllMarks(Authentication authentication) {
        return ResponseEntity.ok(markService.getAllMarks(authentication));
    }

    @GetMapping("/my")
    @Operation(summary = "List marks belonging to the logged-in student")
    public ResponseEntity<List<MarkResponse>> getMyMarks(Authentication authentication) {
        return ResponseEntity.ok(markService.getMyMarks(authentication));
    }

    @GetMapping("/summary")
    @Operation(summary = "Get GPA, average percentage, and pass/fail summary")
    public ResponseEntity<MarksSummaryResponse> getSummary(Authentication authentication) {
        return ResponseEntity.ok(markService.getSummary(authentication));
    }

    @GetMapping("/student/{studentId}")
    @Operation(summary = "List marks for a specific student (ADMIN/FACULTY or owning STUDENT)")
    public ResponseEntity<List<MarkResponse>> getMarksByStudent(
            @PathVariable Long studentId, Authentication authentication) {
        return ResponseEntity.ok(markService.getMarksByStudentId(studentId, authentication));
    }

    @GetMapping("/{id}")
    @Operation(summary = "Get a mark record by ID (ADMIN/FACULTY or owning STUDENT)")
    public ResponseEntity<MarkResponse> getMarkById(@PathVariable Long id, Authentication authentication) {
        return ResponseEntity.ok(markService.getMarkById(id, authentication));
    }

    @PostMapping
    @PreAuthorize("hasAnyRole('ADMIN', 'FACULTY')")
    @Operation(summary = "Create a marks record and generate notification (ADMIN / FACULTY only)")
    public ResponseEntity<MarkResponse> createMark(@Valid @RequestBody MarkRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(markService.createMark(request));
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'FACULTY')")
    @Operation(summary = "Update a marks record and notify student (ADMIN / FACULTY only)")
    public ResponseEntity<MarkResponse> updateMark(
            @PathVariable Long id, @Valid @RequestBody MarkRequest request) {
        return ResponseEntity.ok(markService.updateMark(id, request));
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'FACULTY')")
    @Operation(summary = "Delete a marks record (ADMIN / FACULTY only)")
    public ResponseEntity<Void> deleteMark(@PathVariable Long id) {
        markService.deleteMark(id);
        return ResponseEntity.noContent().build();
    }
}
