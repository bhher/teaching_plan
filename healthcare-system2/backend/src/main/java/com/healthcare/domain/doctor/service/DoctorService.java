package com.healthcare.domain.doctor.service;

import com.healthcare.common.exception.ApiException;
import com.healthcare.common.security.UserPrincipal;
import com.healthcare.common.service.FileStorageService;
import com.healthcare.domain.doctor.dto.DoctorDtos.*;
import com.healthcare.domain.doctor.entity.*;
import com.healthcare.domain.doctor.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.*;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

@Service
@RequiredArgsConstructor
public class DoctorService {
  private final DoctorRepository doctorRepo;
  private final DepartmentRepository deptRepo;
  private final FileStorageService fileStorageService;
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
  /** 의사 사진 업로드 (관리자 또는 본인 의사) */
  @Transactional
  public DoctorResponse uploadPhoto(Long doctorId, MultipartFile file, UserPrincipal me) {
    Doctor d = doctorRepo.findById(doctorId)
        .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "의사를 찾을 수 없습니다."));
    boolean isOwner = "DOCTOR".equals(me.role()) && me.memberId().equals(d.getMemberId());
    boolean isAdmin = "ADMIN".equals(me.role());
    if (!isOwner && !isAdmin) {
      throw new ApiException(HttpStatus.FORBIDDEN, "사진 업로드 권한이 없습니다.");
    }
    String url = fileStorageService.storeDoctorPhoto(doctorId, file);
    d.setPhotoUrl(url);
    return DoctorResponse.from(d);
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
}