package com.healthcare.common.security;
public record UserPrincipal(Long memberId, String email, String name, String role) {}
