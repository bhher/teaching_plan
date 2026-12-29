import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const write = (rel, content) => {
  const full = path.join(root, rel);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  fs.writeFileSync(full, content.replace(/\n/g, '\r\n'), 'utf8');
};

const BOOT = '3.4.2';
const CLOUD = '2024.0.1';
const JWT_SECRET = 'healthcare-msa-jwt-secret-key-change-in-production-256bits!!';

// NOTIFICATION
{
  const dir='notification-service', pkg='com.healthcare.notification';
  write(`${dir}/pom.xml`, `<?xml version="1.0" encoding="UTF-8"?>
<project xmlns="http://maven.apache.org/POM/4.0.0" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
 xsi:schemaLocation="http://maven.apache.org/POM/4.0.0 https://maven.apache.org/xsd/maven-4.0.0.xsd">
  <modelVersion>4.0.0</modelVersion>
  <parent><groupId>org.springframework.boot</groupId><artifactId>spring-boot-starter-parent</artifactId><version>${BOOT}</version><relativePath/></parent>
  <groupId>com.healthcare</groupId><artifactId>notification-service</artifactId><version>0.0.1-SNAPSHOT</version><name>notification-service</name>
  <properties><java.version>17</java.version></properties>
  <dependencies>
    <dependency><groupId>org.springframework.boot</groupId><artifactId>spring-boot-starter-web</artifactId></dependency>
    <dependency><groupId>org.springframework.boot</groupId><artifactId>spring-boot-starter-data-jpa</artifactId></dependency>
    <dependency><groupId>org.springframework.boot</groupId><artifactId>spring-boot-starter-security</artifactId></dependency>
    <dependency><groupId>org.springframework.boot</groupId><artifactId>spring-boot-starter-validation</artifactId></dependency>
    <dependency><groupId>com.mysql</groupId><artifactId>mysql-connector-j</artifactId><scope>runtime</scope></dependency>
    <dependency><groupId>io.jsonwebtoken</groupId><artifactId>jjwt-api</artifactId><version>0.12.6</version></dependency>
    <dependency><groupId>io.jsonwebtoken</groupId><artifactId>jjwt-impl</artifactId><version>0.12.6</version><scope>runtime</scope></dependency>
    <dependency><groupId>io.jsonwebtoken</groupId><artifactId>jjwt-jackson</artifactId><version>0.12.6</version><scope>runtime</scope></dependency>
    <dependency><groupId>org.projectlombok</groupId><artifactId>lombok</artifactId><optional>true</optional></dependency>
  </dependencies>
  <build><plugins><plugin><groupId>org.springframework.boot</groupId><artifactId>spring-boot-maven-plugin</artifactId></plugin></plugins></build>
</project>`);
  write(`${dir}/src/main/resources/application.properties`, `server.port=8086
spring.application.name=notification-service
spring.datasource.url=jdbc:mysql://localhost:3306/healthcare_notification?createDatabaseIfNotExist=true&useSSL=false&allowPublicKeyRetrieval=true&serverTimezone=Asia/Seoul
spring.datasource.username=root
spring.datasource.password=root
spring.datasource.driver-class-name=com.mysql.cj.jdbc.Driver
spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=false
spring.jpa.open-in-view=false
app.jwt.secret=${JWT_SECRET}
app.jwt.expiration-ms=86400000
`);
  const base=`${dir}/src/main/java/com/healthcare/notification`;
  write(`${base}/NotificationServiceApplication.java`, `package com.healthcare.notification;
import org.springframework.boot.SpringApplication;import org.springframework.boot.autoconfigure.SpringBootApplication;
@SpringBootApplication public class NotificationServiceApplication {
  public static void main(String[] args){SpringApplication.run(NotificationServiceApplication.class,args);}
}`);
  write(`${base}/security/JwtTokenProvider.java`, `package com.healthcare.notification.security;
import io.jsonwebtoken.*;import io.jsonwebtoken.security.Keys;import org.springframework.beans.factory.annotation.Value;import org.springframework.stereotype.Component;
import javax.crypto.SecretKey;import java.nio.charset.StandardCharsets;
@Component public class JwtTokenProvider {
  private final SecretKey key;
  public JwtTokenProvider(@Value("\${app.jwt.secret}") String secret){this.key=Keys.hmacShaKeyFor(secret.getBytes(StandardCharsets.UTF_8));}
  public Claims parse(String token){return Jwts.parser().verifyWith(key).build().parseSignedClaims(token).getPayload();}
  public boolean validate(String token){try{parse(token);return true;}catch(Exception e){return false;}}
}`);
  write(`${base}/security/UserPrincipal.java`, `package com.healthcare.notification.security;\npublic record UserPrincipal(Long memberId,String email,String name,String role){}`);
  write(`${base}/security/JwtAuthFilter.java`, `package com.healthcare.notification.security;
import io.jsonwebtoken.Claims;import jakarta.servlet.*;import jakarta.servlet.http.*;import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpHeaders;import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.authority.SimpleGrantedAuthority;import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Component;import org.springframework.web.filter.OncePerRequestFilter;import java.io.IOException;import java.util.List;
@Component @RequiredArgsConstructor public class JwtAuthFilter extends OncePerRequestFilter {
  private final JwtTokenProvider jwt;
  @Override protected void doFilterInternal(HttpServletRequest req,HttpServletResponse res,FilterChain chain) throws ServletException,IOException{
    String h=req.getHeader(HttpHeaders.AUTHORIZATION);
    if(h!=null&&h.startsWith("Bearer ")){String t=h.substring(7); if(jwt.validate(t)){Claims c=jwt.parse(t);
      UserPrincipal p=new UserPrincipal(Long.valueOf(c.getSubject()),String.valueOf(c.get("email")),String.valueOf(c.get("name")),String.valueOf(c.get("role")));
      SecurityContextHolder.getContext().setAuthentication(new UsernamePasswordAuthenticationToken(p,null,List.of(new SimpleGrantedAuthority("ROLE_"+p.role()))));}}
    chain.doFilter(req,res);}
}`);
  write(`${base}/exception/ApiException.java`, `package com.healthcare.notification.exception;import org.springframework.http.HttpStatus;
public class ApiException extends RuntimeException{private final HttpStatus status;public ApiException(HttpStatus s,String m){super(m);status=s;}public HttpStatus getStatus(){return status;}}`);
  write(`${base}/exception/GlobalExceptionHandler.java`, `package com.healthcare.notification.exception;import org.springframework.http.ResponseEntity;import org.springframework.web.bind.annotation.*;import java.util.Map;
@RestControllerAdvice public class GlobalExceptionHandler{
  @ExceptionHandler(ApiException.class) public ResponseEntity<?> a(ApiException e){return ResponseEntity.status(e.getStatus()).body(Map.of("message",e.getMessage()));}
  @ExceptionHandler(Exception.class) public ResponseEntity<?> e(Exception e){return ResponseEntity.internalServerError().body(Map.of("message",e.getMessage()==null?"서버 오류":e.getMessage()));}
}`);
  write(`${base}/config/SecurityConfig.java`, `package com.healthcare.notification.config;
import com.healthcare.notification.security.JwtAuthFilter;import lombok.RequiredArgsConstructor;
import org.springframework.context.annotation.*;import org.springframework.http.HttpMethod;import org.springframework.security.config.Customizer;
import org.springframework.security.config.annotation.method.configuration.EnableMethodSecurity;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;import org.springframework.web.cors.*;
import java.util.List;
@Configuration @EnableMethodSecurity @RequiredArgsConstructor public class SecurityConfig {
  private final JwtAuthFilter jwtAuthFilter;
  @Bean SecurityFilterChain filterChain(HttpSecurity http) throws Exception{
    http.csrf(c->c.disable()).cors(Customizer.withDefaults()).sessionManagement(s->s.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
      .authorizeHttpRequests(a->a.requestMatchers("/api/notifications/internal","/api/notices/public","/actuator/health").permitAll()
        .requestMatchers(HttpMethod.OPTIONS,"/**").permitAll().anyRequest().authenticated())
      .addFilterBefore(jwtAuthFilter,UsernamePasswordAuthenticationFilter.class); return http.build();}
  @Bean CorsConfigurationSource corsConfigurationSource(){CorsConfiguration c=new CorsConfiguration();
    c.setAllowedOrigins(List.of("http://localhost:5173","http://127.0.0.1:5173"));c.setAllowedMethods(List.of("GET","POST","PUT","PATCH","DELETE","OPTIONS"));
    c.setAllowedHeaders(List.of("*"));c.setAllowCredentials(true);UrlBasedCorsConfigurationSource s=new UrlBasedCorsConfigurationSource();s.registerCorsConfiguration("/**",c);return s;}
}`);
  write(`${base}/entity/Notification.java`, `package com.healthcare.notification.entity;
import jakarta.persistence.*;import lombok.*;import java.time.LocalDateTime;
@Entity @Table(name="notifications") @Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class Notification {
  @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
  private Long memberId; private String title; @Column(length=1000) private String message; private String type;
  private boolean readFlag; private LocalDateTime createdAt;
  @PrePersist void c(){createdAt=LocalDateTime.now();}
}`);
  write(`${base}/entity/Notice.java`, `package com.healthcare.notification.entity;
import jakarta.persistence.*;import lombok.*;import java.time.LocalDateTime;
@Entity @Table(name="notices") @Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class Notice {
  @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
  private String title; @Column(length=4000) private String content; private boolean published;
  private LocalDateTime createdAt; private LocalDateTime updatedAt;
  @PrePersist void c(){createdAt=LocalDateTime.now();updatedAt=createdAt;} @PreUpdate void u(){updatedAt=LocalDateTime.now();}
}`);
  write(`${base}/repository/NotificationRepository.java`, `package com.healthcare.notification.repository;
import com.healthcare.notification.entity.Notification;import org.springframework.data.domain.*;import org.springframework.data.jpa.repository.JpaRepository;
public interface NotificationRepository extends JpaRepository<Notification,Long>{
  Page<Notification> findByMemberIdOrderByCreatedAtDesc(Long memberId, Pageable p);
}`);
  write(`${base}/repository/NoticeRepository.java`, `package com.healthcare.notification.repository;
import com.healthcare.notification.entity.Notice;import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
public interface NoticeRepository extends JpaRepository<Notice,Long>{
  List<Notice> findByPublishedTrueOrderByCreatedAtDesc();
}`);
  write(`${base}/dto/NotifyDtos.java`, `package com.healthcare.notification.dto;
import com.healthcare.notification.entity.*;
public class NotifyDtos {
  public record CreateNotification(Long memberId,String title,String message,String type){}
  public record NotificationResponse(Long id,Long memberId,String title,String message,String type,boolean readFlag,String createdAt){
    public static NotificationResponse from(Notification n){return new NotificationResponse(n.getId(),n.getMemberId(),n.getTitle(),n.getMessage(),n.getType(),n.isReadFlag(),n.getCreatedAt().toString());}
  }
  public record NoticeRequest(String title,String content,Boolean published){}
  public record NoticeResponse(Long id,String title,String content,boolean published,String createdAt){
    public static NoticeResponse from(Notice n){return new NoticeResponse(n.getId(),n.getTitle(),n.getContent(),n.isPublished(),n.getCreatedAt().toString());}
  }
}`);
  write(`${base}/service/NotifyService.java`, `package com.healthcare.notification.service;
import com.healthcare.notification.dto.NotifyDtos.*;import com.healthcare.notification.entity.*;
import com.healthcare.notification.exception.ApiException;import com.healthcare.notification.repository.*;
import com.healthcare.notification.security.UserPrincipal;import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.*;import org.springframework.http.HttpStatus;import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
@Service @RequiredArgsConstructor
public class NotifyService {
  private final NotificationRepository notiRepo; private final NoticeRepository noticeRepo;
  @Transactional public NotificationResponse createInternal(CreateNotification req){
    return NotificationResponse.from(notiRepo.save(Notification.builder().memberId(req.memberId()).title(req.title()).message(req.message()).type(req.type()).readFlag(false).build()));
  }
  @Transactional(readOnly=true) public Page<NotificationResponse> mine(UserPrincipal me, Pageable p){
    return notiRepo.findByMemberIdOrderByCreatedAtDesc(me.memberId(),p).map(NotificationResponse::from);
  }
  @Transactional public NotificationResponse markRead(Long id, UserPrincipal me){
    Notification n=notiRepo.findById(id).orElseThrow(()->new ApiException(HttpStatus.NOT_FOUND,"알림을 찾을 수 없습니다."));
    if(!n.getMemberId().equals(me.memberId()) && !"ADMIN".equals(me.role())) throw new ApiException(HttpStatus.FORBIDDEN,"권한이 없습니다.");
    n.setReadFlag(true); return NotificationResponse.from(n);
  }
  @Transactional public NoticeResponse createNotice(NoticeRequest req){
    return NoticeResponse.from(noticeRepo.save(Notice.builder().title(req.title()).content(req.content()).published(req.published()==null||req.published()).build()));
  }
  @Transactional public NoticeResponse updateNotice(Long id, NoticeRequest req){
    Notice n=noticeRepo.findById(id).orElseThrow(()->new ApiException(HttpStatus.NOT_FOUND,"공지를 찾을 수 없습니다."));
    if(req.title()!=null) n.setTitle(req.title()); if(req.content()!=null) n.setContent(req.content());
    if(req.published()!=null) n.setPublished(req.published()); return NoticeResponse.from(n);
  }
  @Transactional(readOnly=true) public java.util.List<NoticeResponse> publicNotices(){return noticeRepo.findByPublishedTrueOrderByCreatedAtDesc().stream().map(NoticeResponse::from).toList();}
  @Transactional(readOnly=true) public java.util.List<NoticeResponse> allNotices(){return noticeRepo.findAll().stream().map(NoticeResponse::from).toList();}
}`);
  write(`${base}/controller/NotifyController.java`, `package com.healthcare.notification.controller;
import com.healthcare.notification.dto.NotifyDtos.*;import com.healthcare.notification.security.UserPrincipal;
import com.healthcare.notification.service.NotifyService;import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.*;import org.springframework.data.web.PageableDefault;
import org.springframework.security.access.prepost.PreAuthorize;import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;
@RestController @RequiredArgsConstructor
public class NotifyController {
  private final NotifyService service;
  @PostMapping("/api/notifications/internal") public NotificationResponse internal(@RequestBody CreateNotification req){return service.createInternal(req);}
  @GetMapping("/api/notifications/me") public Page<NotificationResponse> mine(@AuthenticationPrincipal UserPrincipal me,@PageableDefault(size=20) Pageable p){return service.mine(me,p);}
  @PatchMapping("/api/notifications/{id}/read") public NotificationResponse read(@PathVariable Long id,@AuthenticationPrincipal UserPrincipal me){return service.markRead(id,me);}
  @GetMapping("/api/notices/public") public java.util.List<NoticeResponse> publicNotices(){return service.publicNotices();}
  @GetMapping("/api/notices") @PreAuthorize("hasRole('ADMIN')") public java.util.List<NoticeResponse> all(){return service.allNotices();}
  @PostMapping("/api/notices") @PreAuthorize("hasRole('ADMIN')") public NoticeResponse create(@RequestBody NoticeRequest req){return service.createNotice(req);}
  @PutMapping("/api/notices/{id}") @PreAuthorize("hasRole('ADMIN')") public NoticeResponse update(@PathVariable Long id,@RequestBody NoticeRequest req){return service.updateNotice(id,req);}
}`);
  write(`${base}/config/DataSeeder.java`, `package com.healthcare.notification.config;
import com.healthcare.notification.entity.Notice;import com.healthcare.notification.repository.NoticeRepository;
import lombok.RequiredArgsConstructor;import org.springframework.boot.CommandLineRunner;import org.springframework.stereotype.Component;
@Component @RequiredArgsConstructor
public class DataSeeder implements CommandLineRunner {
  private final NoticeRepository repo;
  @Override public void run(String... args){
    if(repo.count()>0) return;
    repo.save(Notice.builder().title("병원 시스템 오픈 안내").content("환자 중심 종합 의료 관리 시스템이 오픈되었습니다.").published(true).build());
  }
}`);
}

// API GATEWAY (Spring Cloud Gateway)
{
  const dir='api-gateway';
  write(`${dir}/pom.xml`, `<?xml version="1.0" encoding="UTF-8"?>
<project xmlns="http://maven.apache.org/POM/4.0.0" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
 xsi:schemaLocation="http://maven.apache.org/POM/4.0.0 https://maven.apache.org/xsd/maven-4.0.0.xsd">
  <modelVersion>4.0.0</modelVersion>
  <parent><groupId>org.springframework.boot</groupId><artifactId>spring-boot-starter-parent</artifactId><version>${BOOT}</version><relativePath/></parent>
  <groupId>com.healthcare</groupId><artifactId>api-gateway</artifactId><version>0.0.1-SNAPSHOT</version><name>api-gateway</name>
  <properties>
    <java.version>17</java.version>
    <spring-cloud.version>${CLOUD}</spring-cloud.version>
  </properties>
  <dependencies>
    <dependency><groupId>org.springframework.cloud</groupId><artifactId>spring-cloud-starter-gateway</artifactId></dependency>
    <dependency><groupId>io.jsonwebtoken</groupId><artifactId>jjwt-api</artifactId><version>0.12.6</version></dependency>
    <dependency><groupId>io.jsonwebtoken</groupId><artifactId>jjwt-impl</artifactId><version>0.12.6</version><scope>runtime</scope></dependency>
    <dependency><groupId>io.jsonwebtoken</groupId><artifactId>jjwt-jackson</artifactId><version>0.12.6</version><scope>runtime</scope></dependency>
  </dependencies>
  <dependencyManagement>
    <dependencies>
      <dependency>
        <groupId>org.springframework.cloud</groupId><artifactId>spring-cloud-dependencies</artifactId>
        <version>\${spring-cloud.version}</version><type>pom</type><scope>import</scope>
      </dependency>
    </dependencies>
  </dependencyManagement>
  <build><plugins><plugin><groupId>org.springframework.boot</groupId><artifactId>spring-boot-maven-plugin</artifactId></plugin></plugins></build>
</project>`);
  write(`${dir}/src/main/resources/application.yml`, `server:
  port: 8080

spring:
  application:
    name: api-gateway
  cloud:
    gateway:
      globalcors:
        corsConfigurations:
          '[/**]':
            allowedOrigins:
              - "http://localhost:5173"
              - "http://127.0.0.1:5173"
            allowedMethods: "*"
            allowedHeaders: "*"
            allowCredentials: true
      routes:
        - id: auth-service
          uri: http://localhost:8081
          predicates:
            - Path=/api/auth/**
        - id: patient-service
          uri: http://localhost:8082
          predicates:
            - Path=/api/patients/**
        - id: doctor-service
          uri: http://localhost:8083
          predicates:
            - Path=/api/doctors/**,/api/departments/**
        - id: appointment-service
          uri: http://localhost:8084
          predicates:
            - Path=/api/appointments/**
        - id: medical-record-service
          uri: http://localhost:8085
          predicates:
            - Path=/api/medical-records/**,/api/prescriptions/**,/api/test-results/**
        - id: notification-service
          uri: http://localhost:8086
          predicates:
            - Path=/api/notifications/**,/api/notices/**

app:
  jwt:
    secret: ${JWT_SECRET}
`);
  write(`${dir}/src/main/java/com/healthcare/gateway/ApiGatewayApplication.java`, `package com.healthcare.gateway;
import org.springframework.boot.SpringApplication;import org.springframework.boot.autoconfigure.SpringBootApplication;
@SpringBootApplication public class ApiGatewayApplication {
  public static void main(String[] args){SpringApplication.run(ApiGatewayApplication.class,args);}
}`);
  write(`${dir}/src/main/java/com/healthcare/gateway/config/JwtGatewayFilter.java`, `package com.healthcare.gateway.config;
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
  public JwtGatewayFilter(@Value("\${app.jwt.secret}") String secret){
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
}`);
}

console.log('notification + gateway scaffolded');
