package com.healthcare.doctor.security;
public record UserPrincipal(Long memberId, String email, String name, String role) {}