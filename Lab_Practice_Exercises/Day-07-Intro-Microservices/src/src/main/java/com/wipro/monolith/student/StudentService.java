package com.wipro.monolith.student;

import com.wipro.monolith.common.ResourceNotFoundException;
import com.wipro.monolith.course.Course;
import com.wipro.monolith.course.CourseService;
import com.wipro.monolith.department.Department;
import com.wipro.monolith.department.DepartmentService;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class StudentService {

    private final StudentRepository studentRepository;
    private final DepartmentService departmentService;
    private final CourseService courseService;

    public StudentService(StudentRepository studentRepository,
                          DepartmentService departmentService,
                          CourseService courseService) {
        this.studentRepository = studentRepository;
        this.departmentService = departmentService;
        this.courseService = courseService;
    }

    public Student createStudent(Student student) {
        studentRepository.findByEmail(student.getEmail()).ifPresent(existing -> {
            throw new IllegalArgumentException("Student email already exists: " + student.getEmail());
        });
        Department department = departmentService.getDepartmentById(student.getDepartment().getId());
        Course course = courseService.getCourseById(student.getCourse().getId());
        student.setDepartment(department);
        student.setCourse(course);
        return studentRepository.save(student);
    }

    public List<Student> getAllStudents() {
        return studentRepository.findAll();
    }

    public Student getStudentById(Long id) {
        return studentRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Student not found with id: " + id));
    }

    public Student updateStudent(Long id, Student updated) {
        Student existing = getStudentById(id);
        Department department = departmentService.getDepartmentById(updated.getDepartment().getId());
        Course course = courseService.getCourseById(updated.getCourse().getId());
        existing.setName(updated.getName());
        existing.setEmail(updated.getEmail());
        existing.setDepartment(department);
        existing.setCourse(course);
        return studentRepository.save(existing);
    }

    public void deleteStudent(Long id) {
        Student existing = getStudentById(id);
        studentRepository.delete(existing);
    }
}
