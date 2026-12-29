import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const JAVA = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'backend', 'src', 'main', 'java', 'com', 'healthcare');
const write = (rel, content) => {
  const full = path.join(JAVA, rel);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  fs.writeFileSync(full, content.replace(/\n/g, '\r\n'), 'utf8');
};

// PATIENT
write('domain/patient/entity/Patient.java', `package com.healthcare.domain.patient.entity;
import jakarta.persistence.*; import lombok.*; import java.time.*;
@Entity @Table(name="patients") @Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class Patient {
  @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
  @Column(nullable=false, unique=true) private Long memberId;
  private String name; private String phone; private LocalDate birthDate; private String gender; private String bloodType;
  @Column(length=1000) private String allergies; @Column(length=2000) private String medicalHistory;
  @Column(length=1000) private String medications; private String guardianName; private String guardianPhone;
  private LocalDateTime createdAt; private LocalDateTime updatedAt;
  @PrePersist void c(){createdAt=LocalDateTime.now();updatedAt=createdAt;} @PreUpdate void u(){updatedAt=LocalDateTime.now();}
}`);
write('domain/patient/repository/PatientRepository.java', `package com.healthcare.domain.patient.repository;
import com.healthcare.domain.patient.entity.Patient; import org.springframework.data.domain.*; import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;
public interface PatientRepository extends JpaRepository<Patient,Long>{
  Optional<Patient> findByMemberId(Long memberId);
  Page<Patient> findByNameContainingIgnoreCase(String name, Pageable pageable);
}`);
write('domain/patient/dto/PatientDtos.java', `package com.healthcare.domain.patient.dto;
import com.healthcare.domain.patient.entity.Patient; import java.time.LocalDate;
public class PatientDtos {
  public record UpsertRequest(String name,String phone,LocalDate birthDate,String gender,String bloodType,
    String allergies,String medicalHistory,String medications,String guardianName,String guardianPhone){}
  public record PatientResponse(Long id,Long memberId,String name,String phone,LocalDate birthDate,String gender,String bloodType,
    String allergies,String medicalHistory,String medications,String guardianName,String guardianPhone){
    public static PatientResponse from(Patient p){return new PatientResponse(p.getId(),p.getMemberId(),p.getName(),p.getPhone(),
      p.getBirthDate(),p.getGender(),p.getBloodType(),p.getAllergies(),p.getMedicalHistory(),p.getMedications(),p.getGuardianName(),p.getGuardianPhone());}
  }
}`);
write('domain/patient/service/PatientService.java', `package com.healthcare.domain.patient.service;
import com.healthcare.common.exception.ApiException; import com.healthcare.common.security.UserPrincipal;
import com.healthcare.domain.patient.dto.PatientDtos.*; import com.healthcare.domain.patient.entity.Patient;
import com.healthcare.domain.patient.repository.PatientRepository; import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.*; import org.springframework.http.HttpStatus; import org.springframework.stereotype.Service;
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
      .orElseThrow(()->new ApiException(HttpStatus.NOT_FOUND,"환자 프로필이 없습니다. 건강정보에서 등록하세요."));
  }
  @Transactional(readOnly=true) public PatientResponse get(Long id){
    return PatientResponse.from(repo.findById(id).orElseThrow(()->new ApiException(HttpStatus.NOT_FOUND,"환자를 찾을 수 없습니다.")));
  }
  @Transactional(readOnly=true) public Page<PatientResponse> list(String q, Pageable pageable){
    if(q==null||q.isBlank()) return repo.findAll(pageable).map(PatientResponse::from);
    return repo.findByNameContainingIgnoreCase(q,pageable).map(PatientResponse::from);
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
write('domain/patient/controller/PatientController.java', `package com.healthcare.domain.patient.controller;
import com.healthcare.common.security.UserPrincipal; import com.healthcare.domain.patient.dto.PatientDtos.*;
import com.healthcare.domain.patient.service.PatientService; import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.*; import org.springframework.data.web.PageableDefault;
import org.springframework.security.access.prepost.PreAuthorize; import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;
@RestController @RequestMapping("/api/patients") @RequiredArgsConstructor
public class PatientController {
  private final PatientService service;
  @GetMapping("/me") public PatientResponse me(@AuthenticationPrincipal UserPrincipal me){return service.myProfile(me);}
  @PutMapping("/me") public PatientResponse upsert(@AuthenticationPrincipal UserPrincipal me,@RequestBody UpsertRequest req){return service.upsertMine(me,req);}
  @GetMapping("/{id}") @PreAuthorize("hasAnyRole('DOCTOR','ADMIN')") public PatientResponse get(@PathVariable Long id){return service.get(id);}
  @GetMapping @PreAuthorize("hasAnyRole('DOCTOR','ADMIN')")
  public Page<PatientResponse> list(@RequestParam(required=false) String q,@PageableDefault(size=10) Pageable pageable){return service.list(q,pageable);}
}`);

// DOCTOR + DEPARTMENT
write('domain/doctor/entity/Department.java', `package com.healthcare.domain.doctor.entity;
import jakarta.persistence.*; import lombok.*; import java.time.LocalDateTime;
@Entity @Table(name="departments") @Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class Department {
  @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
  @Column(nullable=false, unique=true) private String name;
  @Column(length=500) private String description;
  private LocalDateTime createdAt; private LocalDateTime updatedAt;
  @PrePersist void c(){createdAt=LocalDateTime.now();updatedAt=createdAt;} @PreUpdate void u(){updatedAt=LocalDateTime.now();}
}`);
write('domain/doctor/entity/Doctor.java', `package com.healthcare.domain.doctor.entity;
import jakarta.persistence.*; import lombok.*; import java.time.LocalDateTime;
@Entity @Table(name="doctors") @Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class Doctor {
  @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
  @Column(nullable=false, unique=true) private Long memberId;
  private String name; private String phone; private String specialty;
  @Column(length=1000) private String bio; private String availableHours;
  private Long departmentId; private String departmentName;
  private LocalDateTime createdAt; private LocalDateTime updatedAt;
  @PrePersist void c(){createdAt=LocalDateTime.now();updatedAt=createdAt;} @PreUpdate void u(){updatedAt=LocalDateTime.now();}
}`);
write('domain/doctor/repository/DepartmentRepository.java', `package com.healthcare.domain.doctor.repository;
import com.healthcare.domain.doctor.entity.Department; import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;
public interface DepartmentRepository extends JpaRepository<Department,Long>{
  Optional<Department> findByName(String name); boolean existsByName(String name);
}`);
write('domain/doctor/repository/DoctorRepository.java', `package com.healthcare.domain.doctor.repository;
import com.healthcare.domain.doctor.entity.Doctor; import org.springframework.data.domain.*; import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;
public interface DoctorRepository extends JpaRepository<Doctor,Long>{
  Optional<Doctor> findByMemberId(Long memberId);
  Page<Doctor> findByNameContainingIgnoreCaseOrSpecialtyContainingIgnoreCase(String n,String s,Pageable p);
  Page<Doctor> findByDepartmentId(Long departmentId, Pageable p);
}`);
write('domain/doctor/dto/DoctorDtos.java', `package com.healthcare.domain.doctor.dto;
import com.healthcare.domain.doctor.entity.*;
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
write('domain/doctor/service/DoctorService.java', `package com.healthcare.domain.doctor.service;
import com.healthcare.common.exception.ApiException; import com.healthcare.common.security.UserPrincipal;
import com.healthcare.domain.doctor.dto.DoctorDtos.*; import com.healthcare.domain.doctor.entity.*;
import com.healthcare.domain.doctor.repository.*; import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.*; import org.springframework.http.HttpStatus; import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
@Service @RequiredArgsConstructor
public class DoctorService {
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
  @Transactional(readOnly=true) public DoctorResponse me(UserPrincipal me){
    return doctorRepo.findByMemberId(me.memberId()).map(DoctorResponse::from)
      .orElseThrow(()->new ApiException(HttpStatus.NOT_FOUND,"의사 프로필이 없습니다."));
  }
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
write('domain/doctor/controller/DoctorController.java', `package com.healthcare.domain.doctor.controller;
import com.healthcare.common.security.UserPrincipal; import com.healthcare.domain.doctor.dto.DoctorDtos.*;
import com.healthcare.domain.doctor.service.DoctorService; import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.*; import org.springframework.data.web.PageableDefault;
import org.springframework.security.access.prepost.PreAuthorize; import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;
@RestController @RequiredArgsConstructor
public class DoctorController {
  private final DoctorService service;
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

console.log('patient + doctor OK');
