# Screenshots Checklist — Day 09: Netflix OSS and Spring Cloud

Capture the following screenshots locally and save them inside this `screenshots/` folder:

- [ ] `01-eureka-server-startup.png` — Console showing Eureka Server running on port `8761`
- [ ] `02-eureka-dashboard-all-services.png` — Browser at `http://localhost:8761` showing `COURSE-SERVICE`, `MARKS-SERVICE`, and `STUDENT-SERVICE` all `UP`
- [ ] `03-feign-composite-response.png` — Postman `GET http://localhost:8081/students/1/details` returning aggregated student, course, and marks JSON
- [ ] `04-loadbalancer-multiple-instances.png` — *(Optional bonus)* Starting a second `course-service` instance on port `8084` (`-Dserver.port=8084`) showing `COURSE-SERVICE` with `UP (2)` in Eureka
- [ ] `05-eureka-service-logs.png` — Startup logs confirming registration with Eureka (`DiscoveryClient_STUDENT-SERVICE - registration status: 204`)
