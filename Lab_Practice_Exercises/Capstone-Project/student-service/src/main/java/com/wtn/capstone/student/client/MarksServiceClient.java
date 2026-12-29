package com.wtn.capstone.student.client;

import com.wtn.capstone.student.dto.MarkDto;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;

import java.util.List;

@FeignClient(name = "MARKS-SERVICE", configuration = FeignAuthInterceptor.class)
public interface MarksServiceClient {

    @GetMapping("/api/marks/student/{studentId}")
    List<MarkDto> getMarksByStudentId(@PathVariable("studentId") Long studentId);
}
