package com.wtn.labs.jpaadv.repository;

import com.wtn.labs.jpaadv.entity.Student;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface StudentRepository extends JpaRepository<Student, Long> {

    Page<Student> findByDepartment_DepartmentNameIgnoreCase(String departmentName, Pageable pageable);

    // Custom JPQL Queries (Exercise 3)
    @Query("SELECT s FROM Student s WHERE s.marks BETWEEN :min AND :max ORDER BY s.marks DESC")
    List<Student> findStudentsInMarksRange(@Param("min") Double min, @Param("max") Double max);

    @Query("SELECT s FROM Student s ORDER BY s.marks DESC")
    List<Student> findTopScorers(Pageable pageable);

    @Query("SELECT s FROM Student s WHERE LOWER(s.studentName) LIKE LOWER(CONCAT('%', :keyword, '%')) OR LOWER(s.email) LIKE LOWER(CONCAT('%', :keyword, '%'))")
    List<Student> searchByKeyword(@Param("keyword") String keyword);

    @Query("SELECT s.department.departmentName, COUNT(s), AVG(s.marks) FROM Student s GROUP BY s.department.departmentName")
    List<Object[]> summarizeByDepartment();

    @Query("SELECT DISTINCT s FROM Student s JOIN s.courses c WHERE c.courseCode = :code")
    List<Student> findEnrolledInCourse(@Param("code") String courseCode);
}
