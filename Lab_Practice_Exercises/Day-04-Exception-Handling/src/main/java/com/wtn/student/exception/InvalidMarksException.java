package com.wtn.student.exception;

public class InvalidMarksException extends RuntimeException {

    public InvalidMarksException(Integer marks) {
        super("Invalid marks value: " + marks + ". Marks must be between 0 and 100.");
    }
}
