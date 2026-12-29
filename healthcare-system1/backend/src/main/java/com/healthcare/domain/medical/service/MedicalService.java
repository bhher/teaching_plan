package com.healthcare.domain.medical.service;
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
}