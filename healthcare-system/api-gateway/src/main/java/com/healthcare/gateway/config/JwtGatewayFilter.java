package com.healthcare.gateway.config;
import io.jsonwebtoken.Claims;import io.jsonwebtoken.Jwts;import io.jsonwebtoken.security.Keys;
import org.springframework.beans.factory.annotation.Value;import org.springframework.cloud.gateway.filter.GatewayFilterChain;
import org.springframework.cloud.gateway.filter.GlobalFilter;import org.springframework.core.Ordered;
import org.springframework.http.HttpHeaders;import org.springframework.http.HttpStatus;
import org.springframework.http.server.reactive.ServerHttpRequest;import org.springframework.stereotype.Component;
import org.springframework.web.server.ServerWebExchange;import reactor.core.publisher.Mono;
import javax.crypto.SecretKey;import java.nio.charset.StandardCharsets;import java.util.List;
@Component
public class JwtGatewayFilter implements GlobalFilter, Ordered {
  private final SecretKey key;
  private static final List<String> OPEN = List.of(
    "/api/auth/login","/api/auth/register","/api/doctors/public","/api/departments/public","/api/notices/public","/api/notifications/internal"
  );
  public JwtGatewayFilter(@Value("${app.jwt.secret}") String secret){
    this.key=Keys.hmacShaKeyFor(secret.getBytes(StandardCharsets.UTF_8));
  }
  @Override public Mono<Void> filter(ServerWebExchange exchange, GatewayFilterChain chain){
    String path=exchange.getRequest().getURI().getPath();
    if("OPTIONS".equalsIgnoreCase(exchange.getRequest().getMethod().name()) || OPEN.stream().anyMatch(path::startsWith)){
      return chain.filter(exchange);
    }
    String auth=exchange.getRequest().getHeaders().getFirst(HttpHeaders.AUTHORIZATION);
    if(auth==null || !auth.startsWith("Bearer ")){
      exchange.getResponse().setStatusCode(HttpStatus.UNAUTHORIZED); return exchange.getResponse().setComplete();
    }
    try{
      Claims claims=Jwts.parser().verifyWith(key).build().parseSignedClaims(auth.substring(7)).getPayload();
      ServerHttpRequest req=exchange.getRequest().mutate()
        .header("X-Member-Id", claims.getSubject())
        .header("X-Member-Role", String.valueOf(claims.get("role")))
        .header("X-Member-Email", String.valueOf(claims.get("email")))
        .build();
      return chain.filter(exchange.mutate().request(req).build());
    }catch(Exception e){
      exchange.getResponse().setStatusCode(HttpStatus.UNAUTHORIZED); return exchange.getResponse().setComplete();
    }
  }
  @Override public int getOrder(){return -100;}
}