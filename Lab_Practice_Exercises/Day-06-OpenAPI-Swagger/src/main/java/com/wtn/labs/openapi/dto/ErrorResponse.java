package com.wtn.labs.openapi.dto;

import io.swagger.v3.oas.annotations.media.Schema;

import java.time.Instant;
import java.util.Map;

@Schema(name = "ErrorResponse", description = "Standardized error response format")
public class ErrorResponse {

    @Schema(description = "ISO-8601 timestamp when the error occurred", example = "2026-12-25T10:15:30Z")
    private Instant timestamp;

    @Schema(description = "HTTP status code", example = "404")
    private int status;

    @Schema(description = "Error summary message", example = "Student not found with ID: 999")
    private String message;

    @Schema(description = "Field-level validation errors, if any")
    private Map<String, String> fieldErrors;

    public ErrorResponse(Instant timestamp, int status, String message, Map<String, String> fieldErrors) {
        this.timestamp = timestamp;
        this.status = status;
        this.message = message;
        this.fieldErrors = fieldErrors;
    }

    public Instant getTimestamp() { return timestamp; }
    public int getStatus() { return status; }
    public String getMessage() { return message; }
    public Map<String, String> getFieldErrors() { return fieldErrors; }
}
