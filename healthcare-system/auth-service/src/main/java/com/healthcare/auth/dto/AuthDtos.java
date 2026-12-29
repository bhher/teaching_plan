package com.healthcare.auth.dto;

import com.healthcare.auth.entity.Member;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public class AuthDtos {
    public record RegisterRequest(
            @Email @NotBlank String email,
            @NotBlank @Size(min = 8, max = 64) String password,
            @NotBlank String name,
            String phone,
            @NotBlank String role
    ) {}

    public record LoginRequest(@Email @NotBlank String email, @NotBlank String password) {}

    public record TokenResponse(String accessToken, String tokenType, Long memberId, String email, String name, String role) {}

    public record MemberResponse(Long id, String email, String name, String phone, String role, String status) {
        public static MemberResponse from(Member m) {
            return new MemberResponse(m.getId(), m.getEmail(), m.getName(), m.getPhone(),
                    m.getRole().name(), m.getStatus().name());
        }
    }
}
