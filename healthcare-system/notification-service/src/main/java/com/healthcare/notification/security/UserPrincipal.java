package com.healthcare.notification.security;
public record UserPrincipal(Long memberId,String email,String name,String role){}