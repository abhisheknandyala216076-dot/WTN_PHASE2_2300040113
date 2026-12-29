# Day 10 — Exercise 5: API Gateway vs Direct Microservice Access

## Comparison Table

| Dimension | Direct Microservice Access (`8081`, `8082`, `8083`) | Through Spring Cloud Gateway (`8080`) |
|---|---|---|
| **Entry Point URLs** | Clients must know every host & port (`:8081`, `:8082`, `:8083`) | Single unified base URL (`http://localhost:8080/api/**`) |
| **Service Discovery** | Hard-coded URLs break when instances scale or relocate | Dynamic Eureka resolution via `lb://SERVICE-NAME` |
| **Load Balancing** | Requires client-side or external LB per service | Built-in Spring Cloud LoadBalancer across healthy instances |
| **CORS Configuration** | Must duplicate CORS headers in every microservice | Centralized once in `api-gateway` (`CorsConfig`) |
| **Cross-Cutting Logging** | Scattered across individual services | Uniform `LoggingGlobalFilter` injects `X-Correlation-Id` and logs latency |
| **Security & Auth** | Each service would have to re-implement JWT verification | Gateway validates tokens centrally before forwarding downstream |
| **Rate Limiting & Throttling** | Harder to enforce consistently | Easily enforced per route using Gateway filters (e.g., Redis RateLimiter) |
| **Attack Surface** | All microservice ports exposed publicly | Only port `8080` is public; services run on an internal network |
| **Latency** | Direct hop (0 extra hops) | One tiny non-blocking Netty hop (~1–3 ms overhead) |
| **Refactoring Flexibility** | Splitting/renaming services breaks clients | Route predicates rewrite/redirect transparently without client changes |
| **Single Point of Failure** | No central proxy | Gateway itself must be horizontally scaled/HA in production |

## Key Takeaway

For local unit debugging of a single service, direct access (`localhost:8081/students`) is convenient. For **frontend integration (React/Angular), mobile apps, and production deployments**, routing all traffic through **Spring Cloud Gateway (`localhost:8080`)** provides decoupling, centralized observability, uniform CORS/security, and elastic scaling.
