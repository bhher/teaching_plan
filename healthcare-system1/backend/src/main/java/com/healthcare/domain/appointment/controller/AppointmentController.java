package com.healthcare.domain.appointment.controller;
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
}