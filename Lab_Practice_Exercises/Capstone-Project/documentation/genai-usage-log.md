# GenAI Usage Log (Exercise 6)

Documenting responsible, transparent use of Generative AI during Capstone Project development.

| # | Activity Area | Prompt Summary | AI Output Applied | Human Verification / Adjustment |
|---|---------------|----------------|-------------------|----------------------------------|
| 1 | **Code Explanation** | Explain stateless JWT authentication with `jjwt 0.12.6` and Spring Security 6 `OncePerRequestFilter`. | Verified `Jwts.parser().verifyWith(signingKey).build().parseSignedClaims(token)` replacing deprecated `parserBuilder()` API. | Confirmed consistent UTF-8 HMAC signing key length (>= 32 bytes) and env var `JWT_SECRET` across all 3 microservices and API Gateway. |
| 2 | **Debugging Suggestions** | Diagnose why OpenFeign calls from `student-service` to `course-service` and `marks-service` returned `401 Unauthorized`. | Suggested forwarding the incoming `Authorization: Bearer <token>` header via a custom Feign `RequestInterceptor`. | Implemented `FeignAuthInterceptor` checking `RequestContextHolder` first and falling back to `SecurityContextHolder` credentials. |
| 3 | **Test Generation** | Generate JUnit 5 + Mockito unit tests covering happy paths, conflict exceptions, RBAC denials, and circuit breaker fallbacks. | Drafted `AuthServiceTest`, `StudentServiceTest`, `CourseServiceTest`, and `MarksServiceTest`. | Added explicit assertions verifying Kafka producer invocations (`verify(..., times(1))`), GPA calculations, and `AccessDeniedException` for cross-student reads. |
| 4 | **API Documentation** | Draft OpenAPI SecurityScheme configuration and Markdown API table with Kafka event schema. | Produced `OpenApiConfig` beans (`bearerAuth`), `api-endpoints.md`, and Postman collection with test scripts. | Reviewed every route path, HTTP status code, and `@PreAuthorize` role rule against the actual controller annotations. |
| 5 | **Code Review** | Review React `AuthContext` and Axios interceptor for security and UX pitfalls. | Recommended storing session token in `sessionStorage` rather than `localStorage` and skipping 401 redirect on `/api/auth/login`. | Verified Axios interceptor handles validation error maps cleanly and `ProtectedRoute` enforces both authentication and role checks. |

## Key Engineering Takeaways
- AI accelerated boilerplate generation, while final security boundaries (BCrypt cost, RBAC `@PreAuthorize`, ownership checks in `marks-service` and `student-service`, and `JWT_SECRET` externalization) were explicitly audited.
- Kafka producer/consumer serialization was hardened by disabling type headers (`spring.json.add.type.headers: false`) and setting `spring.json.value.default.type` on the consumer to avoid class-package mismatch across microservices.
