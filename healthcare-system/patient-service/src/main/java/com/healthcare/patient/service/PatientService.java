package com.healthcare.patient.service;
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
}