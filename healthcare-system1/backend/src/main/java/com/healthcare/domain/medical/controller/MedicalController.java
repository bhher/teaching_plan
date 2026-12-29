package com.healthcare.domain.medical.controller;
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
}