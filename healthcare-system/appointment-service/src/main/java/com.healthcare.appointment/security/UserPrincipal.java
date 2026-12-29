package com.healthcare.appointment.security;
public record UserPrincipal(Long memberId,String email,String name,String role){}