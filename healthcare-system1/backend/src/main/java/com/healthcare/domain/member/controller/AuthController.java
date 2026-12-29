package com.healthcare.domain.member.controller;

import com.healthcare.common.security.UserPrincipal;
import com.healthcare.domain.member.dto.AuthDtos.*;
import com.healthcare.domain.member.service.AuthService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.*;
import org.springframework.data.web.PageableDefault;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;
import java.util.Map;

@RestController @RequestMapping("/api/auth") @RequiredArgsConstructor
public class AuthController {
    private final AuthService authService;

    @PostMapping("/register") public MemberResponse register(@Valid @RequestBody RegisterRequest request) { return authService.register(request); }
    @PostMapping("/login") public TokenResponse login(@Valid @RequestBody LoginRequest request) { return authService.login(request); }
    @GetMapping("/me") public MemberResponse me(@AuthenticationPrincipal UserPrincipal principal) { return authService.me(principal); }
    @GetMapping("/members") @PreAuthorize("hasRole('ADMIN')")
    public Page<MemberResponse> members(@RequestParam(required=false) String q, @PageableDefault(size=10) Pageable pageable) { return authService.list(q, pageable); }
    @PatchMapping("/members/{id}/status") @PreAuthorize("hasRole('ADMIN')")
    public MemberResponse status(@PathVariable Long id, @RequestBody Map<String,String> body) { return authService.updateStatus(id, body.get("status")); }
}
