package com.healthcare.medical.security;
public record UserPrincipal(Long memberId,String email,String name,String role){}