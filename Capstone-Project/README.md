# StayEase — Hotel Booking and Management System

> **Capstone Project #13** — Full-stack microservices hotel reservation platform built with **React JS (Vite + TypeScript + Tailwind CSS)**, **Spring Boot 3.3 Microservices**, **Spring Cloud Gateway & Eureka**, **Spring Security + JWT RBAC**, **MySQL 8**, **Apache Kafka (KRaft)**, **Swagger/OpenAPI**, and **JUnit 5 + Mockito**.

---

## Architecture Overview

```mermaid
flowchart LR
    UI["React JS Frontend\n(Vite + TypeScript + Tailwind)"] --> GW["API Gateway :8080\n(Spring Cloud Gateway + JWT Filter)"]
    GW --> EUREKA["Service Discovery :8761\n(Eureka Server)"]

    GW --> AUTH["AuthService :8081\n(auth_db)"]
    GW --> HOTEL["HotelService :8082\n(hotel_db)"]
    GW --> ROOM["RoomService :8083\n(room_db)"]
    GW --> BOOKING["BookingService :8084\n(booking_db)"]
    GW --> PAYMENT["PaymentService :8085\n(payment_db)"]
    GW --> REVIEW["ReviewService :8086\n(review_db)"]
    GW --> NOTIF["NotificationService :8087\n(notification_db)"]

    BOOKING -->|OpenFeign| HOTEL
    BOOKING -->|OpenFeign| ROOM
    PAYMENT -->|OpenFeign| BOOKING

    BOOKING -->|booking-events| KAFKA["Apache Kafka :9092\n(KRaft Mode)"]
    PAYMENT -->|payment-events| KAFKA
    REVIEW -->|review-events| KAFKA

    KAFKA --> NOTIF
    KAFKA --> HOTEL
    KAFKA --> BOOKING
```

---

## Microservices & Ports

| Service | Port | Database | Responsibility |
|---|---|---|---|
| `service-discovery` | `8761` | — | Eureka Service Registry & Discovery |
| `api-gateway` | `8080` | — | Routing, CORS, JWT Validation, Aggregated Swagger UI |
| `auth-service` | `8081` | `auth_db` | Registration, Login, BCrypt, JWT issuance, RBAC, User Mgmt |
| `hotel-service` | `8082` | `hotel_db` | Hotel CRUD, Search/Filter, Kafka `review-events` consumer |
| `room-service` | `8083` | `room_db` | Room Categories, Room Inventory, Availability status |
| `booking-service` | `8084` | `booking_db` | Date-overlap check, GST billing, Check-in/out, Kafka producer/consumer |
| `payment-service` | `8085` | `payment_db` | Payment processing, Invoice generation, Refunds, Kafka producer |
| `review-service` | `8086` | `review_db` | Customer reviews, Rating distribution, Kafka producer |
| `notification-service` | `8087` | `notification_db` | Kafka consumer (`booking-events`, `payment-events`, `review-events`), Inbox API |
| `frontend` | `5173` (dev) / `3000` (Docker) | — | Responsive React UI with role-based dashboards |

---

## Functional Modules Covered

1. **Customer Registration and Login** — BCrypt + stateless JWT with role claims (`CUSTOMER`, `HOTEL_MANAGER`, `ADMIN`)
2. **Hotel Registration and Management** — Create, edit, deactivate hotels with amenities, galleries, and policies
3. **Room Category Management** — Categories with rates, occupancy, bed types, area, and room inventory
4. **Room Availability Search** — Live search by city, dates, guests, stars, max price, and amenities with overlap protection
5. **Online Room Booking** — End-to-end reservation with server-side night count and Indian GST slab calculation (12% / 18%)
6. **Check-in and Check-out Management** — Hotel Manager Front Desk transitions booking status and syncs room availability via OpenFeign
7. **Payment and Billing** — UPI, Card, Net Banking, Wallet simulation with unique transaction ref & printable GST invoice
8. **Customer Reviews** — Star ratings, review distribution chart, Kafka event auto-updates hotel rating
9. **Booking History** — Full customer booking history, invoice viewer, cancellation + refund workflow

---

## Apache Kafka Event Topics

| Topic | Producer | Consumers | Event Types |
|---|---|---|---|
| `booking-events` | `booking-service` | `notification-service` | `BOOKING_CREATED`, `BOOKING_CONFIRMED`, `CHECKED_IN`, `CHECKED_OUT`, `BOOKING_CANCELLED` |
| `payment-events` | `payment-service` | `notification-service`, `booking-service` | `PAYMENT_COMPLETED`, `PAYMENT_REFUNDED` |
| `review-events` | `review-service` | `hotel-service`, `notification-service` | `REVIEW_CREATED`, `REVIEW_DELETED` |

---

## Seeded Demo Credentials

| Role | Email | Password |
|---|---|---|
| **Admin** | `admin@stayease.com` | `Admin@123` |
| **Hotel Manager** | `manager@stayease.com` | `Manager@123` |
| **Hotel Manager 2** | `priya.manager@stayease.com` | `Manager@123` |
| **Customer** | `customer@stayease.com` | `Customer@123` |
| **Customer 2** | `meera@stayease.com` | `Customer@123` |

*(The login page also includes one-click credential fill buttons for fast demos!)*

---

## Project Structure

```
hotel-booking-system/
├── backend/       # 9 Spring Boot microservices, pom.xml, Dockerfile, docker-compose.yml, infra/mysql, scripts, .env.example
├── frontend/      # React 18 (Vite + TypeScript + Tailwind CSS), Dockerfile, nginx.conf, .env.example
└── README.md
```

---

## How to Run

### Option 1: Full Stack with Docker Compose (Recommended)

```powershell
cd backend
docker compose --profile full --profile ui up --build -d
```

Open:
- **Frontend UI:** http://localhost:3000
- **API Gateway Swagger UI:** http://localhost:8080/swagger-ui.html
- **Eureka Dashboard:** http://localhost:8761
- **Kafdrop (Kafka UI):** http://localhost:9000

### Option 2: Infrastructure in Docker + Local Dev Servers

```powershell
# 1. Start MySQL 8 + Apache Kafka + Kafdrop
.\backend\start-infra.ps1

# 2. Run Spring Boot microservices (with Maven or IDE) in order:
#    service-discovery -> api-gateway -> auth, hotel, room, booking, payment, review, notification

# 3. Start React frontend
cd frontend
npm install
npm run dev
```

Frontend runs at **http://localhost:5173** and proxies `/api` requests to **http://localhost:8080**.

---

## Unit Testing (JUnit 5 + Mockito)

Unit tests are provided for `auth-service`, `hotel-service`, `room-service`, `booking-service`, `payment-service`, and `review-service`.

```powershell
cd backend
mvn test
```

---

## Evaluation Criteria Mapping (100 Marks)

| Component | Marks | Implementation |
|---|---|---|
| Problem understanding & requirements | 10 | All 9 modules + Case Study scenario (search → select 2 nights → book → pay → confirmation) |
| Frontend development (React JS) | 15 | Vite + React 18 + TypeScript + Tailwind CSS, responsive UI, validations, routing, Recharts dashboards |
| Spring Boot microservices architecture | 20 | 9 microservices + Eureka Discovery + Spring Cloud Gateway + OpenFeign inter-service calls |
| AuthService & JWT security | 10 | BCrypt, JJWT HS256, Gateway GlobalFilter, per-service `JwtAuthFilter`, `@PreAuthorize` RBAC |
| Database integration & REST APIs | 15 | MySQL 8 (Database-per-Service across 7 schemas), Spring Data JPA/Hibernate, CRUD + Swagger/OpenAPI |
| Kafka implementation | 10 | 3 topics (`booking-events`, `payment-events`, `review-events`), JSON payloads, choreography consumers |
| Testing & exception handling | 10 | `@RestControllerAdvice` + Bean Validation across services + JUnit 5 & Mockito unit tests |
| Project demonstration & viva | 10 | Seeded hotels/rooms/users/bookings, printable invoices, Kafdrop UI, aggregated Swagger docs |
