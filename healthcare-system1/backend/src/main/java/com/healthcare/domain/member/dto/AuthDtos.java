package com.healthcare.domain.member.dto;
import com.healthcare.domain.member.entity.Member;
import jakarta.validation.constraints.*;
public class AuthDtos {
    public record RegisterRequest(@Email @NotBlank String email, @NotBlank @Size(min=8,max=64) String password,
                                  @NotBlank String name, String phone, @NotBlank String role) {}
    public record LoginRequest(@Email @NotBlank String email, @NotBlank String password) {}
    public record TokenResponse(String accessToken, String tokenType, Long memberId, String email, String name, String role) {}
    public record MemberResponse(Long id, String email, String name, String phone, String role, String status) {
        public static MemberResponse from(Member m) {
            return new MemberResponse(m.getId(), m.getEmail(), m.getName(), m.getPhone(), m.getRole().name(), m.getStatus().name());
        }
    }
}
