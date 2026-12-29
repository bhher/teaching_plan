package com.healthcare.domain.doctor.controller;

import com.healthcare.common.security.UserPrincipal;
import com.healthcare.domain.doctor.dto.DoctorDtos.*;
import com.healthcare.domain.doctor.service.DoctorService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.*;
import org.springframework.data.web.PageableDefault;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

@RestController
@RequiredArgsConstructor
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

  /** 의사 사진 업로드: form-data 필드명 file */
  @PostMapping("/api/doctors/{id}/photo")
  @PreAuthorize("hasAnyRole('ADMIN','DOCTOR')")
  public DoctorResponse uploadPhoto(@PathVariable Long id,
                                    @RequestParam("file") MultipartFile file,
                                    @AuthenticationPrincipal UserPrincipal me) {
    return service.uploadPhoto(id, file, me);
  }
}