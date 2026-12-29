package com.wtn.capstone.marks.repository;

import com.wtn.capstone.marks.entity.Mark;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface MarkRepository extends JpaRepository<Mark, Long> {
    List<Mark> findByStudentId(Long studentId);
    List<Mark> findByStudentEmailIgnoreCase(String studentEmail);
    List<Mark> findByStudentCodeIgnoreCase(String studentCode);
    List<Mark> findByCourseId(Long courseId);
}
