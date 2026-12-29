package com.wtn.capstone.student.repository;

import com.wtn.capstone.student.entity.Student;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import java.util.List;
import java.util.Optional;

public interface StudentRepository extends JpaRepository<Student, Long> {
    Optional<Student> findByStudentCode(String studentCode);
    Optional<Student> findByEmail(String email);
    Optional<Student> findByUserId(Long userId);
    boolean existsByEmail(String email);
    boolean existsByStudentCode(String studentCode);

    @Query("SELECT s FROM Student s WHERE " +
           "LOWER(s.firstName) LIKE LOWER(CONCAT('%', :q, '%')) OR " +
           "LOWER(s.lastName) LIKE LOWER(CONCAT('%', :q, '%')) OR " +
           "LOWER(s.studentCode) LIKE LOWER(CONCAT('%', :q, '%')) OR " +
           "LOWER(s.email) LIKE LOWER(CONCAT('%', :q, '%')) OR " +
           "LOWER(s.department) LIKE LOWER(CONCAT('%', :q, '%'))")
    List<Student> search(@Param("q") String query);
}
