# Exercise 2 — GenAI-Assisted Spring Boot Exception Debugging

## Sample Prompt Used

> "Explain the root cause and provide step-by-step debugging and fix instructions for this Spring Boot 3.3 + OpenFeign + Resilience4J + Eureka exception:"

## Observed Exception Stack Trace

```text
feign.FeignException$ServiceUnavailable: [503] during [GET] to [http://COURSE-SERVICE/courses/1]
[CourseClient#getCourseById(Long)]: [{"timestamp":"2026-12-25T10:15:30.123+00:00","status":503,
"error":"Service Unavailable","message":"Simulated Course Service failure"}]
	at feign.FeignException.serverErrorStatus(FeignException.java:256)
	at feign.FeignException.errorStatus(FeignException.java:203)
	at feign.FeignException.errorStatus(FeignException.java:186)
	at feign.codec.ErrorDecoder$Default.decode(ErrorDecoder.java:103)
	at feign.InvocationContext.decodeError(InvocationContext.java:126)
	at feign.InvocationContext.proceed(InvocationContext.java:72)
	at feign.ResponseHandler.handleResponse(ResponseHandler.java:63)
	at feign.SynchronousMethodHandler.executeAndDecode(SynchronousMethodHandler.java:114)
	at feign.SynchronousMethodHandler.invoke(SynchronousMethodHandler.java:70)
	at feign.ReflectiveFeign$FeignInvocationHandler.invoke(ReflectiveFeign.java:99)
	at jdk.proxy2/jdk.proxy2.$Proxy132.getCourseById(Unknown Source)
	at com.wipro.student.service.StudentService.getStudentDetails(StudentService.java:58)
	at com.wipro.student.controller.StudentController.getDetails(StudentController.java:42)
```

## Root Cause Explanation

1. **Immediate Error**: `STUDENT-SERVICE` made a synchronous OpenFeign call to `http://COURSE-SERVICE/courses/1`, which responded with **HTTP 503 Service Unavailable**.
2. **Why Resilience4J Didn't Intercept It (Common Bug)**:
   - Either **`spring-boot-starter-aop` is missing** from `pom.xml`, so Spring never creates the AOP proxy required for `@CircuitBreaker`.
   - Or **`@CircuitBreaker` was called via self-invocation** inside the same class (`this.fetchCourse(...)` inside `StudentService`), bypassing the Spring proxy entirely.
   - Or the **fallback method signature did not match** (must have the exact same parameters plus a trailing `Throwable` argument and identical return type).

## Step-by-Step Debugging & Resolution

### Step 1: Verify Downstream Service Health
```bash
curl -i http://localhost:8082/courses/1
curl http://localhost:8082/courses/simulate-failure
```
If `simulateFailure` is `true`, that is expected during testing. If `COURSE-SERVICE` is down, check Eureka at `http://localhost:8761`.

### Step 2: Confirm `spring-boot-starter-aop` Dependency Exists
In `student-service/pom.xml`:
```xml
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-aop</artifactId>
</dependency>
```

### Step 3: Isolate `@CircuitBreaker` in a Dedicated Spring Bean
Move the Feign call into `CourseIntegrationService` so `StudentService` invokes it **through the Spring proxy**, never via `this`:
```java
@Service
public class CourseIntegrationService {
    @CircuitBreaker(name = "courseServiceCB", fallbackMethod = "getCourseFallback")
    public CourseDto fetchCourse(Long courseId) { ... }

    public CourseDto getCourseFallback(Long courseId, Throwable ex) {
        return CourseDto.degraded(courseId, ex.getClass().getSimpleName());
    }
}
```

### Step 4: Verify Circuit Breaker State via Actuator
```bash
curl http://localhost:8081/actuator/circuitbreakers
curl http://localhost:8081/actuator/circuitbreakerevents
```
Confirm `courseServiceCB` transitions from `CLOSED` → `OPEN` after 5 failing calls, and `getStudentDetails()` returns HTTP `200 OK` with `course.fallback = true`.

### Step 5: Recover Downstream Service
```bash
curl -X POST "http://localhost:8082/courses/simulate-failure?enabled=false"
```
Wait 15s (`waitDurationInOpenState`), send 3 requests, and confirm state returns to `CLOSED`.

## Prevention Checklist
- Always include `spring-boot-starter-aop` with Resilience4J annotation style.
- Avoid `@CircuitBreaker` self-invocation within the same class.
- Use `ErrorHandlingDeserializer` on Kafka consumers so malformed events do not cause infinite retry loops.
- Log correlation IDs (`X-Correlation-Id`) at the API Gateway to trace errors across services rapidly.
