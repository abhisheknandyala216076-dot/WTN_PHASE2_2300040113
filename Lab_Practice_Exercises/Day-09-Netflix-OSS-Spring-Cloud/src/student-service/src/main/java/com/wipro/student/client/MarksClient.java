package com.wipro.student.client;

import com.wipro.student.dto.MarksDto;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;

import java.util.List;

@FeignClient(name = "MARKS-SERVICE")
public interface MarksClient {

    @GetMapping("/marks/student/{studentId}")
    List<MarksDto> getMarksByStudentId(@PathVariable("studentId") Long studentId);
}
