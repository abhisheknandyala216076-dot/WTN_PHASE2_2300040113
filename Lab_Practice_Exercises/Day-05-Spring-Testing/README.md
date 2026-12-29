# Day 05 — Spring Testing and Mocking

## Exercises Completed
- **Exercise 1 & 2**: JUnit 5 test suite in `StudentServiceTest` covering student creation, retrieval (single & list), student not found exception, deletion (found & missing), and update.
- **Exercise 3**: Mockito usage with `@Mock`, `@InjectMocks`, `when().thenReturn()`, and `verify()`.
- **Exercise 4**: `@WebMvcTest` + `MockMvc` integration tests in `StudentControllerTest` covering GET, GET by ID, 404, POST, 400 validation failure, PUT, and DELETE.

## Run Tests
```bash
mvn test
```
