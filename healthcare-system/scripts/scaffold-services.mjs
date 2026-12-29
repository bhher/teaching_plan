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
const JWT_SECRET = 'healthcare-msa-jwt-secret-key-change-in-production-256bits!!';

function pom({ artifactId, name, port, depsExtra = '' }) {
  return `<?xml version="1.0" encoding="UTF-8"?>
<project xmlns="http://maven.apache.org/POM/4.0.0"
         xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
         xsi:schemaLocation="http://maven.apache.org/POM/4.0.0 https://maven.apache.org/xsd/maven-4.0.0.xsd">
  <modelVersion>4.0.0</modelVersion>
  <parent>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-parent</artifactId>
    <version>${BOOT}</version>
    <relativePath/>
  </parent>
  <groupId>com.healthcare</groupId>
  <artifactId>${artifactId}</artifactId>
  <version>0.0.1-SNAPSHOT</version>
  <name>${name}</name>
  <properties>
    <java.version>17</java.version>
  </properties>
  <dependencies>
    <dependency>
      <groupId>org.springframework.boot</groupId>
      <artifactId>spring-boot-starter-web</artifactId>
    </dependency>
    <dependency>
      <groupId>org.springframework.boot</groupId>
      <artifactId>spring-boot-starter-data-jpa</artifactId>
    </dependency>
    <dependency>
      <groupId>org.springframework.boot</groupId>
      <artifactId>spring-boot-starter-security</artifactId>
    </dependency>
    <dependency>
      <groupId>org.springframework.boot</groupId>
      <artifactId>spring-boot-starter-validation</artifactId>
    </dependency>
    <dependency>
      <groupId>com.mysql</groupId>
      <artifactId>mysql-connector-j</artifactId>
      <scope>runtime</scope>
    </dependency>
    <dependency>
      <groupId>io.jsonwebtoken</groupId>
      <artifactId>jjwt-api</artifactId>
      <version>0.12.6</version>
    </dependency>
    <dependency>
      <groupId>io.jsonwebtoken</groupId>
      <artifactId>jjwt-impl</artifactId>
      <version>0.12.6</version>
      <scope>runtime</scope>
    </dependency>
    <dependency>
      <groupId>io.jsonwebtoken</groupId>
      <artifactId>jjwt-jackson</artifactId>
      <version>0.12.6</version>
      <scope>runtime</scope>
    </dependency>
    <dependency>
      <groupId>org.projectlombok</groupId>
      <artifactId>lombok</artifactId>
      <optional>true</optional>
    </dependency>
    <dependency>
      <groupId>org.springframework.boot</groupId>
      <artifactId>spring-boot-starter-test</artifactId>
      <scope>test</scope>
    </dependency>
${depsExtra}
  </dependencies>
  <build>
    <plugins>
      <plugin>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-maven-plugin</artifactId>
      </plugin>
    </plugins>
  </build>
</project>
`;
}

function appProps({ port, db }) {
  return `server.port=${port}
spring.application.name=${db.replace('healthcare_', '')}-service

spring.datasource.url=jdbc:mysql://localhost:3306/${db}?createDatabaseIfNotExist=true&useSSL=false&allowPublicKeyRetrieval=true&serverTimezone=Asia/Seoul
spring.datasource.username=root
spring.datasource.password=root
spring.datasource.driver-class-name=com.mysql.cj.jdbc.Driver

spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=false
spring.jpa.properties.hibernate.format_sql=true
spring.jpa.open-in-view=false

app.jwt.secret=${JWT_SECRET}
app.jwt.expiration-ms=86400000

logging.level.org.springframework.security=INFO
`;
}

const securityCommon = (pkg, publicPaths) => `package ${pkg}.config;

import ${pkg}.security.JwtAuthFilter;
import lombok.RequiredArgsConstructor;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.security.config.Customizer;
import org.springframework.security.config.annotation.method.configuration.EnableMethodSecurity;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;

import java.util.List;

@Configuration
@EnableMethodSecurity
@RequiredArgsConstructor
public class SecurityConfig {

    private final JwtAuthFilter jwtAuthFilter;

    @Bean
    PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }

    @Bean
    SecurityFilterChain filterChain(HttpSecurity http) throws Exception {
        http.csrf(csrf -> csrf.disable())
            .cors(Customizer.withDefaults())
            .sessionManagement(sm -> sm.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
            .authorizeHttpRequests(auth -> auth
                .requestMatchers(${publicPaths}).permitAll()
                .requestMatchers(HttpMethod.OPTIONS, "/**").permitAll()
                .anyRequest().authenticated()
            )
            .addFilterBefore(jwtAuthFilter, UsernamePasswordAuthenticationFilter.class);
        return http.build();
    }

    @Bean
    CorsConfigurationSource corsConfigurationSource() {
        CorsConfiguration config = new CorsConfiguration();
        config.setAllowedOrigins(List.of("http://localhost:5173", "http://127.0.0.1:5173"));
        config.setAllowedMethods(List.of("GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"));
        config.setAllowedHeaders(List.of("*"));
        config.setAllowCredentials(true);
        UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
        source.registerCorsConfiguration("/**", config);
        return source;
    }
}
`;

const jwtUtil = (pkg) => `package ${pkg}.security;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.security.Keys;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;

import javax.crypto.SecretKey;
import java.nio.charset.StandardCharsets;
import java.util.Date;
import java.util.Map;

@Component
public class JwtTokenProvider {

    private final SecretKey key;
    private final long expirationMs;

    public JwtTokenProvider(
            @Value("\${app.jwt.secret}") String secret,
            @Value("\${app.jwt.expiration-ms}") long expirationMs) {
        this.key = Keys.hmacShaKeyFor(secret.getBytes(StandardCharsets.UTF_8));
        this.expirationMs = expirationMs;
    }

    public String createToken(Long memberId, String email, String role, String name) {
        Date now = new Date();
        return Jwts.builder()
                .subject(String.valueOf(memberId))
                .claims(Map.of("email", email, "role", role, "name", name))
                .issuedAt(now)
                .expiration(new Date(now.getTime() + expirationMs))
                .signWith(key)
                .compact();
    }

    public Claims parse(String token) {
        return Jwts.parser().verifyWith(key).build().parseSignedClaims(token).getPayload();
    }

    public boolean validate(String token) {
        try {
            parse(token);
            return true;
        } catch (Exception e) {
            return false;
        }
    }
}
`;

const jwtFilter = (pkg) => `package ${pkg}.security;

import io.jsonwebtoken.Claims;
import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpHeaders;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;
import java.util.List;

@Component
@RequiredArgsConstructor
public class JwtAuthFilter extends OncePerRequestFilter {

    private final JwtTokenProvider jwtTokenProvider;

    @Override
    protected void doFilterInternal(HttpServletRequest request, HttpServletResponse response, FilterChain filterChain)
            throws ServletException, IOException {
        String header = request.getHeader(HttpHeaders.AUTHORIZATION);
        if (header != null && header.startsWith("Bearer ")) {
            String token = header.substring(7);
            if (jwtTokenProvider.validate(token)) {
                Claims claims = jwtTokenProvider.parse(token);
                Long memberId = Long.valueOf(claims.getSubject());
                String role = String.valueOf(claims.get("role"));
                UserPrincipal principal = new UserPrincipal(
                        memberId,
                        String.valueOf(claims.get("email")),
                        String.valueOf(claims.get("name")),
                        role
                );
                var auth = new UsernamePasswordAuthenticationToken(
                        principal, null, List.of(new SimpleGrantedAuthority("ROLE_" + role)));
                SecurityContextHolder.getContext().setAuthentication(auth);
            }
        }
        filterChain.doFilter(request, response);
    }
}
`;

const userPrincipal = (pkg) => `package ${pkg}.security;

public record UserPrincipal(Long memberId, String email, String name, String role) {}
`;

const apiException = (pkg) => `package ${pkg}.exception;

import org.springframework.http.HttpStatus;

public class ApiException extends RuntimeException {
    private final HttpStatus status;

    public ApiException(HttpStatus status, String message) {
        super(message);
        this.status = status;
    }

    public HttpStatus getStatus() {
        return status;
    }
}
`;

const globalAdvice = (pkg) => `package ${pkg}.exception;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

import java.util.Map;

@RestControllerAdvice
public class GlobalExceptionHandler {

    @ExceptionHandler(ApiException.class)
    public ResponseEntity<?> handleApi(ApiException e) {
        return ResponseEntity.status(e.getStatus()).body(Map.of("message", e.getMessage()));
    }

    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ResponseEntity<?> handleValid(MethodArgumentNotValidException e) {
        String msg = e.getBindingResult().getFieldErrors().stream()
                .findFirst()
                .map(err -> err.getField() + ": " + err.getDefaultMessage())
                .orElse("유효성 검사 실패");
        return ResponseEntity.badRequest().body(Map.of("message", msg));
    }

    @ExceptionHandler(Exception.class)
    public ResponseEntity<?> handleEtc(Exception e) {
        return ResponseEntity.internalServerError().body(Map.of("message", e.getMessage() == null ? "서버 오류" : e.getMessage()));
    }
}
`;

function baseJava(serviceDir, pkg) {
  const base = `${serviceDir}/src/main/java/${pkg.replace(/\\./g, '/')}`;
  write(`${base}/security/JwtTokenProvider.java`, jwtUtil(pkg));
  write(`${base}/security/JwtAuthFilter.java`, jwtFilter(pkg));
  write(`${base}/security/UserPrincipal.java`, userPrincipal(pkg));
  write(`${base}/exception/ApiException.java`, apiException(pkg));
  write(`${base}/exception/GlobalExceptionHandler.java`, globalAdvice(pkg));
}

// -------------------- AUTH --------------------
{
  const dir = 'auth-service';
  const pkg = 'com.healthcare.auth';
  write(`${dir}/pom.xml`, pom({ artifactId: 'auth-service', name: 'auth-service', port: 8081 }));
  write(`${dir}/src/main/resources/application.properties`, appProps({ port: 8081, db: 'healthcare_auth' }));
  baseJava(dir, pkg);
  write(`${dir}/src/main/java/${pkg.replace(/\\./g, '/')}/config/SecurityConfig.java`,
    securityCommon(pkg, '"/api/auth/register", "/api/auth/login", "/actuator/health"'));

  write(`${dir}/src/main/java/com/healthcare/auth/AuthServiceApplication.java`, `package com.healthcare.auth;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class AuthServiceApplication {
    public static void main(String[] args) {
        SpringApplication.run(AuthServiceApplication.class, args);
    }
}
`);

  write(`${dir}/src/main/java/com/healthcare/auth/entity/Member.java`, `package com.healthcare.auth.entity;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "members")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class Member {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true, length = 120)
    private String email;

    @Column(nullable = false)
    private String password;

    @Column(nullable = false, length = 50)
    private String name;

    @Column(length = 30)
    private String phone;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 20)
    private Role role;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 20)
    private MemberStatus status;

    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;

    @PrePersist
    void onCreate() {
        createdAt = LocalDateTime.now();
        updatedAt = createdAt;
        if (status == null) status = MemberStatus.ACTIVE;
    }

    @PreUpdate
    void onUpdate() { updatedAt = LocalDateTime.now(); }

    public enum Role { PATIENT, DOCTOR, ADMIN }
    public enum MemberStatus { ACTIVE, INACTIVE, BLOCKED }
}
`);

  write(`${dir}/src/main/java/com/healthcare/auth/repository/MemberRepository.java`, `package com.healthcare.auth.repository;

import com.healthcare.auth.entity.Member;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface MemberRepository extends JpaRepository<Member, Long> {
    Optional<Member> findByEmail(String email);
    boolean existsByEmail(String email);
    Page<Member> findByNameContainingIgnoreCaseOrEmailContainingIgnoreCase(String name, String email, Pageable pageable);
}
`);

  write(`${dir}/src/main/java/com/healthcare/auth/dto/AuthDtos.java`, `package com.healthcare.auth.dto;

import com.healthcare.auth.entity.Member;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public class AuthDtos {
    public record RegisterRequest(
            @Email @NotBlank String email,
            @NotBlank @Size(min = 8, max = 64) String password,
            @NotBlank String name,
            String phone,
            @NotBlank String role
    ) {}

    public record LoginRequest(@Email @NotBlank String email, @NotBlank String password) {}

    public record TokenResponse(String accessToken, String tokenType, Long memberId, String email, String name, String role) {}

    public record MemberResponse(Long id, String email, String name, String phone, String role, String status) {
        public static MemberResponse from(Member m) {
            return new MemberResponse(m.getId(), m.getEmail(), m.getName(), m.getPhone(),
                    m.getRole().name(), m.getStatus().name());
        }
    }
}
`);

  write(`${dir}/src/main/java/com/healthcare/auth/service/AuthService.java`, `package com.healthcare.auth.service;

import com.healthcare.auth.dto.AuthDtos.*;
import com.healthcare.auth.entity.Member;
import com.healthcare.auth.exception.ApiException;
import com.healthcare.auth.repository.MemberRepository;
import com.healthcare.auth.security.JwtTokenProvider;
import com.healthcare.auth.security.UserPrincipal;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class AuthService {

    private final MemberRepository memberRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtTokenProvider jwtTokenProvider;

    @Transactional
    public MemberResponse register(RegisterRequest req) {
        if (memberRepository.existsByEmail(req.email())) {
            throw new ApiException(HttpStatus.CONFLICT, "이미 사용 중인 이메일입니다.");
        }
        Member.Role role;
        try {
            role = Member.Role.valueOf(req.role().toUpperCase());
        } catch (Exception e) {
            throw new ApiException(HttpStatus.BAD_REQUEST, "role은 PATIENT, DOCTOR, ADMIN 중 하나여야 합니다.");
        }
        if (role == Member.Role.ADMIN) {
            throw new ApiException(HttpStatus.FORBIDDEN, "관리자 계정은 공개 가입할 수 없습니다.");
        }
        Member member = Member.builder()
                .email(req.email())
                .password(passwordEncoder.encode(req.password()))
                .name(req.name())
                .phone(req.phone())
                .role(role)
                .status(Member.MemberStatus.ACTIVE)
                .build();
        return MemberResponse.from(memberRepository.save(member));
    }

    @Transactional(readOnly = true)
    public TokenResponse login(LoginRequest req) {
        Member member = memberRepository.findByEmail(req.email())
                .orElseThrow(() -> new ApiException(HttpStatus.UNAUTHORIZED, "이메일 또는 비밀번호가 올바르지 않습니다."));
        if (member.getStatus() != Member.MemberStatus.ACTIVE) {
            throw new ApiException(HttpStatus.FORBIDDEN, "비활성 계정입니다.");
        }
        if (!passwordEncoder.matches(req.password(), member.getPassword())) {
            throw new ApiException(HttpStatus.UNAUTHORIZED, "이메일 또는 비밀번호가 올바르지 않습니다.");
        }
        String token = jwtTokenProvider.createToken(member.getId(), member.getEmail(), member.getRole().name(), member.getName());
        return new TokenResponse(token, "Bearer", member.getId(), member.getEmail(), member.getName(), member.getRole().name());
    }

    @Transactional(readOnly = true)
    public MemberResponse me(UserPrincipal principal) {
        Member member = memberRepository.findById(principal.memberId())
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "회원을 찾을 수 없습니다."));
        return MemberResponse.from(member);
    }

    @Transactional(readOnly = true)
    public Page<MemberResponse> list(String q, Pageable pageable) {
        if (q == null || q.isBlank()) {
            return memberRepository.findAll(pageable).map(MemberResponse::from);
        }
        return memberRepository.findByNameContainingIgnoreCaseOrEmailContainingIgnoreCase(q, q, pageable)
                .map(MemberResponse::from);
    }

    @Transactional
    public MemberResponse updateStatus(Long id, String status) {
        Member member = memberRepository.findById(id)
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "회원을 찾을 수 없습니다."));
        member.setStatus(Member.MemberStatus.valueOf(status.toUpperCase()));
        return MemberResponse.from(member);
    }
}
`);

  write(`${dir}/src/main/java/com/healthcare/auth/controller/AuthController.java`, `package com.healthcare.auth.controller;

import com.healthcare.auth.dto.AuthDtos.*;
import com.healthcare.auth.security.UserPrincipal;
import com.healthcare.auth.service.AuthService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.web.PageableDefault;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class AuthController {

    private final AuthService authService;

    @PostMapping("/register")
    public MemberResponse register(@Valid @RequestBody RegisterRequest request) {
        return authService.register(request);
    }

    @PostMapping("/login")
    public TokenResponse login(@Valid @RequestBody LoginRequest request) {
        return authService.login(request);
    }

    @GetMapping("/me")
    public MemberResponse me(@AuthenticationPrincipal UserPrincipal principal) {
        return authService.me(principal);
    }

    @GetMapping("/members")
    @PreAuthorize("hasRole('ADMIN')")
    public Page<MemberResponse> members(@RequestParam(required = false) String q,
                                        @PageableDefault(size = 10) Pageable pageable) {
        return authService.list(q, pageable);
    }

    @PatchMapping("/members/{id}/status")
    @PreAuthorize("hasRole('ADMIN')")
    public MemberResponse status(@PathVariable Long id, @RequestBody Map<String, String> body) {
        return authService.updateStatus(id, body.get("status"));
    }
}
`);

  write(`${dir}/src/main/java/com/healthcare/auth/config/DataSeeder.java`, `package com.healthcare.auth.config;

import com.healthcare.auth.entity.Member;
import com.healthcare.auth.repository.MemberRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
public class DataSeeder implements CommandLineRunner {

    private final MemberRepository memberRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) {
        seed("admin@hospital.com", "admin123!", "시스템관리자", "010-0000-0001", Member.Role.ADMIN);
        seed("doctor@hospital.com", "doctor123!", "김의사", "010-0000-0002", Member.Role.DOCTOR);
        seed("patient@hospital.com", "patient123!", "이환자", "010-0000-0003", Member.Role.PATIENT);
    }

    private void seed(String email, String rawPw, String name, String phone, Member.Role role) {
        if (memberRepository.existsByEmail(email)) return;
        memberRepository.save(Member.builder()
                .email(email)
                .password(passwordEncoder.encode(rawPw))
                .name(name)
                .phone(phone)
                .role(role)
                .status(Member.MemberStatus.ACTIVE)
                .build());
    }
}
`);
}

console.log('auth-service scaffolded');
console.log('ROOT', root);
