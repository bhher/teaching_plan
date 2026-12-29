package com.healthcare.domain.patient.controller;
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
}