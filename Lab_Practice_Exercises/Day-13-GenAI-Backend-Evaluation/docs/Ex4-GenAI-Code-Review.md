# Exercise 4 — GenAI-Assisted Code Review (`StudentService`)

## Sample Prompt Used

> "Review the following Spring Boot `StudentService` class for code quality, SOLID principles, fault tolerance, transaction management, observability, and testability. Suggest concrete before/after improvements."

---

## BEFORE (Issues Found)

```java
@Service
public class StudentService {

    @Autowired // Issue 1: Field injection hinders unit testing & immutability
    private StudentRepository repo;

    @Autowired
    private CourseClient courseClient;

    public Student save(Student s) {
        // Issue 2: No duplicate email check; raw DB constraint error leaks to client
        // Issue 3: No Kafka event published for downstream initialization
        return repo.save(s);
    }

    public Map<String, Object> getDetails(Long id) {
        // Issue 4: Returns null / throws raw NoSuchElementException
        Student s = repo.findById(id).get();
        // Issue 5: Direct Feign call with no Circuit Breaker or fallback
        // Issue 6: Untyped Map instead of strongly-typed DTO/record
        CourseDto c = courseClient.getCourseById(s.getCourseId());
        Map<String, Object> map = new HashMap<>();
        map.put("student", s);
        map.put("course", c);
        return map;
    }
}
```

## Review Findings Summary

| # | Category | Issue in "Before" Code | Improvement Applied in "After" Code |
|---|---|---|---|
| 1 | Testability / DI | Field `@Autowired` injection | Constructor injection with `private final` fields (clean Mockito unit testing) |
| 2 | Error Handling | `Optional.get()` & unvalidated duplicates | Throws `ResourceNotFoundException` (`404`) and `IllegalArgumentException` (`400`) handled by `GlobalExceptionHandler` |
| 3 | Resilience | Raw Feign call propagates `503` outages | Delegates to `CourseIntegrationService` annotated with `@CircuitBreaker(name = "courseServiceCB", fallbackMethod = "getCourseFallback")` |
| 4 | Event-Driven Coupling | No downstream notification | Publishes `StudentRegisteredEvent` asynchronously via `StudentEventProducer` to Kafka topic `student-events` |
| 5 | Type Safety | Returns untyped `Map<String, Object>` | Returns immutable Java 21 `record StudentDetailsResponse` |
| 6 | Transaction Hygiene | Missing transactional boundaries | `@Transactional(readOnly = true)` for reads, `@Transactional` for writes |
| 7 | Observability | Zero structured logging | SLF4J `Logger` records creation, lookups, and fallback events |

---

## AFTER (Refactored — Matches `src/student-service/`)

```java
@Service
public class StudentService {

    private static final Logger log = LoggerFactory.getLogger(StudentService.class);

    private final StudentRepository studentRepository;
    private final CourseIntegrationService courseIntegrationService;
    private final MarksClient marksClient;
    private final StudentEventProducer eventProducer;

    public StudentService(StudentRepository studentRepository,
                          CourseIntegrationService courseIntegrationService,
                          MarksClient marksClient,
                          StudentEventProducer eventProducer) {
        this.studentRepository = studentRepository;
        this.courseIntegrationService = courseIntegrationService;
        this.marksClient = marksClient;
        this.eventProducer = eventProducer;
    }

    @Transactional
    public Student registerStudent(Student student) {
        studentRepository.findByEmail(student.getEmail()).ifPresent(existing -> {
            throw new IllegalArgumentException("Student email already exists: " + student.getEmail());
        });
        Student saved = studentRepository.save(student);
        log.info("Registered student id={} email={}", saved.getId(), saved.getEmail());
        eventProducer.publishStudentRegistered(new StudentRegisteredEvent(
                saved.getId(), saved.getName(), saved.getEmail(),
                saved.getDepartment(), saved.getCourseId(), Instant.now()));
        return saved;
    }

    @Transactional(readOnly = true)
    public StudentDetailsResponse getStudentDetails(Long id) {
        Student student = getStudentById(id);
        CourseDto course = courseIntegrationService.fetchCourse(student.getCourseId());
        List<MarksDto> marks = marksClient.getMarksByStudentId(student.getId());
        return new StudentDetailsResponse(student, course, marks);
    }
}
```
