package com.healthcare.auth.config;

import com.healthcare.auth.entity.Member;
import com.healthcare.auth.repository.MemberRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
public class DataSeeder implements CommandLineRunner {

    private final MemberRepository memberRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) {
        seed("admin@hospital.com", "admin123!", "시스템관리자", "010-0000-0001", Member.Role.ADMIN);
        seed("doctor@hospital.com", "doctor123!", "김의사", "010-0000-0002", Member.Role.DOCTOR);
        seed("patient@hospital.com", "patient123!", "이환자", "010-0000-0003", Member.Role.PATIENT);
    }

    private void seed(String email, String rawPw, String name, String phone, Member.Role role) {
        if (memberRepository.existsByEmail(email)) return;
        memberRepository.save(Member.builder()
                .email(email)
                .password(passwordEncoder.encode(rawPw))
                .name(name)
                .phone(phone)
                .role(role)
                .status(Member.MemberStatus.ACTIVE)
                .build());
    }
}
