package com.wipro.gateway.filter;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.cloud.gateway.filter.GatewayFilterChain;
import org.springframework.cloud.gateway.filter.GlobalFilter;
import org.springframework.core.Ordered;
import org.springframework.http.server.reactive.ServerHttpRequest;
import org.springframework.stereotype.Component;
import org.springframework.web.server.ServerWebExchange;
import reactor.core.publisher.Mono;

import java.util.UUID;

@Component
public class LoggingGlobalFilter implements GlobalFilter, Ordered {

    private static final Logger log = LoggerFactory.getLogger(LoggingGlobalFilter.class);
    private static final String CORRELATION_HEADER = "X-Correlation-Id";

    @Override
    public Mono<Void> filter(ServerWebExchange exchange, GatewayFilterChain chain) {
        long startTime = System.currentTimeMillis();
        String existingId = exchange.getRequest().getHeaders().getFirst(CORRELATION_HEADER);
        String correlationId = (existingId == null || existingId.isBlank())
                ? UUID.randomUUID().toString()
                : existingId;

        ServerHttpRequest request = exchange.getRequest().mutate()
                .header(CORRELATION_HEADER, correlationId)
                .build();
        exchange.getResponse().getHeaders().set(CORRELATION_HEADER, correlationId);

        log.info("[GATEWAY] {} {} | correlationId={}", request.getMethod(), request.getURI().getPath(), correlationId);

        return chain.filter(exchange.mutate().request(request).build())
                .then(Mono.fromRunnable(() -> log.info(
                        "[GATEWAY] Completed {} {} -> {} ({}ms) | correlationId={}",
                        request.getMethod(),
                        request.getURI().getPath(),
                        exchange.getResponse().getStatusCode(),
                        System.currentTimeMillis() - startTime,
                        correlationId)));
    }

    @Override
    public int getOrder() {
        return Ordered.HIGHEST_PRECEDENCE;
    }
}
