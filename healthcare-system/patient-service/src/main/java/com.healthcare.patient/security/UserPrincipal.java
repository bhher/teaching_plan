package com.healthcare.patient.security;
public record UserPrincipal(Long memberId, String email, String name, String role) {}