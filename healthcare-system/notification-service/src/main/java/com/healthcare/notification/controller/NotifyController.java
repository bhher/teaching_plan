package com.healthcare.notification.controller;
import com.healthcare.notification.dto.NotifyDtos.*;import com.healthcare.notification.security.UserPrincipal;
import com.healthcare.notification.service.NotifyService;import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.*;import org.springframework.data.web.PageableDefault;
import org.springframework.security.access.prepost.PreAuthorize;import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;
@RestController @RequiredArgsConstructor
public class NotifyController {
  private final NotifyService service;
  @PostMapping("/api/notifications/internal") public NotificationResponse internal(@RequestBody CreateNotification req){return service.createInternal(req);}
  @GetMapping("/api/notifications/me") public Page<NotificationResponse> mine(@AuthenticationPrincipal UserPrincipal me,@PageableDefault(size=20) Pageable p){return service.mine(me,p);}
  @PatchMapping("/api/notifications/{id}/read") public NotificationResponse read(@PathVariable Long id,@AuthenticationPrincipal UserPrincipal me){return service.markRead(id,me);}
  @GetMapping("/api/notices/public") public java.util.List<NoticeResponse> publicNotices(){return service.publicNotices();}
  @GetMapping("/api/notices") @PreAuthorize("hasRole('ADMIN')") public java.util.List<NoticeResponse> all(){return service.allNotices();}
  @PostMapping("/api/notices") @PreAuthorize("hasRole('ADMIN')") public NoticeResponse create(@RequestBody NoticeRequest req){return service.createNotice(req);}
  @PutMapping("/api/notices/{id}") @PreAuthorize("hasRole('ADMIN')") public NoticeResponse update(@PathVariable Long id,@RequestBody NoticeRequest req){return service.updateNotice(id,req);}
}