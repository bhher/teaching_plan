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

function pom(artifactId, extraDeps='') {
  return `<?xml version="1.0" encoding="UTF-8"?>
<project xmlns="http://maven.apache.org/POM/4.0.0" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
 xsi:schemaLocation="http://maven.apache.org/POM/4.0.0 https://maven.apache.org/xsd/maven-4.0.0.xsd">
  <modelVersion>4.0.0</modelVersion>
  <parent><groupId>org.springframework.boot</groupId><artifactId>spring-boot-starter-parent</artifactId><version>${BOOT}</version><relativePath/></parent>
  <groupId>com.healthcare</groupId><artifactId>${artifactId}</artifactId><version>0.0.1-SNAPSHOT</version><name>${artifactId}</name>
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
    ${extraDeps}
  </dependencies>
  <build><plugins><plugin><groupId>org.springframework.boot</groupId><artifactId>spring-boot-maven-plugin</artifactId></plugin></plugins></build>
</project>`;
}

function appProps(port, db, name, extras='') {
  return `server.port=${port}
spring.application.name=${name}
spring.datasource.url=jdbc:mysql://localhost:3306/${db}?createDatabaseIfNotExist=true&useSSL=false&allowPublicKeyRetrieval=true&serverTimezone=Asia/Seoul
spring.datasource.username=root
spring.datasource.password=root
spring.datasource.driver-class-name=com.mysql.cj.jdbc.Driver
spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=false
spring.jpa.open-in-view=false
app.jwt.secret=${JWT_SECRET}
app.jwt.expiration-ms=86400000
${extras}`;
}

function common(dir, pkg, publics) {
  const base = `${dir}/src/main/java/${pkg.replace(/\\./g, '/')}`;
  write(`${base}/security/JwtTokenProvider.java`, `package ${pkg}.security;
import io.jsonwebtoken.*;import io.jsonwebtoken.security.Keys;import org.springframework.beans.factory.annotation.Value;import org.springframework.stereotype.Component;
import javax.crypto.SecretKey;import java.nio.charset.StandardCharsets;import java.util.*;
@Component public class JwtTokenProvider {
  private final SecretKey key; private final long expirationMs;
  public JwtTokenProvider(@Value("\${app.jwt.secret}") String secret,@Value("\${app.jwt.expiration-ms}") long expirationMs){
    this.key=Keys.hmacShaKeyFor(secret.getBytes(StandardCharsets.UTF_8));this.expirationMs=expirationMs;}
  public Claims parse(String token){return Jwts.parser().verifyWith(key).build().parseSignedClaims(token).getPayload();}
  public boolean validate(String token){try{parse(token);return true;}catch(Exception e){return false;}}
}`);
  write(`${base}/security/UserPrincipal.java`, `package ${pkg}.security;\npublic record UserPrincipal(Long memberId,String email,String name,String role){}`);
  write(`${base}/security/JwtAuthFilter.java`, `package ${pkg}.security;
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
  write(`${base}/exception/ApiException.java`, `package ${pkg}.exception;import org.springframework.http.HttpStatus;
public class ApiException extends RuntimeException{private final HttpStatus status;public ApiException(HttpStatus s,String m){super(m);status=s;}public HttpStatus getStatus(){return status;}}`);
  write(`${base}/exception/GlobalExceptionHandler.java`, `package ${pkg}.exception;import org.springframework.http.ResponseEntity;import org.springframework.web.bind.*;import org.springframework.web.bind.annotation.*;import java.util.Map;
@RestControllerAdvice public class GlobalExceptionHandler{
  @ExceptionHandler(ApiException.class) public ResponseEntity<?> a(ApiException e){return ResponseEntity.status(e.getStatus()).body(Map.of("message",e.getMessage()));}
  @ExceptionHandler(MethodArgumentNotValidException.class) public ResponseEntity<?> v(MethodArgumentNotValidException e){
    String m=e.getBindingResult().getFieldErrors().stream().findFirst().map(x->x.getField()+": "+x.getDefaultMessage()).orElse("유효성 검사 실패");
    return ResponseEntity.badRequest().body(Map.of("message",m));}
  @ExceptionHandler(Exception.class) public ResponseEntity<?> e(Exception e){return ResponseEntity.internalServerError().body(Map.of("message",e.getMessage()==null?"서버 오류":e.getMessage()));}
}`);
  write(`${base}/config/SecurityConfig.java`, `package ${pkg}.config;
import ${pkg}.security.JwtAuthFilter;import lombok.RequiredArgsConstructor;import org.springframework.context.annotation.*;
import org.springframework.http.HttpMethod;import org.springframework.security.config.Customizer;
import org.springframework.security.config.annotation.method.configuration.EnableMethodSecurity;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;import org.springframework.web.cors.*;
import java.util.List;
@Configuration @EnableMethodSecurity @RequiredArgsConstructor public class SecurityConfig {
  private final JwtAuthFilter jwtAuthFilter;
  @Bean SecurityFilterChain filterChain(HttpSecurity http) throws Exception{
    http.csrf(c->c.disable()).cors(Customizer.withDefaults()).sessionManagement(s->s.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
      .authorizeHttpRequests(a->a.requestMatchers(${publics}).permitAll().requestMatchers(HttpMethod.OPTIONS,"/**").permitAll().anyRequest().authenticated())
      .addFilterBefore(jwtAuthFilter,UsernamePasswordAuthenticationFilter.class); return http.build();}
  @Bean CorsConfigurationSource corsConfigurationSource(){CorsConfiguration c=new CorsConfiguration();
    c.setAllowedOrigins(List.of("http://localhost:5173","http://127.0.0.1:5173"));c.setAllowedMethods(List.of("GET","POST","PUT","PATCH","DELETE","OPTIONS"));
    c.setAllowedHeaders(List.of("*"));c.setAllowCredentials(true);UrlBasedCorsConfigurationSource s=new UrlBasedCorsConfigurationSource();s.registerCorsConfiguration("/**",c);return s;}
}`);
}

// APPOINTMENT
{
  const dir='appointment-service', pkg='com.healthcare.appointment';
  write(`${dir}/pom.xml`, pom('appointment-service'));
  write(`${dir}/src/main/resources/application.properties`, appProps(8084,'healthcare_appointment','appointment-service',
    'app.services.notification-url=http://localhost:8086\\n'));
  common(dir,pkg,'"/actuator/health"');
  write(`${dir}/src/main/java/com/healthcare/appointment/AppointmentServiceApplication.java`, `package com.healthcare.appointment;
import org.springframework.boot.SpringApplication;import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;import org.springframework.web.client.RestTemplate;
@SpringBootApplication public class AppointmentServiceApplication {
  public static void main(String[] args){SpringApplication.run(AppointmentServiceApplication.class,args);}
  @Bean RestTemplate restTemplate(){return new RestTemplate();}
}`);
  write(`${dir}/src/main/java/com/healthcare/appointment/entity/Appointment.java`, `package com.healthcare.appointment.entity;
import jakarta.persistence.*;import lombok.*;import java.time.*;
@Entity @Table(name="appointments") @Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class Appointment {
  @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
  private Long patientMemberId; private Long patientId; private String patientName;
  private Long doctorMemberId; private Long doctorId; private String doctorName;
  private Long departmentId; private String departmentName;
  private LocalDate appointmentDate; private LocalTime appointmentTime;
  @Enumerated(EnumType.STRING) private Status status;
  @Column(length=500) private String reason; @Column(length=500) private String cancelReason;
  private LocalDateTime createdAt; private LocalDateTime updatedAt;
  public enum Status { REQUESTED, CONFIRMED, CANCELLED, COMPLETED, NO_SHOW }
  @PrePersist void c(){createdAt=LocalDateTime.now();updatedAt=createdAt; if(status==null) status=Status.REQUESTED;}
  @PreUpdate void u(){updatedAt=LocalDateTime.now();}
}`);
  write(`${dir}/src/main/java/com/healthcare/appointment/repository/AppointmentRepository.java`, `package com.healthcare.appointment.repository;
import com.healthcare.appointment.entity.Appointment;import org.springframework.data.domain.*;import org.springframework.data.jpa.repository.JpaRepository;
import java.time.LocalDate;import java.util.List;
public interface AppointmentRepository extends JpaRepository<Appointment,Long>{
  Page<Appointment> findByPatientMemberId(Long id, Pageable p);
  Page<Appointment> findByDoctorMemberId(Long id, Pageable p);
  Page<Appointment> findByStatus(Appointment.Status status, Pageable p);
  List<Appointment> findByAppointmentDate(LocalDate date);
  long countByAppointmentDate(LocalDate date);
  long countByStatus(Appointment.Status status);
}`);
  write(`${dir}/src/main/java/com/healthcare/appointment/dto/AppointmentDtos.java`, `package com.healthcare.appointment.dto;
import com.healthcare.appointment.entity.Appointment;import java.time.*;
public class AppointmentDtos {
  public record CreateRequest(Long patientId,String patientName,Long doctorId,Long doctorMemberId,String doctorName,
    Long departmentId,String departmentName,LocalDate appointmentDate,LocalTime appointmentTime,String reason){}
  public record StatusRequest(String status,String cancelReason){}
  public record AppointmentResponse(Long id,Long patientMemberId,Long patientId,String patientName,Long doctorMemberId,Long doctorId,String doctorName,
    Long departmentId,String departmentName,LocalDate appointmentDate,LocalTime appointmentTime,String status,String reason,String cancelReason){
    public static AppointmentResponse from(Appointment a){return new AppointmentResponse(a.getId(),a.getPatientMemberId(),a.getPatientId(),a.getPatientName(),
      a.getDoctorMemberId(),a.getDoctorId(),a.getDoctorName(),a.getDepartmentId(),a.getDepartmentName(),a.getAppointmentDate(),a.getAppointmentTime(),
      a.getStatus().name(),a.getReason(),a.getCancelReason());}
  }
  public record StatsResponse(long todayCount,long completedCount,long requestedCount,long confirmedCount){}
}`);
  write(`${dir}/src/main/java/com/healthcare/appointment/service/AppointmentAppService.java`, `package com.healthcare.appointment.service;
import com.healthcare.appointment.dto.AppointmentDtos.*;import com.healthcare.appointment.entity.Appointment;
import com.healthcare.appointment.exception.ApiException;import com.healthcare.appointment.repository.AppointmentRepository;
import com.healthcare.appointment.security.UserPrincipal;import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;import org.springframework.data.domain.*;
import org.springframework.http.*;import org.springframework.stereotype.Service;import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.client.RestTemplate;import java.time.LocalDate;import java.util.Map;
@Service @RequiredArgsConstructor
public class AppointmentAppService {
  private final AppointmentRepository repo; private final RestTemplate restTemplate;
  @Value("\${app.services.notification-url}") private String notificationUrl;
  @Transactional public AppointmentResponse create(UserPrincipal me, CreateRequest req){
    Appointment a=Appointment.builder().patientMemberId(me.memberId()).patientId(req.patientId()).patientName(req.patientName()!=null?req.patientName():me.name())
      .doctorId(req.doctorId()).doctorMemberId(req.doctorMemberId()).doctorName(req.doctorName())
      .departmentId(req.departmentId()).departmentName(req.departmentName())
      .appointmentDate(req.appointmentDate()).appointmentTime(req.appointmentTime()).reason(req.reason()).status(Appointment.Status.REQUESTED).build();
    Appointment saved=repo.save(a);
    notifyQuietly(me.memberId(),"예약 신청","진료 예약이 신청되었습니다: "+saved.getAppointmentDate()+" "+saved.getAppointmentTime(),"APPOINTMENT");
    return AppointmentResponse.from(saved);
  }
  @Transactional public AppointmentResponse updateStatus(Long id, UserPrincipal me, StatusRequest req){
    Appointment a=repo.findById(id).orElseThrow(()->new ApiException(HttpStatus.NOT_FOUND,"예약을 찾을 수 없습니다."));
    Appointment.Status st=Appointment.Status.valueOf(req.status().toUpperCase());
    if("PATIENT".equals(me.role()) && !a.getPatientMemberId().equals(me.memberId()))
      throw new ApiException(HttpStatus.FORBIDDEN,"본인 예약만 변경할 수 있습니다.");
    if("DOCTOR".equals(me.role()) && a.getDoctorMemberId()!=null && !a.getDoctorMemberId().equals(me.memberId()))
      throw new ApiException(HttpStatus.FORBIDDEN,"담당 예약만 변경할 수 있습니다.");
    a.setStatus(st); if(req.cancelReason()!=null) a.setCancelReason(req.cancelReason());
    notifyQuietly(a.getPatientMemberId(),"예약 상태 변경","예약 상태가 "+st+" 로 변경되었습니다.","APPOINTMENT");
    return AppointmentResponse.from(a);
  }
  @Transactional(readOnly=true) public Page<AppointmentResponse> mine(UserPrincipal me, Pageable p){
    if("DOCTOR".equals(me.role())) return repo.findByDoctorMemberId(me.memberId(),p).map(AppointmentResponse::from);
    if("ADMIN".equals(me.role())) return repo.findAll(p).map(AppointmentResponse::from);
    return repo.findByPatientMemberId(me.memberId(),p).map(AppointmentResponse::from);
  }
  @Transactional(readOnly=true) public Page<AppointmentResponse> all(String status, Pageable p){
    if(status==null||status.isBlank()) return repo.findAll(p).map(AppointmentResponse::from);
    return repo.findByStatus(Appointment.Status.valueOf(status.toUpperCase()),p).map(AppointmentResponse::from);
  }
  @Transactional(readOnly=true) public AppointmentResponse get(Long id){
    return AppointmentResponse.from(repo.findById(id).orElseThrow(()->new ApiException(HttpStatus.NOT_FOUND,"예약을 찾을 수 없습니다.")));
  }
  @Transactional(readOnly=true) public StatsResponse stats(){
    LocalDate today=LocalDate.now();
    return new StatsResponse(repo.countByAppointmentDate(today), repo.countByStatus(Appointment.Status.COMPLETED),
      repo.countByStatus(Appointment.Status.REQUESTED), repo.countByStatus(Appointment.Status.CONFIRMED));
  }
  private void notifyQuietly(Long memberId,String title,String message,String type){
    try{
      HttpHeaders h=new HttpHeaders(); h.setContentType(MediaType.APPLICATION_JSON);
      restTemplate.postForEntity(notificationUrl+"/api/notifications/internal",
        new HttpEntity<>(Map.of("memberId",memberId,"title",title,"message",message,"type",type),h), Map.class);
    }catch(Exception ignored){}
  }
}`);
  write(`${dir}/src/main/java/com/healthcare/appointment/controller/AppointmentController.java`, `package com.healthcare.appointment.controller;
import com.healthcare.appointment.dto.AppointmentDtos.*;import com.healthcare.appointment.security.UserPrincipal;
import com.healthcare.appointment.service.AppointmentAppService;import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.*;import org.springframework.data.web.PageableDefault;
import org.springframework.security.access.prepost.PreAuthorize;import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;
@RestController @RequestMapping("/api/appointments") @RequiredArgsConstructor
public class AppointmentController {
  private final AppointmentAppService service;
  @PostMapping @PreAuthorize("hasRole('PATIENT')") public AppointmentResponse create(@AuthenticationPrincipal UserPrincipal me,@RequestBody CreateRequest req){return service.create(me,req);}
  @GetMapping("/me") public Page<AppointmentResponse> mine(@AuthenticationPrincipal UserPrincipal me,@PageableDefault(size=10) Pageable p){return service.mine(me,p);}
  @GetMapping @PreAuthorize("hasRole('ADMIN')") public Page<AppointmentResponse> all(@RequestParam(required=false) String status,@PageableDefault(size=10) Pageable p){return service.all(status,p);}
  @GetMapping("/{id}") public AppointmentResponse get(@PathVariable Long id){return service.get(id);}
  @PatchMapping("/{id}/status") public AppointmentResponse status(@PathVariable Long id,@AuthenticationPrincipal UserPrincipal me,@RequestBody StatusRequest req){return service.updateStatus(id,me,req);}
  @GetMapping("/stats") @PreAuthorize("hasAnyRole('ADMIN','DOCTOR')") public StatsResponse stats(){return service.stats();}
}`);
}

// MEDICAL RECORD
{
  const dir='medical-record-service', pkg='com.healthcare.medical';
  write(`${dir}/pom.xml`, pom('medical-record-service'));
  write(`${dir}/src/main/resources/application.properties`, appProps(8085,'healthcare_medical','medical-record-service'));
  common(dir,pkg,'"/actuator/health"');
  write(`${dir}/src/main/java/com/healthcare/medical/MedicalRecordServiceApplication.java`, `package com.healthcare.medical;
import org.springframework.boot.SpringApplication;import org.springframework.boot.autoconfigure.SpringBootApplication;
@SpringBootApplication public class MedicalRecordServiceApplication {
  public static void main(String[] args){SpringApplication.run(MedicalRecordServiceApplication.class,args);}
}`);
  write(`${dir}/src/main/java/com/healthcare/medical/entity/MedicalRecord.java`, `package com.healthcare.medical.entity;
import jakarta.persistence.*;import lombok.*;import java.time.*;
@Entity @Table(name="medical_records") @Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class MedicalRecord {
  @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
  private Long appointmentId; private Long patientMemberId; private Long patientId; private String patientName;
  private Long doctorMemberId; private Long doctorId; private String doctorName;
  private LocalDate visitDate; @Column(length=1000) private String diagnosis; @Column(length=2000) private String opinion;
  private LocalDateTime createdAt; private LocalDateTime updatedAt;
  @PrePersist void c(){createdAt=LocalDateTime.now();updatedAt=createdAt;} @PreUpdate void u(){updatedAt=LocalDateTime.now();}
}`);
  write(`${dir}/src/main/java/com/healthcare/medical/entity/Prescription.java`, `package com.healthcare.medical.entity;
import jakarta.persistence.*;import lombok.*;import java.time.*;import java.util.*;
@Entity @Table(name="prescriptions") @Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class Prescription {
  @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
  private Long medicalRecordId; private Long patientMemberId; private Long doctorMemberId;
  private LocalDate prescribedDate; @Column(length=500) private String notes;
  @OneToMany(mappedBy="prescription", cascade=CascadeType.ALL, orphanRemoval=true)
  @Builder.Default private List<PrescriptionItem> items=new ArrayList<>();
  private LocalDateTime createdAt; private LocalDateTime updatedAt;
  @PrePersist void c(){createdAt=LocalDateTime.now();updatedAt=createdAt;} @PreUpdate void u(){updatedAt=LocalDateTime.now();}
}`);
  write(`${dir}/src/main/java/com/healthcare/medical/entity/PrescriptionItem.java`, `package com.healthcare.medical.entity;
import jakarta.persistence.*;import lombok.*;
@Entity @Table(name="prescription_items") @Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class PrescriptionItem {
  @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
  @ManyToOne(fetch=FetchType.LAZY) @JoinColumn(name="prescription_id") private Prescription prescription;
  private String medicineName; private String dosage; private String frequency; private String durationDays;
}`);
  write(`${dir}/src/main/java/com/healthcare/medical/entity/TestResult.java`, `package com.healthcare.medical.entity;
import jakarta.persistence.*;import lombok.*;import java.time.*;
@Entity @Table(name="test_results") @Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class TestResult {
  @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
  private Long patientMemberId; private Long doctorMemberId; private String testName; private LocalDate testDate;
  private String resultValue; private String referenceRange; @Column(length=1000) private String notes;
  private LocalDateTime createdAt; private LocalDateTime updatedAt;
  @PrePersist void c(){createdAt=LocalDateTime.now();updatedAt=createdAt;} @PreUpdate void u(){updatedAt=LocalDateTime.now();}
}`);
  write(`${dir}/src/main/java/com/healthcare/medical/repository/MedicalRecordRepository.java`, `package com.healthcare.medical.repository;
import com.healthcare.medical.entity.MedicalRecord;import org.springframework.data.domain.*;import org.springframework.data.jpa.repository.JpaRepository;
public interface MedicalRecordRepository extends JpaRepository<MedicalRecord,Long>{
  Page<MedicalRecord> findByPatientMemberId(Long id, Pageable p);
  Page<MedicalRecord> findByDoctorMemberId(Long id, Pageable p);
}`);
  write(`${dir}/src/main/java/com/healthcare/medical/repository/PrescriptionRepository.java`, `package com.healthcare.medical.repository;
import com.healthcare.medical.entity.Prescription;import org.springframework.data.domain.*;import org.springframework.data.jpa.repository.JpaRepository;
public interface PrescriptionRepository extends JpaRepository<Prescription,Long>{
  Page<Prescription> findByPatientMemberId(Long id, Pageable p);
}`);
  write(`${dir}/src/main/java/com/healthcare/medical/repository/TestResultRepository.java`, `package com.healthcare.medical.repository;
import com.healthcare.medical.entity.TestResult;import org.springframework.data.domain.*;import org.springframework.data.jpa.repository.JpaRepository;
public interface TestResultRepository extends JpaRepository<TestResult,Long>{
  Page<TestResult> findByPatientMemberId(Long id, Pageable p);
}`);
  write(`${dir}/src/main/java/com/healthcare/medical/dto/MedicalDtos.java`, `package com.healthcare.medical.dto;
import com.healthcare.medical.entity.*;import java.time.LocalDate;import java.util.List;
public class MedicalDtos {
  public record RecordRequest(Long appointmentId,Long patientMemberId,Long patientId,String patientName,Long doctorId,String doctorName,LocalDate visitDate,String diagnosis,String opinion){}
  public record RecordResponse(Long id,Long appointmentId,Long patientMemberId,Long patientId,String patientName,Long doctorMemberId,Long doctorId,String doctorName,LocalDate visitDate,String diagnosis,String opinion){
    public static RecordResponse from(MedicalRecord r){return new RecordResponse(r.getId(),r.getAppointmentId(),r.getPatientMemberId(),r.getPatientId(),r.getPatientName(),r.getDoctorMemberId(),r.getDoctorId(),r.getDoctorName(),r.getVisitDate(),r.getDiagnosis(),r.getOpinion());}
  }
  public record ItemRequest(String medicineName,String dosage,String frequency,String durationDays){}
  public record PrescriptionRequest(Long medicalRecordId,Long patientMemberId,LocalDate prescribedDate,String notes,List<ItemRequest> items){}
  public record ItemResponse(Long id,String medicineName,String dosage,String frequency,String durationDays){}
  public record PrescriptionResponse(Long id,Long medicalRecordId,Long patientMemberId,Long doctorMemberId,LocalDate prescribedDate,String notes,List<ItemResponse> items){
    public static PrescriptionResponse from(Prescription p){return new PrescriptionResponse(p.getId(),p.getMedicalRecordId(),p.getPatientMemberId(),p.getDoctorMemberId(),p.getPrescribedDate(),p.getNotes(),
      p.getItems().stream().map(i->new ItemResponse(i.getId(),i.getMedicineName(),i.getDosage(),i.getFrequency(),i.getDurationDays())).toList());}
  }
  public record TestRequest(Long patientMemberId,String testName,LocalDate testDate,String resultValue,String referenceRange,String notes){}
  public record TestResponse(Long id,Long patientMemberId,Long doctorMemberId,String testName,LocalDate testDate,String resultValue,String referenceRange,String notes){
    public static TestResponse from(TestResult t){return new TestResponse(t.getId(),t.getPatientMemberId(),t.getDoctorMemberId(),t.getTestName(),t.getTestDate(),t.getResultValue(),t.getReferenceRange(),t.getNotes());}
  }
}`);
  write(`${dir}/src/main/java/com/healthcare/medical/service/MedicalAppService.java`, `package com.healthcare.medical.service;
import com.healthcare.medical.dto.MedicalDtos.*;import com.healthcare.medical.entity.*;
import com.healthcare.medical.exception.ApiException;import com.healthcare.medical.repository.*;
import com.healthcare.medical.security.UserPrincipal;import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.*;import org.springframework.http.HttpStatus;import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
@Service @RequiredArgsConstructor
public class MedicalAppService {
  private final MedicalRecordRepository recordRepo; private final PrescriptionRepository rxRepo; private final TestResultRepository testRepo;
  @Transactional public RecordResponse createRecord(UserPrincipal me, RecordRequest req){
    MedicalRecord r=MedicalRecord.builder().appointmentId(req.appointmentId()).patientMemberId(req.patientMemberId()).patientId(req.patientId())
      .patientName(req.patientName()).doctorMemberId(me.memberId()).doctorId(req.doctorId()).doctorName(req.doctorName()!=null?req.doctorName():me.name())
      .visitDate(req.visitDate()!=null?req.visitDate():java.time.LocalDate.now()).diagnosis(req.diagnosis()).opinion(req.opinion()).build();
    return RecordResponse.from(recordRepo.save(r));
  }
  @Transactional public RecordResponse updateRecord(Long id, UserPrincipal me, RecordRequest req){
    MedicalRecord r=recordRepo.findById(id).orElseThrow(()->new ApiException(HttpStatus.NOT_FOUND,"진료기록을 찾을 수 없습니다."));
    if(!"ADMIN".equals(me.role()) && !me.memberId().equals(r.getDoctorMemberId())) throw new ApiException(HttpStatus.FORBIDDEN,"수정 권한이 없습니다.");
    if(req.diagnosis()!=null) r.setDiagnosis(req.diagnosis()); if(req.opinion()!=null) r.setOpinion(req.opinion());
    return RecordResponse.from(r);
  }
  @Transactional(readOnly=true) public Page<RecordResponse> records(UserPrincipal me, Long patientMemberId, Pageable p){
    if("PATIENT".equals(me.role())) return recordRepo.findByPatientMemberId(me.memberId(),p).map(RecordResponse::from);
    if(patientMemberId!=null) return recordRepo.findByPatientMemberId(patientMemberId,p).map(RecordResponse::from);
    if("DOCTOR".equals(me.role())) return recordRepo.findByDoctorMemberId(me.memberId(),p).map(RecordResponse::from);
    return recordRepo.findAll(p).map(RecordResponse::from);
  }
  @Transactional public PrescriptionResponse createRx(UserPrincipal me, PrescriptionRequest req){
    Prescription p=Prescription.builder().medicalRecordId(req.medicalRecordId()).patientMemberId(req.patientMemberId())
      .doctorMemberId(me.memberId()).prescribedDate(req.prescribedDate()!=null?req.prescribedDate():java.time.LocalDate.now()).notes(req.notes()).build();
    if(req.items()!=null){for(var i:req.items()){PrescriptionItem item=PrescriptionItem.builder().prescription(p).medicineName(i.medicineName()).dosage(i.dosage()).frequency(i.frequency()).durationDays(i.durationDays()).build();p.getItems().add(item);}}
    return PrescriptionResponse.from(rxRepo.save(p));
  }
  @Transactional(readOnly=true) public Page<PrescriptionResponse> prescriptions(UserPrincipal me, Long patientMemberId, Pageable p){
    Long target="PATIENT".equals(me.role())?me.memberId():(patientMemberId!=null?patientMemberId:me.memberId());
    if("ADMIN".equals(me.role()) && patientMemberId==null) return rxRepo.findAll(p).map(PrescriptionResponse::from);
    return rxRepo.findByPatientMemberId(target,p).map(PrescriptionResponse::from);
  }
  @Transactional public TestResponse createTest(UserPrincipal me, TestRequest req){
    return TestResponse.from(testRepo.save(TestResult.builder().patientMemberId(req.patientMemberId()).doctorMemberId(me.memberId())
      .testName(req.testName()).testDate(req.testDate()!=null?req.testDate():java.time.LocalDate.now())
      .resultValue(req.resultValue()).referenceRange(req.referenceRange()).notes(req.notes()).build()));
  }
  @Transactional(readOnly=true) public Page<TestResponse> tests(UserPrincipal me, Long patientMemberId, Pageable p){
    Long target="PATIENT".equals(me.role())?me.memberId():(patientMemberId!=null?patientMemberId:me.memberId());
    if("ADMIN".equals(me.role()) && patientMemberId==null) return testRepo.findAll(p).map(TestResponse::from);
    return testRepo.findByPatientMemberId(target,p).map(TestResponse::from);
  }
}`);
  write(`${dir}/src/main/java/com/healthcare/medical/controller/MedicalController.java`, `package com.healthcare.medical.controller;
import com.healthcare.medical.dto.MedicalDtos.*;import com.healthcare.medical.security.UserPrincipal;
import com.healthcare.medical.service.MedicalAppService;import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.*;import org.springframework.data.web.PageableDefault;
import org.springframework.security.access.prepost.PreAuthorize;import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;
@RestController @RequiredArgsConstructor
public class MedicalController {
  private final MedicalAppService service;
  @PostMapping("/api/medical-records") @PreAuthorize("hasAnyRole('DOCTOR','ADMIN')")
  public RecordResponse createRecord(@AuthenticationPrincipal UserPrincipal me,@RequestBody RecordRequest req){return service.createRecord(me,req);}
  @PutMapping("/api/medical-records/{id}") @PreAuthorize("hasAnyRole('DOCTOR','ADMIN')")
  public RecordResponse updateRecord(@PathVariable Long id,@AuthenticationPrincipal UserPrincipal me,@RequestBody RecordRequest req){return service.updateRecord(id,me,req);}
  @GetMapping("/api/medical-records") public Page<RecordResponse> records(@AuthenticationPrincipal UserPrincipal me,@RequestParam(required=false) Long patientMemberId,@PageableDefault(size=10) Pageable p){return service.records(me,patientMemberId,p);}
  @PostMapping("/api/prescriptions") @PreAuthorize("hasAnyRole('DOCTOR','ADMIN')")
  public PrescriptionResponse createRx(@AuthenticationPrincipal UserPrincipal me,@RequestBody PrescriptionRequest req){return service.createRx(me,req);}
  @GetMapping("/api/prescriptions") public Page<PrescriptionResponse> rx(@AuthenticationPrincipal UserPrincipal me,@RequestParam(required=false) Long patientMemberId,@PageableDefault(size=10) Pageable p){return service.prescriptions(me,patientMemberId,p);}
  @PostMapping("/api/test-results") @PreAuthorize("hasAnyRole('DOCTOR','ADMIN')")
  public TestResponse createTest(@AuthenticationPrincipal UserPrincipal me,@RequestBody TestRequest req){return service.createTest(me,req);}
  @GetMapping("/api/test-results") public Page<TestResponse> tests(@AuthenticationPrincipal UserPrincipal me,@RequestParam(required=false) Long patientMemberId,@PageableDefault(size=10) Pageable p){return service.tests(me,patientMemberId,p);}
}`);
}

console.log('appointment + medical scaffolded');
