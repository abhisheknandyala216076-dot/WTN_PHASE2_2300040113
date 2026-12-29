# Screenshots Checklist — Day 11: Circuit Breaker (Resilience4J)

Capture the following screenshots locally and save them inside this `screenshots/` folder:

- [ ] `01-cb-state-closed.png` — `/actuator/circuitbreakers` and `/actuator/health` showing `courseServiceCB` in `CLOSED` state
- [ ] `02-normal-student-details.png` — Postman `GET http://localhost:8081/students/1/details` returning real course data (`fallback: false`)
- [ ] `03-simulate-failure-enabled.png` — Postman `POST http://localhost:8082/courses/simulate-failure?enabled=true` response
- [ ] `04-fallback-response.png` — Postman `GET http://localhost:8081/students/1/details` returning graceful degraded fallback DTO (`status: "DEGRADED"`, `fallback: true`)
- [ ] `05-cb-state-open.png` — `/actuator/circuitbreakers` showing `state: "OPEN"` after 5+ failing calls
- [ ] `06-cb-state-half-open.png` — `/actuator/circuitbreakers` showing `state: "HALF_OPEN"` after waiting 15 seconds
- [ ] `07-cb-recovered-closed.png` — `/actuator/circuitbreakers` returning to `state: "CLOSED"` after disabling failure simulation and sending 3 successful calls
- [ ] `08-circuitbreakerevents.png` — `/actuator/circuitbreakerevents` displaying recorded state transitions
