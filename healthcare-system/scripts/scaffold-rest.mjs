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

function pom(artifactId) {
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
  <name>${artifactId}</name>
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
    <dependency><groupId>org.springframework.boot</groupId><artifactId>spring-boot-starter-test</artifactId><scope>test</scope></dependency>
  </dependencies>
  <build><plugins><plugin><groupId>org.springframework.boot</groupId><artifactId>spring-boot-maven-plugin</artifactId></plugin></plugins></build>
</project>
`;
}

function appProps(port, db, name) {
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
`;
}

function commonSecurityFiles(dir, pkg, publicMatchers) {
  const base = `${dir}/src/main/java/${pkg.replace(/\\./g, '/')}`;
  write(`${base}/security/JwtTokenProvider.java`, `package ${pkg}.security;
import io.jsonwebtoken.Claims;import io.jsonwebtoken.Jwts;import io.jsonwebtoken.security.Keys;
import org.springframework.beans.factory.annotation.Value;import org.springframework.stereotype.Component;
import javax.crypto.SecretKey;import java.nio.charset.StandardCharsets;import java.util.Date;import java.util.Map;
@Component
public class JwtTokenProvider {
  private final SecretKey key; private final long expirationMs;
  public JwtTokenProvider(@Value("\${app.jwt.secret}") String secret,@Value("\${app.jwt.expiration-ms}") long expirationMs){
    this.key=Keys.hmacShaKeyFor(secret.getBytes(StandardCharsets.UTF_8)); this.expirationMs=expirationMs;}
  public String createToken(Long memberId,String email,String role,String name){
    Date now=new Date();
    return Jwts.builder().subject(String.valueOf(memberId)).claims(Map.of("email",email,"role",role,"name",name))
      .issuedAt(now).expiration(new Date(now.getTime()+expirationMs)).signWith(key).compact();}
  public Claims parse(String token){return Jwts.parser().verifyWith(key).build().parseSignedClaims(token).getPayload();}
  public boolean validate(String token){try{parse(token);return true;}catch(Exception e){return false;}}
}`);
  write(`${base}/security/UserPrincipal.java`, `package ${pkg}.security;\npublic record UserPrincipal(Long memberId, String email, String name, String role) {}`);
  write(`${base}/security/JwtAuthFilter.java`, `package ${pkg}.security;
import io.jsonwebtoken.Claims;import jakarta.servlet.*;import jakarta.servlet.http.*;
import lombok.RequiredArgsConstructor;import org.springframework.http.HttpHeaders;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Component;import org.springframework.web.filter.OncePerRequestFilter;
import java.io.IOException;import java.util.List;
@Component @RequiredArgsConstructor
public class JwtAuthFilter extends OncePerRequestFilter {
  private final JwtTokenProvider jwtTokenProvider;
  @Override protected void doFilterInternal(HttpServletRequest request,HttpServletResponse response,FilterChain filterChain)
      throws ServletException,IOException{
    String header=request.getHeader(HttpHeaders.AUTHORIZATION);
    if(header!=null && header.startsWith("Bearer ")){
      String token=header.substring(7);
      if(jwtTokenProvider.validate(token)){
        Claims c=jwtTokenProvider.parse(token);
        UserPrincipal p=new UserPrincipal(Long.valueOf(c.getSubject()),String.valueOf(c.get("email")),String.valueOf(c.get("name")),String.valueOf(c.get("role")));
        var auth=new UsernamePasswordAuthenticationToken(p,null,List.of(new SimpleGrantedAuthority("ROLE_"+p.role())));
        SecurityContextHolder.getContext().setAuthentication(auth);
      }
    }
    filterChain.doFilter(request,response);
  }
}`);
  write(`${base}/exception/ApiException.java`, `package ${pkg}.exception;
import org.springframework.http.HttpStatus;
public class ApiException extends RuntimeException {
  private final HttpStatus status;
  public ApiException(HttpStatus status,String message){super(message);this.status=status;}
  public HttpStatus getStatus(){return status;}
}`);
  write(`${base}/exception/GlobalExceptionHandler.java`, `package ${pkg}.exception;
import org.springframework.http.ResponseEntity;import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.*;import java.util.Map;
@RestControllerAdvice
public class GlobalExceptionHandler {
  @ExceptionHandler(ApiException.class)
  public ResponseEntity<?> handleApi(ApiException e){return ResponseEntity.status(e.getStatus()).body(Map.of("message",e.getMessage()));}
  @ExceptionHandler(MethodArgumentNotValidException.class)
  public ResponseEntity<?> handleValid(MethodArgumentNotValidException e){
    String msg=e.getBindingResult().getFieldErrors().stream().findFirst().map(err->err.getField()+": "+err.getDefaultMessage()).orElse("유효성 검사 실패");
    return ResponseEntity.badRequest().body(Map.of("message",msg));
  }
  @ExceptionHandler(Exception.class)
  public ResponseEntity<?> handleEtc(Exception e){return ResponseEntity.internalServerError().body(Map.of("message",e.getMessage()==null?"서버 오류":e.getMessage()));}
}`);
  write(`${base}/config/SecurityConfig.java`, `package ${pkg}.config;
import ${pkg}.security.JwtAuthFilter;import lombok.RequiredArgsConstructor;
import org.springframework.context.annotation.Bean;import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;import org.springframework.security.config.Customizer;
import org.springframework.security.config.annotation.method.configuration.EnableMethodSecurity;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;
import org.springframework.web.cors.*;
import java.util.List;
@Configuration @EnableMethodSecurity @RequiredArgsConstructor
public class SecurityConfig {
  private final JwtAuthFilter jwtAuthFilter;
  @Bean SecurityFilterChain filterChain(HttpSecurity http) throws Exception {
    http.csrf(c->c.disable()).cors(Customizer.withDefaults())
      .sessionManagement(s->s.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
      .authorizeHttpRequests(a->a.requestMatchers(${publicMatchers}).permitAll()
        .requestMatchers(HttpMethod.OPTIONS,"/**").permitAll().anyRequest().authenticated())
      .addFilterBefore(jwtAuthFilter, UsernamePasswordAuthenticationFilter.class);
    return http.build();
  }
  @Bean CorsConfigurationSource corsConfigurationSource(){
    CorsConfiguration config=new CorsConfiguration();
    config.setAllowedOrigins(List.of("http://localhost:5173","http://127.0.0.1:5173"));
    config.setAllowedMethods(List.of("GET","POST","PUT","PATCH","DELETE","OPTIONS"));
    config.setAllowedHeaders(List.of("*")); config.setAllowCredentials(true);
    UrlBasedCorsConfigurationSource source=new UrlBasedCorsConfigurationSource();
    source.registerCorsConfiguration("/**",config); return source;
  }
}`);
}

// PATIENT SERVICE
{
  const dir='patient-service', pkg='com.healthcare.patient';
  write(`${dir}/pom.xml`, pom('patient-service'));
  write(`${dir}/src/main/resources/application.properties`, appProps(8082,'healthcare_patient','patient-service'));
  commonSecurityFiles(dir,pkg,'"/actuator/health"');
  write(`${dir}/src/main/java/com/healthcare/patient/PatientServiceApplication.java`, `package com.healthcare.patient;
import org.springframework.boot.SpringApplication;import org.springframework.boot.autoconfigure.SpringBootApplication;
@SpringBootApplication public class PatientServiceApplication {
  public static void main(String[] args){SpringApplication.run(PatientServiceApplication.class,args);}
}`);
  write(`${dir}/src/main/java/com/healthcare/patient/entity/Patient.java`, `package com.healthcare.patient.entity;
import jakarta.persistence.*;import lombok.*;import java.time.LocalDate;import java.time.LocalDateTime;
@Entity @Table(name="patients") @Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class Patient {
  @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
  @Column(nullable=false, unique=true) private Long memberId;
  private String name; private String phone; private LocalDate birthDate; private String gender; private String bloodType;
  @Column(length=1000) private String allergies; @Column(length=2000) private String medicalHistory;
  @Column(length=1000) private String medications; private String guardianName; private String guardianPhone;
  private LocalDateTime createdAt; private LocalDateTime updatedAt;
  @PrePersist void c(){createdAt=LocalDateTime.now();updatedAt=createdAt;}
  @PreUpdate void u(){updatedAt=LocalDateTime.now();}
}`);
  write(`${dir}/src/main/java/com/healthcare/patient/repository/PatientRepository.java`, `package com.healthcare.patient.repository;
import com.healthcare.patient.entity.Patient;import org.springframework.data.domain.*;import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;
public interface PatientRepository extends JpaRepository<Patient,Long>{
  Optional<Patient> findByMemberId(Long memberId);
  Page<Patient> findByNameContainingIgnoreCase(String name, Pageable pageable);
}`);
  write(`${dir}/src/main/java/com/healthcare/patient/dto/PatientDtos.java`, `package com.healthcare.patient.dto;
import com.healthcare.patient.entity.Patient;import java.time.LocalDate;
public class PatientDtos {
  public record UpsertRequest(String name,String phone,LocalDate birthDate,String gender,String bloodType,
    String allergies,String medicalHistory,String medications,String guardianName,String guardianPhone){}
  public record PatientResponse(Long id,Long memberId,String name,String phone,LocalDate birthDate,String gender,String bloodType,
    String allergies,String medicalHistory,String medications,String guardianName,String guardianPhone){
    public static PatientResponse from(Patient p){return new PatientResponse(p.getId(),p.getMemberId(),p.getName(),p.getPhone(),
      p.getBirthDate(),p.getGender(),p.getBloodType(),p.getAllergies(),p.getMedicalHistory(),p.getMedications(),p.getGuardianName(),p.getGuardianPhone());}
  }
}`);
  write(`${dir}/src/main/java/com/healthcare/patient/service/PatientService.java`, `package com.healthcare.patient.service;
import com.healthcare.patient.dto.PatientDtos.*;import com.healthcare.patient.entity.Patient;
import com.healthcare.patient.exception.ApiException;import com.healthcare.patient.repository.PatientRepository;
import com.healthcare.patient.security.UserPrincipal;import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.*;import org.springframework.http.HttpStatus;import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
@Service @RequiredArgsConstructor
public class PatientService {
  private final PatientRepository repo;
  @Transactional public PatientResponse upsertMine(UserPrincipal me, UpsertRequest req){
    Patient p=repo.findByMemberId(me.memberId()).orElse(Patient.builder().memberId(me.memberId()).build());
    apply(p,req); if(p.getName()==null||p.getName().isBlank()) p.setName(me.name());
    return PatientResponse.from(repo.save(p));
  }
  @Transactional(readOnly=true) public PatientResponse myProfile(UserPrincipal me){
    return repo.findByMemberId(me.memberId()).map(PatientResponse::from)
      .orElseThrow(()->new ApiException(HttpStatus.NOT_FOUND,"환자 프로필이 없습니다. 먼저 정보를 등록하세요."));
  }
  @Transactional(readOnly=true) public PatientResponse get(Long id){
    return PatientResponse.from(repo.findById(id).orElseThrow(()->new ApiException(HttpStatus.NOT_FOUND,"환자를 찾을 수 없습니다.")));
  }
  @Transactional(readOnly=true) public PatientResponse byMember(Long memberId){
    return repo.findByMemberId(memberId).map(PatientResponse::from)
      .orElseThrow(()->new ApiException(HttpStatus.NOT_FOUND,"환자를 찾을 수 없습니다."));
  }
  @Transactional(readOnly=true) public Page<PatientResponse> list(String q, Pageable pageable){
    if(q==null||q.isBlank()) return repo.findAll(pageable).map(PatientResponse::from);
    return repo.findByNameContainingIgnoreCase(q,pageable).map(PatientResponse::from);
  }
  @Transactional public PatientResponse adminUpdate(Long id, UpsertRequest req){
    Patient p=repo.findById(id).orElseThrow(()->new ApiException(HttpStatus.NOT_FOUND,"환자를 찾을 수 없습니다."));
    apply(p,req); return PatientResponse.from(repo.save(p));
  }
  private void apply(Patient p, UpsertRequest req){
    if(req.name()!=null) p.setName(req.name()); if(req.phone()!=null) p.setPhone(req.phone());
    if(req.birthDate()!=null) p.setBirthDate(req.birthDate()); if(req.gender()!=null) p.setGender(req.gender());
    if(req.bloodType()!=null) p.setBloodType(req.bloodType()); if(req.allergies()!=null) p.setAllergies(req.allergies());
    if(req.medicalHistory()!=null) p.setMedicalHistory(req.medicalHistory());
    if(req.medications()!=null) p.setMedications(req.medications());
    if(req.guardianName()!=null) p.setGuardianName(req.guardianName());
    if(req.guardianPhone()!=null) p.setGuardianPhone(req.guardianPhone());
  }
}`);
  write(`${dir}/src/main/java/com/healthcare/patient/controller/PatientController.java`, `package com.healthcare.patient.controller;
import com.healthcare.patient.dto.PatientDtos.*;import com.healthcare.patient.security.UserPrincipal;
import com.healthcare.patient.service.PatientService;import jakarta.validation.Valid;import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.*;import org.springframework.data.web.PageableDefault;
import org.springframework.security.access.prepost.PreAuthorize;import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;
@RestController @RequestMapping("/api/patients") @RequiredArgsConstructor
public class PatientController {
  private final PatientService service;
  @GetMapping("/me") public PatientResponse me(@AuthenticationPrincipal UserPrincipal me){return service.myProfile(me);}
  @PutMapping("/me") public PatientResponse upsert(@AuthenticationPrincipal UserPrincipal me,@RequestBody UpsertRequest req){return service.upsertMine(me,req);}
  @GetMapping("/{id}") @PreAuthorize("hasAnyRole('DOCTOR','ADMIN')") public PatientResponse get(@PathVariable Long id){return service.get(id);}
  @GetMapping("/by-member/{memberId}") @PreAuthorize("hasAnyRole('DOCTOR','ADMIN')") public PatientResponse byMember(@PathVariable Long memberId){return service.byMember(memberId);}
  @GetMapping @PreAuthorize("hasAnyRole('DOCTOR','ADMIN')")
  public Page<PatientResponse> list(@RequestParam(required=false) String q,@PageableDefault(size=10) Pageable pageable){return service.list(q,pageable);}
  @PutMapping("/{id}") @PreAuthorize("hasRole('ADMIN')") public PatientResponse update(@PathVariable Long id,@RequestBody UpsertRequest req){return service.adminUpdate(id,req);}
}`);
  write(`${dir}/src/main/java/com/healthcare/patient/config/DataSeeder.java`, `package com.healthcare.patient.config;
import com.healthcare.patient.entity.Patient;import com.healthcare.patient.repository.PatientRepository;
import lombok.RequiredArgsConstructor;import org.springframework.boot.CommandLineRunner;import org.springframework.stereotype.Component;
import java.time.LocalDate;
@Component @RequiredArgsConstructor
public class DataSeeder implements CommandLineRunner {
  private final PatientRepository repo;
  @Override public void run(String... args){
    if(repo.findByMemberId(3L).isPresent()) return;
    repo.save(Patient.builder().memberId(3L).name("이환자").phone("010-0000-0003").birthDate(LocalDate.of(1990,5,12))
      .gender("F").bloodType("A+").allergies("페니실린").medicalHistory("고혈압 가족력").medications("없음")
      .guardianName("이보호").guardianPhone("010-1111-2222").build());
  }
}`);
}

// DOCTOR SERVICE
{
  const dir='doctor-service', pkg='com.healthcare.doctor';
  write(`${dir}/pom.xml`, pom('doctor-service'));
  write(`${dir}/src/main/resources/application.properties`, appProps(8083,'healthcare_doctor','doctor-service'));
  commonSecurityFiles(dir,pkg,'"/api/doctors/public/**", "/api/departments/public/**", "/actuator/health"');
  write(`${dir}/src/main/java/com/healthcare/doctor/DoctorServiceApplication.java`, `package com.healthcare.doctor;
import org.springframework.boot.SpringApplication;import org.springframework.boot.autoconfigure.SpringBootApplication;
@SpringBootApplication public class DoctorServiceApplication {
  public static void main(String[] args){SpringApplication.run(DoctorServiceApplication.class,args);}
}`);
  write(`${dir}/src/main/java/com/healthcare/doctor/entity/Department.java`, `package com.healthcare.doctor.entity;
import jakarta.persistence.*;import lombok.*;import java.time.LocalDateTime;
@Entity @Table(name="departments") @Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class Department {
  @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
  @Column(nullable=false, unique=true) private String name;
  @Column(length=500) private String description;
  private LocalDateTime createdAt; private LocalDateTime updatedAt;
  @PrePersist void c(){createdAt=LocalDateTime.now();updatedAt=createdAt;}
  @PreUpdate void u(){updatedAt=LocalDateTime.now();}
}`);
  write(`${dir}/src/main/java/com/healthcare/doctor/entity/Doctor.java`, `package com.healthcare.doctor.entity;
import jakarta.persistence.*;import lombok.*;import java.time.LocalDateTime;
@Entity @Table(name="doctors") @Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class Doctor {
  @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
  @Column(nullable=false, unique=true) private Long memberId;
  private String name; private String phone; private String specialty;
  @Column(length=1000) private String bio; private String availableHours;
  private Long departmentId; private String departmentName;
  private LocalDateTime createdAt; private LocalDateTime updatedAt;
  @PrePersist void c(){createdAt=LocalDateTime.now();updatedAt=createdAt;}
  @PreUpdate void u(){updatedAt=LocalDateTime.now();}
}`);
  write(`${dir}/src/main/java/com/healthcare/doctor/repository/DepartmentRepository.java`, `package com.healthcare.doctor.repository;
import com.healthcare.doctor.entity.Department;import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;
public interface DepartmentRepository extends JpaRepository<Department,Long>{
  Optional<Department> findByName(String name); boolean existsByName(String name);
}`);
  write(`${dir}/src/main/java/com/healthcare/doctor/repository/DoctorRepository.java`, `package com.healthcare.doctor.repository;
import com.healthcare.doctor.entity.Doctor;import org.springframework.data.domain.*;import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;
public interface DoctorRepository extends JpaRepository<Doctor,Long>{
  Optional<Doctor> findByMemberId(Long memberId);
  Page<Doctor> findByNameContainingIgnoreCaseOrSpecialtyContainingIgnoreCase(String n,String s,Pageable p);
  Page<Doctor> findByDepartmentId(Long departmentId, Pageable p);
}`);
  write(`${dir}/src/main/java/com/healthcare/doctor/dto/DoctorDtos.java`, `package com.healthcare.doctor.dto;
import com.healthcare.doctor.entity.*;
public class DoctorDtos {
  public record DepartmentRequest(String name,String description){}
  public record DepartmentResponse(Long id,String name,String description){
    public static DepartmentResponse from(Department d){return new DepartmentResponse(d.getId(),d.getName(),d.getDescription());}
  }
  public record DoctorRequest(String name,String phone,String specialty,String bio,String availableHours,Long departmentId){}
  public record DoctorResponse(Long id,Long memberId,String name,String phone,String specialty,String bio,String availableHours,Long departmentId,String departmentName){
    public static DoctorResponse from(Doctor d){return new DoctorResponse(d.getId(),d.getMemberId(),d.getName(),d.getPhone(),d.getSpecialty(),d.getBio(),d.getAvailableHours(),d.getDepartmentId(),d.getDepartmentName());}
  }
}`);
  write(`${dir}/src/main/java/com/healthcare/doctor/service/DoctorAppService.java`, `package com.healthcare.doctor.service;
import com.healthcare.doctor.dto.DoctorDtos.*;import com.healthcare.doctor.entity.*;
import com.healthcare.doctor.exception.ApiException;import com.healthcare.doctor.repository.*;
import com.healthcare.doctor.security.UserPrincipal;import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.*;import org.springframework.http.HttpStatus;import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
@Service @RequiredArgsConstructor
public class DoctorAppService {
  private final DoctorRepository doctorRepo; private final DepartmentRepository deptRepo;
  @Transactional public DepartmentResponse createDept(DepartmentRequest req){
    if(deptRepo.existsByName(req.name())) throw new ApiException(HttpStatus.CONFLICT,"이미 존재하는 진료과목입니다.");
    return DepartmentResponse.from(deptRepo.save(Department.builder().name(req.name()).description(req.description()).build()));
  }
  @Transactional public DepartmentResponse updateDept(Long id, DepartmentRequest req){
    Department d=deptRepo.findById(id).orElseThrow(()->new ApiException(HttpStatus.NOT_FOUND,"진료과목을 찾을 수 없습니다."));
    d.setName(req.name()); d.setDescription(req.description()); return DepartmentResponse.from(d);
  }
  @Transactional(readOnly=true) public java.util.List<DepartmentResponse> listDept(){return deptRepo.findAll().stream().map(DepartmentResponse::from).toList();}
  @Transactional public DoctorResponse upsertMine(UserPrincipal me, DoctorRequest req){
    Doctor d=doctorRepo.findByMemberId(me.memberId()).orElse(Doctor.builder().memberId(me.memberId()).build());
    apply(d,req); if(d.getName()==null) d.setName(me.name()); return DoctorResponse.from(doctorRepo.save(d));
  }
  @Transactional public DoctorResponse createForMember(Long memberId, DoctorRequest req){
    if(doctorRepo.findByMemberId(memberId).isPresent()) throw new ApiException(HttpStatus.CONFLICT,"이미 등록된 의사입니다.");
    Doctor d=Doctor.builder().memberId(memberId).build(); apply(d,req); return DoctorResponse.from(doctorRepo.save(d));
  }
  @Transactional(readOnly=true) public DoctorResponse get(Long id){
    return DoctorResponse.from(doctorRepo.findById(id).orElseThrow(()->new ApiException(HttpStatus.NOT_FOUND,"의사를 찾을 수 없습니다.")));
  }
  @Transactional(readOnly=true) public DoctorResponse byMember(Long memberId){
    return doctorRepo.findByMemberId(memberId).map(DoctorResponse::from)
      .orElseThrow(()->new ApiException(HttpStatus.NOT_FOUND,"의사를 찾을 수 없습니다."));
  }
  @Transactional(readOnly=true) public DoctorResponse me(UserPrincipal me){return byMember(me.memberId());}
  @Transactional(readOnly=true) public Page<DoctorResponse> search(String q, Long departmentId, Pageable pageable){
    if(departmentId!=null) return doctorRepo.findByDepartmentId(departmentId,pageable).map(DoctorResponse::from);
    if(q==null||q.isBlank()) return doctorRepo.findAll(pageable).map(DoctorResponse::from);
    return doctorRepo.findByNameContainingIgnoreCaseOrSpecialtyContainingIgnoreCase(q,q,pageable).map(DoctorResponse::from);
  }
  private void apply(Doctor d, DoctorRequest req){
    if(req.name()!=null) d.setName(req.name()); if(req.phone()!=null) d.setPhone(req.phone());
    if(req.specialty()!=null) d.setSpecialty(req.specialty()); if(req.bio()!=null) d.setBio(req.bio());
    if(req.availableHours()!=null) d.setAvailableHours(req.availableHours());
    if(req.departmentId()!=null){
      Department dept=deptRepo.findById(req.departmentId()).orElseThrow(()->new ApiException(HttpStatus.NOT_FOUND,"진료과목을 찾을 수 없습니다."));
      d.setDepartmentId(dept.getId()); d.setDepartmentName(dept.getName());
    }
  }
}`);
  write(`${dir}/src/main/java/com/healthcare/doctor/controller/DoctorController.java`, `package com.healthcare.doctor.controller;
import com.healthcare.doctor.dto.DoctorDtos.*;import com.healthcare.doctor.security.UserPrincipal;
import com.healthcare.doctor.service.DoctorAppService;import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.*;import org.springframework.data.web.PageableDefault;
import org.springframework.security.access.prepost.PreAuthorize;import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;
@RestController @RequiredArgsConstructor
public class DoctorController {
  private final DoctorAppService service;
  @GetMapping("/api/departments/public") public java.util.List<DepartmentResponse> publicDepts(){return service.listDept();}
  @GetMapping("/api/departments") @PreAuthorize("isAuthenticated()") public java.util.List<DepartmentResponse> depts(){return service.listDept();}
  @PostMapping("/api/departments") @PreAuthorize("hasRole('ADMIN')") public DepartmentResponse createDept(@RequestBody DepartmentRequest req){return service.createDept(req);}
  @PutMapping("/api/departments/{id}") @PreAuthorize("hasRole('ADMIN')") public DepartmentResponse updateDept(@PathVariable Long id,@RequestBody DepartmentRequest req){return service.updateDept(id,req);}
  @GetMapping("/api/doctors/public") public Page<DoctorResponse> publicSearch(@RequestParam(required=false) String q,@RequestParam(required=false) Long departmentId,@PageableDefault(size=10) Pageable pageable){return service.search(q,departmentId,pageable);}
  @GetMapping("/api/doctors") public Page<DoctorResponse> search(@RequestParam(required=false) String q,@RequestParam(required=false) Long departmentId,@PageableDefault(size=10) Pageable pageable){return service.search(q,departmentId,pageable);}
  @GetMapping("/api/doctors/public/{id}") public DoctorResponse publicGet(@PathVariable Long id){return service.get(id);}
  @GetMapping("/api/doctors/{id}") public DoctorResponse get(@PathVariable Long id){return service.get(id);}
  @GetMapping("/api/doctors/me") @PreAuthorize("hasRole('DOCTOR')") public DoctorResponse me(@AuthenticationPrincipal UserPrincipal me){return service.me(me);}
  @PutMapping("/api/doctors/me") @PreAuthorize("hasRole('DOCTOR')") public DoctorResponse upsertMe(@AuthenticationPrincipal UserPrincipal me,@RequestBody DoctorRequest req){return service.upsertMine(me,req);}
  @PostMapping("/api/doctors/members/{memberId}") @PreAuthorize("hasRole('ADMIN')") public DoctorResponse create(@PathVariable Long memberId,@RequestBody DoctorRequest req){return service.createForMember(memberId,req);}
}`);
  write(`${dir}/src/main/java/com/healthcare/doctor/config/DataSeeder.java`, `package com.healthcare.doctor.config;
import com.healthcare.doctor.entity.*;import com.healthcare.doctor.repository.*;
import lombok.RequiredArgsConstructor;import org.springframework.boot.CommandLineRunner;import org.springframework.stereotype.Component;
@Component @RequiredArgsConstructor
public class DataSeeder implements CommandLineRunner {
  private final DepartmentRepository deptRepo; private final DoctorRepository doctorRepo;
  @Override public void run(String... args){
    Department internal=deptRepo.findByName("내과").orElseGet(()->deptRepo.save(Department.builder().name("내과").description("일반 내과 진료").build()));
    deptRepo.findByName("외과").orElseGet(()->deptRepo.save(Department.builder().name("외과").description("일반 외과 진료").build()));
    deptRepo.findByName("소아과").orElseGet(()->deptRepo.save(Department.builder().name("소아과").description("소아 진료").build()));
    if(doctorRepo.findByMemberId(2L).isEmpty()){
      doctorRepo.save(Doctor.builder().memberId(2L).name("김의사").phone("010-0000-0002").specialty("소화기내과")
        .bio("소화기 질환 전문의").availableHours("09:00-17:00").departmentId(internal.getId()).departmentName(internal.getName()).build());
    }
  }
}`);
}

console.log('patient + doctor scaffolded');
