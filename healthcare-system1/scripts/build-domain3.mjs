import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const JAVA = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'backend', 'src', 'main', 'java', 'com', 'healthcare');
const write = (rel, content) => {
  const full = path.join(JAVA, rel);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  fs.writeFileSync(full, content.replace(/\n/g, '\r\n'), 'utf8');
};

// APPOINTMENT
write('domain/appointment/entity/Appointment.java', `package com.healthcare.domain.appointment.entity;
import jakarta.persistence.*; import lombok.*; import java.time.*;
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
write('domain/appointment/repository/AppointmentRepository.java', `package com.healthcare.domain.appointment.repository;
import com.healthcare.domain.appointment.entity.Appointment; import org.springframework.data.domain.*; import org.springframework.data.jpa.repository.JpaRepository;
import java.time.LocalDate;
public interface AppointmentRepository extends JpaRepository<Appointment,Long>{
  Page<Appointment> findByPatientMemberId(Long id, Pageable p);
  Page<Appointment> findByDoctorMemberId(Long id, Pageable p);
  Page<Appointment> findByStatus(Appointment.Status status, Pageable p);
  long countByAppointmentDate(LocalDate date);
  long countByStatus(Appointment.Status status);
}`);
write('domain/appointment/dto/AppointmentDtos.java', `package com.healthcare.domain.appointment.dto;
import com.healthcare.domain.appointment.entity.Appointment; import java.time.*;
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
write('domain/appointment/service/AppointmentService.java', `package com.healthcare.domain.appointment.service;
import com.healthcare.common.exception.ApiException; import com.healthcare.common.security.UserPrincipal;
import com.healthcare.domain.appointment.dto.AppointmentDtos.*; import com.healthcare.domain.appointment.entity.Appointment;
import com.healthcare.domain.appointment.repository.AppointmentRepository;
import com.healthcare.domain.notification.service.NotifyService; import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.*; import org.springframework.http.HttpStatus; import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional; import java.time.LocalDate;
@Service @RequiredArgsConstructor
public class AppointmentService {
  private final AppointmentRepository repo; private final NotifyService notifyService;
  @Transactional public AppointmentResponse create(UserPrincipal me, CreateRequest req){
    Appointment a=Appointment.builder().patientMemberId(me.memberId()).patientId(req.patientId())
      .patientName(req.patientName()!=null?req.patientName():me.name())
      .doctorId(req.doctorId()).doctorMemberId(req.doctorMemberId()).doctorName(req.doctorName())
      .departmentId(req.departmentId()).departmentName(req.departmentName())
      .appointmentDate(req.appointmentDate()).appointmentTime(req.appointmentTime()).reason(req.reason())
      .status(Appointment.Status.REQUESTED).build();
    Appointment saved=repo.save(a);
    notifyService.create(me.memberId(),"예약 신청","진료 예약이 신청되었습니다: "+saved.getAppointmentDate()+" "+saved.getAppointmentTime(),"APPOINTMENT");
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
    notifyService.create(a.getPatientMemberId(),"예약 상태 변경","예약 상태가 "+st+" 로 변경되었습니다.","APPOINTMENT");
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
}`);
write('domain/appointment/controller/AppointmentController.java', `package com.healthcare.domain.appointment.controller;
import com.healthcare.common.security.UserPrincipal; import com.healthcare.domain.appointment.dto.AppointmentDtos.*;
import com.healthcare.domain.appointment.service.AppointmentService; import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.*; import org.springframework.data.web.PageableDefault;
import org.springframework.security.access.prepost.PreAuthorize; import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;
@RestController @RequestMapping("/api/appointments") @RequiredArgsConstructor
public class AppointmentController {
  private final AppointmentService service;
  @PostMapping @PreAuthorize("hasRole('PATIENT')") public AppointmentResponse create(@AuthenticationPrincipal UserPrincipal me,@RequestBody CreateRequest req){return service.create(me,req);}
  @GetMapping("/me") public Page<AppointmentResponse> mine(@AuthenticationPrincipal UserPrincipal me,@PageableDefault(size=10) Pageable p){return service.mine(me,p);}
  @GetMapping @PreAuthorize("hasRole('ADMIN')") public Page<AppointmentResponse> all(@RequestParam(required=false) String status,@PageableDefault(size=10) Pageable p){return service.all(status,p);}
  @GetMapping("/{id}") public AppointmentResponse get(@PathVariable Long id){return service.get(id);}
  @PatchMapping("/{id}/status") public AppointmentResponse status(@PathVariable Long id,@AuthenticationPrincipal UserPrincipal me,@RequestBody StatusRequest req){return service.updateStatus(id,me,req);}
  @GetMapping("/stats") @PreAuthorize("hasAnyRole('ADMIN','DOCTOR')") public StatsResponse stats(){return service.stats();}
}`);

// MEDICAL
write('domain/medical/entity/MedicalRecord.java', `package com.healthcare.domain.medical.entity;
import jakarta.persistence.*; import lombok.*; import java.time.*;
@Entity @Table(name="medical_records") @Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class MedicalRecord {
  @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
  private Long appointmentId; private Long patientMemberId; private Long patientId; private String patientName;
  private Long doctorMemberId; private Long doctorId; private String doctorName;
  private LocalDate visitDate; @Column(length=1000) private String diagnosis; @Column(length=2000) private String opinion;
  private LocalDateTime createdAt; private LocalDateTime updatedAt;
  @PrePersist void c(){createdAt=LocalDateTime.now();updatedAt=createdAt;} @PreUpdate void u(){updatedAt=LocalDateTime.now();}
}`);
write('domain/medical/entity/Prescription.java', `package com.healthcare.domain.medical.entity;
import jakarta.persistence.*; import lombok.*; import java.time.*; import java.util.*;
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
write('domain/medical/entity/PrescriptionItem.java', `package com.healthcare.domain.medical.entity;
import jakarta.persistence.*; import lombok.*;
@Entity @Table(name="prescription_items") @Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class PrescriptionItem {
  @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
  @ManyToOne(fetch=FetchType.LAZY) @JoinColumn(name="prescription_id") private Prescription prescription;
  private String medicineName; private String dosage; private String frequency; private String durationDays;
}`);
write('domain/medical/entity/TestResult.java', `package com.healthcare.domain.medical.entity;
import jakarta.persistence.*; import lombok.*; import java.time.*;
@Entity @Table(name="test_results") @Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class TestResult {
  @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
  private Long patientMemberId; private Long doctorMemberId; private String testName; private LocalDate testDate;
  private String resultValue; private String referenceRange; @Column(length=1000) private String notes;
  private LocalDateTime createdAt; private LocalDateTime updatedAt;
  @PrePersist void c(){createdAt=LocalDateTime.now();updatedAt=createdAt;} @PreUpdate void u(){updatedAt=LocalDateTime.now();}
}`);
write('domain/medical/repository/MedicalRecordRepository.java', `package com.healthcare.domain.medical.repository;
import com.healthcare.domain.medical.entity.MedicalRecord; import org.springframework.data.domain.*; import org.springframework.data.jpa.repository.JpaRepository;
public interface MedicalRecordRepository extends JpaRepository<MedicalRecord,Long>{
  Page<MedicalRecord> findByPatientMemberId(Long id, Pageable p);
  Page<MedicalRecord> findByDoctorMemberId(Long id, Pageable p);
}`);
write('domain/medical/repository/PrescriptionRepository.java', `package com.healthcare.domain.medical.repository;
import com.healthcare.domain.medical.entity.Prescription; import org.springframework.data.domain.*; import org.springframework.data.jpa.repository.JpaRepository;
public interface PrescriptionRepository extends JpaRepository<Prescription,Long>{
  Page<Prescription> findByPatientMemberId(Long id, Pageable p);
}`);
write('domain/medical/repository/TestResultRepository.java', `package com.healthcare.domain.medical.repository;
import com.healthcare.domain.medical.entity.TestResult; import org.springframework.data.domain.*; import org.springframework.data.jpa.repository.JpaRepository;
public interface TestResultRepository extends JpaRepository<TestResult,Long>{
  Page<TestResult> findByPatientMemberId(Long id, Pageable p);
}`);
write('domain/medical/dto/MedicalDtos.java', `package com.healthcare.domain.medical.dto;
import com.healthcare.domain.medical.entity.*; import java.time.LocalDate; import java.util.List;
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
write('domain/medical/service/MedicalService.java', `package com.healthcare.domain.medical.service;
import com.healthcare.common.exception.ApiException; import com.healthcare.common.security.UserPrincipal;
import com.healthcare.domain.medical.dto.MedicalDtos.*; import com.healthcare.domain.medical.entity.*;
import com.healthcare.domain.medical.repository.*; import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.*; import org.springframework.http.HttpStatus; import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
@Service @RequiredArgsConstructor
public class MedicalService {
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
    if(req.items()!=null){for(var i:req.items()){p.getItems().add(PrescriptionItem.builder().prescription(p).medicineName(i.medicineName()).dosage(i.dosage()).frequency(i.frequency()).durationDays(i.durationDays()).build());}}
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
write('domain/medical/controller/MedicalController.java', `package com.healthcare.domain.medical.controller;
import com.healthcare.common.security.UserPrincipal; import com.healthcare.domain.medical.dto.MedicalDtos.*;
import com.healthcare.domain.medical.service.MedicalService; import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.*; import org.springframework.data.web.PageableDefault;
import org.springframework.security.access.prepost.PreAuthorize; import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;
@RestController @RequiredArgsConstructor
public class MedicalController {
  private final MedicalService service;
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

// NOTIFICATION
write('domain/notification/entity/Notification.java', `package com.healthcare.domain.notification.entity;
import jakarta.persistence.*; import lombok.*; import java.time.LocalDateTime;
@Entity @Table(name="notifications") @Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class Notification {
  @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
  private Long memberId; private String title; @Column(length=1000) private String message; private String type;
  private boolean readFlag; private LocalDateTime createdAt;
  @PrePersist void c(){createdAt=LocalDateTime.now();}
}`);
write('domain/notification/entity/Notice.java', `package com.healthcare.domain.notification.entity;
import jakarta.persistence.*; import lombok.*; import java.time.LocalDateTime;
@Entity @Table(name="notices") @Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class Notice {
  @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
  private String title; @Column(length=4000) private String content; private boolean published;
  private LocalDateTime createdAt; private LocalDateTime updatedAt;
  @PrePersist void c(){createdAt=LocalDateTime.now();updatedAt=createdAt;} @PreUpdate void u(){updatedAt=LocalDateTime.now();}
}`);
write('domain/notification/repository/NotificationRepository.java', `package com.healthcare.domain.notification.repository;
import com.healthcare.domain.notification.entity.Notification; import org.springframework.data.domain.*; import org.springframework.data.jpa.repository.JpaRepository;
public interface NotificationRepository extends JpaRepository<Notification,Long>{
  Page<Notification> findByMemberIdOrderByCreatedAtDesc(Long memberId, Pageable p);
}`);
write('domain/notification/repository/NoticeRepository.java', `package com.healthcare.domain.notification.repository;
import com.healthcare.domain.notification.entity.Notice; import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
public interface NoticeRepository extends JpaRepository<Notice,Long>{
  List<Notice> findByPublishedTrueOrderByCreatedAtDesc();
}`);
write('domain/notification/dto/NotifyDtos.java', `package com.healthcare.domain.notification.dto;
import com.healthcare.domain.notification.entity.*;
public class NotifyDtos {
  public record NotificationResponse(Long id,Long memberId,String title,String message,String type,boolean readFlag,String createdAt){
    public static NotificationResponse from(Notification n){return new NotificationResponse(n.getId(),n.getMemberId(),n.getTitle(),n.getMessage(),n.getType(),n.isReadFlag(),n.getCreatedAt().toString());}
  }
  public record NoticeRequest(String title,String content,Boolean published){}
  public record NoticeResponse(Long id,String title,String content,boolean published,String createdAt){
    public static NoticeResponse from(Notice n){return new NoticeResponse(n.getId(),n.getTitle(),n.getContent(),n.isPublished(),n.getCreatedAt().toString());}
  }
}`);
write('domain/notification/service/NotifyService.java', `package com.healthcare.domain.notification.service;
import com.healthcare.common.exception.ApiException; import com.healthcare.common.security.UserPrincipal;
import com.healthcare.domain.notification.dto.NotifyDtos.*; import com.healthcare.domain.notification.entity.*;
import com.healthcare.domain.notification.repository.*; import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.*; import org.springframework.http.HttpStatus; import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
@Service @RequiredArgsConstructor
public class NotifyService {
  private final NotificationRepository notiRepo; private final NoticeRepository noticeRepo;
  @Transactional public NotificationResponse create(Long memberId,String title,String message,String type){
    return NotificationResponse.from(notiRepo.save(Notification.builder().memberId(memberId).title(title).message(message).type(type).readFlag(false).build()));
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
write('domain/notification/controller/NotifyController.java', `package com.healthcare.domain.notification.controller;
import com.healthcare.common.security.UserPrincipal; import com.healthcare.domain.notification.dto.NotifyDtos.*;
import com.healthcare.domain.notification.service.NotifyService; import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.*; import org.springframework.data.web.PageableDefault;
import org.springframework.security.access.prepost.PreAuthorize; import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;
@RestController @RequiredArgsConstructor
public class NotifyController {
  private final NotifyService service;
  @GetMapping("/api/notifications/me") public Page<NotificationResponse> mine(@AuthenticationPrincipal UserPrincipal me,@PageableDefault(size=20) Pageable p){return service.mine(me,p);}
  @PatchMapping("/api/notifications/{id}/read") public NotificationResponse read(@PathVariable Long id,@AuthenticationPrincipal UserPrincipal me){return service.markRead(id,me);}
  @GetMapping("/api/notices/public") public java.util.List<NoticeResponse> publicNotices(){return service.publicNotices();}
  @GetMapping("/api/notices") @PreAuthorize("hasRole('ADMIN')") public java.util.List<NoticeResponse> all(){return service.allNotices();}
  @PostMapping("/api/notices") @PreAuthorize("hasRole('ADMIN')") public NoticeResponse create(@RequestBody NoticeRequest req){return service.createNotice(req);}
  @PutMapping("/api/notices/{id}") @PreAuthorize("hasRole('ADMIN')") public NoticeResponse update(@PathVariable Long id,@RequestBody NoticeRequest req){return service.updateNotice(id,req);}
}`);

// SEEDER - 데모 계정
write('common/config/DataSeeder.java', `package com.healthcare.common.config;

import com.healthcare.domain.doctor.entity.*;
import com.healthcare.domain.doctor.repository.*;
import com.healthcare.domain.member.entity.Member;
import com.healthcare.domain.member.repository.MemberRepository;
import com.healthcare.domain.notification.entity.Notice;
import com.healthcare.domain.notification.repository.NoticeRepository;
import com.healthcare.domain.patient.entity.Patient;
import com.healthcare.domain.patient.repository.PatientRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;
import java.time.LocalDate;

/** 서버 시작 시 데모 데이터 자동 등록 (이미 있으면 건너뜀) */
@Component
@RequiredArgsConstructor
public class DataSeeder implements CommandLineRunner {

    private final MemberRepository memberRepository;
    private final PatientRepository patientRepository;
    private final DoctorRepository doctorRepository;
    private final DepartmentRepository departmentRepository;
    private final NoticeRepository noticeRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) {
        Member admin = seedMember("admin@hospital.com", "admin123!", "시스템관리자", "010-0000-0001", Member.Role.ADMIN);
        Member doctor = seedMember("doctor@hospital.com", "doctor123!", "김의사", "010-0000-0002", Member.Role.DOCTOR);
        Member patient = seedMember("patient@hospital.com", "patient123!", "이환자", "010-0000-0003", Member.Role.PATIENT);

        Department internal = departmentRepository.findByName("내과")
                .orElseGet(() -> departmentRepository.save(Department.builder().name("내과").description("일반 내과 진료").build()));
        departmentRepository.findByName("외과")
                .orElseGet(() -> departmentRepository.save(Department.builder().name("외과").description("일반 외과 진료").build()));
        departmentRepository.findByName("소아과")
                .orElseGet(() -> departmentRepository.save(Department.builder().name("소아과").description("소아 진료").build()));

        if (doctorRepository.findByMemberId(doctor.getId()).isEmpty()) {
            doctorRepository.save(Doctor.builder()
                    .memberId(doctor.getId()).name(doctor.getName()).phone(doctor.getPhone())
                    .specialty("소화기내과").bio("소화기 질환 전문의").availableHours("09:00-17:00")
                    .departmentId(internal.getId()).departmentName(internal.getName()).build());
        }

        if (patientRepository.findByMemberId(patient.getId()).isEmpty()) {
            patientRepository.save(Patient.builder()
                    .memberId(patient.getId()).name(patient.getName()).phone(patient.getPhone())
                    .birthDate(LocalDate.of(1990, 5, 12)).gender("F").bloodType("A+")
                    .allergies("페니실린").medicalHistory("고혈압 가족력").medications("없음")
                    .guardianName("이보호").guardianPhone("010-1111-2222").build());
        }

        if (noticeRepository.count() == 0) {
            noticeRepository.save(Notice.builder()
                    .title("병원 시스템 오픈 안내")
                    .content("환자 중심 종합 의료 관리 시스템(단일 서버 버전)이 오픈되었습니다.")
                    .published(true).build());
        }

        // admin 변수 미사용 경고 방지용 (시드만 수행)
        if (admin.getId() == null) { /* no-op */ }
    }

    private Member seedMember(String email, String rawPw, String name, String phone, Member.Role role) {
        return memberRepository.findByEmail(email).orElseGet(() ->
                memberRepository.save(Member.builder()
                        .email(email).password(passwordEncoder.encode(rawPw))
                        .name(name).phone(phone).role(role).status(Member.Status.ACTIVE).build()));
    }
}
`);

console.log('appointment + medical + notification + seeder OK');
