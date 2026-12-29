package com.wtn.labs.jpa.service;

import com.wtn.labs.jpa.entity.Student;
import com.wtn.labs.jpa.repository.StudentRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class StudentService {

    private final StudentRepository repository;

    public StudentService(StudentRepository repository) {
        this.repository = repository;
    }

    public Student saveStudent(Student student) {
        return repository.save(student);
    }

    public List<Student> findAllStudents() {
        return repository.findAll();
    }

    public Optional<Student> findStudentById(Long id) {
        return repository.findById(id);
    }

    public Optional<Student> updateStudent(Long id, Student updated) {
        return repository.findById(id).map(existing -> {
            existing.setStudentName(updated.getStudentName());
            existing.setDepartment(updated.getDepartment());
            existing.setEmail(updated.getEmail());
            existing.setMarks(updated.getMarks());
            return repository.save(existing);
        });
    }

    public boolean deleteStudentById(Long id) {
        if (!repository.existsById(id)) {
            return false;
        }
        repository.deleteById(id);
        return true;
    }

    public List<Student> findByDepartment(String department) {
        return repository.findByDepartment(department);
    }

    public List<Student> findByStudentName(String name) {
        return repository.findByStudentName(name);
    }

    public List<Student> findByMarksGreaterThan(Double threshold) {
        return repository.findByMarksGreaterThan(threshold);
    }
}
