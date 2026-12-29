package com.wtn.labs.testing.controller;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.wtn.labs.testing.entity.Student;
import com.wtn.labs.testing.exception.GlobalExceptionHandler;
import com.wtn.labs.testing.exception.StudentNotFoundException;
import com.wtn.labs.testing.service.StudentService;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.context.annotation.Import;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

import java.util.List;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.doNothing;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@WebMvcTest(StudentController.class)
@Import(GlobalExceptionHandler.class)
class StudentControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @MockBean
    private StudentService studentService;

    @Test
    void getAllStudents_returnsOk() throws Exception {
        when(studentService.getAllStudents()).thenReturn(List.of(
                new Student(1L, "Aarav Sharma", "CSE", "aarav@campus.edu", 88.0)
        ));

        mockMvc.perform(get("/students"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].studentName").value("Aarav Sharma"));
    }

    @Test
    void getStudentById_found() throws Exception {
        when(studentService.getStudentById(1L))
                .thenReturn(new Student(1L, "Aarav Sharma", "CSE", "aarav@campus.edu", 88.0));

        mockMvc.perform(get("/students/1"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.department").value("CSE"));
    }

    @Test
    void getStudentById_notFound_returns404() throws Exception {
        when(studentService.getStudentById(99L)).thenThrow(new StudentNotFoundException(99L));

        mockMvc.perform(get("/students/99"))
                .andExpect(status().isNotFound())
                .andExpect(jsonPath("$.message").value("Student not found with ID: 99"));
    }

    @Test
    void createStudent_validPayload_returns201() throws Exception {
        Student payload = new Student(null, "Priya Nair", "ECE", "priya@campus.edu", 92.5);
        Student saved = new Student(2L, "Priya Nair", "ECE", "priya@campus.edu", 92.5);
        when(studentService.createStudent(any(Student.class))).thenReturn(saved);

        mockMvc.perform(post("/students")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(payload)))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.studentId").value(2));
    }

    @Test
    void createStudent_invalidPayload_returns400() throws Exception {
        Student invalid = new Student(null, "", "CSE", "not-an-email", 150.0);

        mockMvc.perform(post("/students")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(invalid)))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.errors.studentName").exists())
                .andExpect(jsonPath("$.errors.email").exists())
                .andExpect(jsonPath("$.errors.marks").exists());
    }

    @Test
    void updateStudent_returns200() throws Exception {
        Student payload = new Student(null, "Priya N.", "IT", "priya@campus.edu", 94.0);
        Student updated = new Student(2L, "Priya N.", "IT", "priya@campus.edu", 94.0);
        when(studentService.updateStudent(eq(2L), any(Student.class))).thenReturn(updated);

        mockMvc.perform(put("/students/2")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(payload)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.department").value("IT"));
    }

    @Test
    void deleteStudent_returns204() throws Exception {
        doNothing().when(studentService).deleteStudent(1L);

        mockMvc.perform(delete("/students/1"))
                .andExpect(status().isNoContent());
    }
}
