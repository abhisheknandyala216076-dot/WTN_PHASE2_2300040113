# Screenshots Checklist — Day 10: Spring Cloud Gateway

Capture the following screenshots locally and save them inside this `screenshots/` folder:

- [ ] `01-eureka-with-gateway.png` — Eureka dashboard (`http://localhost:8761`) listing `API-GATEWAY`, `STUDENT-SERVICE`, `COURSE-SERVICE`, and `MARKS-SERVICE` all `UP`
- [ ] `02-gateway-students-route.png` — Postman `GET http://localhost:8080/api/students` returning `200 OK` with `X-Correlation-Id` response header
- [ ] `03-gateway-courses-route.png` — Postman `GET http://localhost:8080/api/courses` returning `200 OK`
- [ ] `04-gateway-marks-route.png` — Postman `GET http://localhost:8080/api/marks/student/1` returning `200 OK`
- [ ] `05-gateway-composite-details.png` — Postman `GET http://localhost:8080/api/students/1/details` routed via Gateway → Student Service → OpenFeign
- [ ] `06-gateway-global-filter-logs.png` — Console logs from `api-gateway` showing `[GATEWAY] Incoming request` and `Completed request` with duration in ms
- [ ] `07-actuator-gateway-routes.png` — Browser/Postman output of `GET http://localhost:8080/actuator/gateway/routes`
