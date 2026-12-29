package com.wtn.capstone.student.client;

import com.wtn.capstone.student.dto.CourseDto;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;

import java.util.List;

@FeignClient(name = "COURSE-SERVICE", configuration = FeignAuthInterceptor.class)
public interface CourseServiceClient {

    @GetMapping("/api/courses")
    List<CourseDto> getAllCourses();
}
