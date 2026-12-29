package com.wtn.capstone.gateway.filter;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.JwtException;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.security.Keys;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.cloud.gateway.filter.GatewayFilterChain;
import org.springframework.cloud.gateway.filter.GlobalFilter;
import org.springframework.core.Ordered;
import org.springframework.http.HttpHeaders;
import org.springframework.http.server.reactive.ServerHttpRequest;
import org.springframework.stereotype.Component;
import org.springframework.web.server.ServerWebExchange;
import reactor.core.publisher.Mono;

import javax.crypto.SecretKey;
import java.nio.charset.StandardCharsets;
import java.time.Instant;
import java.util.UUID;

@Component
public class JwtLoggingGlobalFilter implements GlobalFilter, Ordered {

    private static final Logger log = LoggerFactory.getLogger(JwtLoggingGlobalFilter.class);
    private final SecretKey signingKey;

    public JwtLoggingGlobalFilter(@Value("${app.jwt.secret}") String jwtSecret) {
        this.signingKey = Keys.hmacShaKeyFor(jwtSecret.getBytes(StandardCharsets.UTF_8));
    }

    @Override
    public Mono<Void> filter(ServerWebExchange exchange, GatewayFilterChain chain) {
        ServerHttpRequest request = exchange.getRequest();
        String path = request.getURI().getPath();
        String method = request.getMethod().name();
        String correlationId = request.getHeaders().getFirst("X-Correlation-Id");
        if (correlationId == null || correlationId.isBlank()) {
            correlationId = UUID.randomUUID().toString();
        }

        String authHeader = request.getHeaders().getFirst(HttpHeaders.AUTHORIZATION);
        String principalInfo = "anonymous";

        if (authHeader != null && authHeader.startsWith("Bearer ")) {
            String token = authHeader.substring(7);
            try {
                Claims claims = Jwts.parser()
                        .verifyWith(signingKey)
                        .build()
                        .parseSignedClaims(token)
                        .getPayload();
                String username = claims.getSubject();
                String role = claims.get("role", String.class);
                principalInfo = username + " [" + (role != null ? role : "UNKNOWN") + "]";
            } catch (JwtException | IllegalArgumentException ex) {
                principalInfo = "invalid-jwt";
                log.warn("[GW] Invalid JWT received for {} {} (corrId={}): {}", method, path, correlationId, ex.getMessage());
            }
        }

        long startMs = Instant.now().toEpochMilli();
        String finalCorrelationId = correlationId;
        String finalPrincipalInfo = principalInfo;

        ServerHttpRequest mutatedRequest = request.mutate()
                .header("X-Correlation-Id", finalCorrelationId)
                .build();

        log.info("[GW] --> {} {} | user={} | corrId={}", method, path, finalPrincipalInfo, finalCorrelationId);

        return chain.filter(exchange.mutate().request(mutatedRequest).build())
                .doFinally(signalType -> {
                    long elapsed = Instant.now().toEpochMilli() - startMs;
                    int status = exchange.getResponse().getStatusCode() != null
                            ? exchange.getResponse().getStatusCode().value()
                            : 0;
                    log.info("[GW] <-- {} {} | status={} | {}ms | user={} | corrId={}",
                            method, path, status, elapsed, finalPrincipalInfo, finalCorrelationId);
                });
    }

    @Override
    public int getOrder() {
        return -1;
    }
}
