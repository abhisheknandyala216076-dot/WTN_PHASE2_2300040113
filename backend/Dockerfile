FROM maven:3.9.9-eclipse-temurin-21 AS builder
ARG SERVICE_NAME
WORKDIR /workspace

# Copy parent POM and all module POMs for efficient layer caching
COPY pom.xml .
COPY service-discovery/pom.xml service-discovery/pom.xml
COPY api-gateway/pom.xml api-gateway/pom.xml
COPY auth-service/pom.xml auth-service/pom.xml
COPY hotel-service/pom.xml hotel-service/pom.xml
COPY room-service/pom.xml room-service/pom.xml
COPY booking-service/pom.xml booking-service/pom.xml
COPY payment-service/pom.xml payment-service/pom.xml
COPY review-service/pom.xml review-service/pom.xml
COPY notification-service/pom.xml notification-service/pom.xml

RUN mvn -B -pl ${SERVICE_NAME} -am dependency:go-offline || true

COPY . .
RUN mvn -B -pl ${SERVICE_NAME} -am clean package -DskipTests

FROM eclipse-temurin:21-jre-alpine
ARG SERVICE_NAME
WORKDIR /app
COPY --from=builder /workspace/${SERVICE_NAME}/target/${SERVICE_NAME}-*.jar app.jar
ENTRYPOINT ["java", "-jar", "/app/app.jar"]
