import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'backend', 'src', 'main', 'java', 'com', 'healthcare');
const write = (rel, content) => {
  const full = path.join(root, rel);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  fs.writeFileSync(full, content.replace(/\n/g, '\r\n'), 'utf8');
  console.log('+', rel);
};

// ===== MEMBER =====
write('domain/member/entity/Member.java', `package com.healthcare.domain.member.entity;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "members")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class Member {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true, length = 120)
    private String email;

    @Column(nullable = false)
    private String password;

    @Column(nullable = false, length = 50)
    private String name;

    @Column(length = 30)
    private String phone;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 20)
    private Role role;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 20)
    private Status status;

    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;

    @PrePersist
    void onCreate() {
        createdAt = LocalDateTime.now();
        updatedAt = createdAt;
        if (status == null) status = Status.ACTIVE;
    }

    @PreUpdate
    void onUpdate() { updatedAt = LocalDateTime.now(); }

    public enum Role { PATIENT, DOCTOR, ADMIN }
    public enum Status { ACTIVE, INACTIVE, BLOCKED }
}
`);

write('domain/member/repository/MemberRepository.java', `package com.healthcare.domain.member.repository;

import com.healthcare.domain.member.entity.Member;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface MemberRepository extends JpaRepository<Member, Long> {
    Optional<Member> findByEmail(String email);
    boolean existsByEmail(String email);
    Page<Member> findByNameContainingIgnoreCaseOrEmailContainingIgnoreCase(String name, String email, Pageable pageable);
}
`);

write('domain/member/dto/AuthDtos.java', `package com.healthcare.domain.member.dto;

import com.healthcare.domain.member.entity.Member;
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
`);

write('domain/member/service/AuthService.java', `package com.healthcare.domain.member.service;

import com.healthcare.common.exception.ApiException;
import com.healthcare.common.security.JwtTokenProvider;
import com.healthcare.common.security.UserPrincipal;
import com.healthcare.domain.member.dto.AuthDtos.*;
import com.healthcare.domain.member.entity.Member;
import com.healthcare.domain.member.repository.MemberRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class AuthService {

    private final MemberRepository memberRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtTokenProvider jwtTokenProvider;

    @Transactional
    public MemberResponse register(RegisterRequest req) {
        if (memberRepository.existsByEmail(req.email())) {
            throw new ApiException(HttpStatus.CONFLICT, "이미 사용 중인 이메일입니다.");
        }
        Member.Role role;
        try {
            role = Member.Role.valueOf(req.role().toUpperCase());
        } catch (Exception e) {
            throw new ApiException(HttpStatus.BAD_REQUEST, "role은 PATIENT 또는 DOCTOR 입니다.");
        }
        if (role == Member.Role.ADMIN) {
            throw new ApiException(HttpStatus.FORBIDDEN, "관리자 계정은 공개 가입할 수 없습니다.");
        }
        Member member = Member.builder()
                .email(req.email())
                .password(passwordEncoder.encode(req.password()))
                .name(req.name())
                .phone(req.phone())
                .role(role)
                .status(Member.Status.ACTIVE)
                .build();
        return MemberResponse.from(memberRepository.save(member));
    }

    @Transactional(readOnly = true)
    public TokenResponse login(LoginRequest req) {
        Member member = memberRepository.findByEmail(req.email())
                .orElseThrow(() -> new ApiException(HttpStatus.UNAUTHORIZED, "이메일 또는 비밀번호가 올바르지 않습니다."));
        if (member.getStatus() != Member.Status.ACTIVE) {
            throw new ApiException(HttpStatus.FORBIDDEN, "비활성 계정입니다.");
        }
        if (!passwordEncoder.matches(req.password(), member.getPassword())) {
            throw new ApiException(HttpStatus.UNAUTHORIZED, "이메일 또는 비밀번호가 올바르지 않습니다.");
        }
        String token = jwtTokenProvider.createToken(
                member.getId(), member.getEmail(), member.getRole().name(), member.getName());
        return new TokenResponse(token, "Bearer", member.getId(), member.getEmail(), member.getName(), member.getRole().name());
    }

    @Transactional(readOnly = true)
    public MemberResponse me(UserPrincipal principal) {
        return MemberResponse.from(memberRepository.findById(principal.memberId())
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "회원을 찾을 수 없습니다.")));
    }

    @Transactional(readOnly = true)
    public Page<MemberResponse> list(String q, Pageable pageable) {
        if (q == null || q.isBlank()) {
            return memberRepository.findAll(pageable).map(MemberResponse::from);
        }
        return memberRepository.findByNameContainingIgnoreCaseOrEmailContainingIgnoreCase(q, q, pageable)
                .map(MemberResponse::from);
    }

    @Transactional
    public MemberResponse updateStatus(Long id, String status) {
        Member member = memberRepository.findById(id)
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "회원을 찾을 수 없습니다."));
        member.setStatus(Member.Status.valueOf(status.toUpperCase()));
        return MemberResponse.from(member);
    }
}
`);

write('domain/member/controller/AuthController.java', `package com.healthcare.domain.member.controller;

import com.healthcare.common.security.UserPrincipal;
import com.healthcare.domain.member.dto.AuthDtos.*;
import com.healthcare.domain.member.service.AuthService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.web.PageableDefault;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class AuthController {

    private final AuthService authService;

    @PostMapping("/register")
    public MemberResponse register(@Valid @RequestBody RegisterRequest request) {
        return authService.register(request);
    }

    @PostMapping("/login")
    public TokenResponse login(@Valid @RequestBody LoginRequest request) {
        return authService.login(request);
    }

    @GetMapping("/me")
    public MemberResponse me(@AuthenticationPrincipal UserPrincipal principal) {
        return authService.me(principal);
    }

    @GetMapping("/members")
    @PreAuthorize("hasRole('ADMIN')")
    public Page<MemberResponse> members(@RequestParam(required = false) String q,
                                        @PageableDefault(size = 10) Pageable pageable) {
        return authService.list(q, pageable);
    }

    @PatchMapping("/members/{id}/status")
    @PreAuthorize("hasRole('ADMIN')")
    public MemberResponse status(@PathVariable Long id, @RequestBody Map<String, String> body) {
        return authService.updateStatus(id, body.get("status"));
    }
}
`);

// ===== PATIENT =====
write('domain/patient/entity/Patient.java', `package com.healthcare.domain.patient.entity;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Entity
@Table(name = "patients")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class Patient {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true)
    private Long memberId;

    private String name;
    private String phone;
    private LocalDate birthDate;
    private String gender;
    private String bloodType;

    @Column(length = 1000)
    private String allergies;

    @Column(length = 2000)
    private String medicalHistory;

    @Column(length = 1000)
    private String medications;

    private String guardianName;
    private String guardianPhone;

    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;

    @PrePersist void c() { createdAt = LocalDateTime.now(); updatedAt = createdAt; }
    @PreUpdate void u() { updatedAt = LocalDateTime.now(); }
}
`);

write('domain/patient/repository/PatientRepository.java', `package com.healthcare.domain.patient.repository;

import com.healthcare.domain.patient.entity.Patient;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface PatientRepository extends JpaRepository<Patient, Long> {
    Optional<Patient> findByMemberId(Long memberId);
    Page<Patient> findByNameContainingIgnoreCase(String name, Pageable pageable);
}
`);

write('domain/patient/dto/PatientDtos.java', `package com.healthcare.domain.patient.dto;

import com.healthcare.domain.patient.entity.Patient;
import java.time.LocalDate;

public class PatientDtos {
    public record UpsertRequest(String name, String phone, LocalDate birthDate, String gender, String bloodType,
                                String allergies, String medicalHistory, String medications,
                                String guardianName, String guardianPhone) {}

    public record PatientResponse(Long id, Long memberId, String name, String phone, LocalDate birthDate,
                                  String gender, String bloodType, String allergies, String medicalHistory,
                                  String medications, String guardianName, String guardianPhone) {
        public static PatientResponse from(Patient p) {
            return new PatientResponse(p.getId(), p.getMemberId(), p.getName(), p.getPhone(), p.getBirthDate(),
                    p.getGender(), p.getBloodType(), p.getAllergies(), p.getMedicalHistory(),
                    p.getMedications(), p.getGuardianName(), p.getGuardianPhone());
        }
    }
}
`);

write('domain/patient/service/PatientService.java', `package com.healthcare.domain.patient.service;

import com.healthcare.common.exception.ApiException;
import com.healthcare.common.security.UserPrincipal;
import com.healthcare.domain.patient.dto.PatientDtos.*;
import com.healthcare.domain.patient.entity.Patient;
import com.healthcare.domain.patient.repository.PatientRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class PatientService {

    private final PatientRepository repo;

    @Transactional
    public PatientResponse upsertMine(UserPrincipal me, UpsertRequest req) {
        Patient p = repo.findByMemberId(me.memberId()).orElse(Patient.builder().memberId(me.memberId()).build());
        apply(p, req);
        if (p.getName() == null || p.getName().isBlank()) p.setName(me.name());
        return PatientResponse.from(repo.save(p));
    }

    @Transactional(readOnly = true)
    public PatientResponse myProfile(UserPrincipal me) {
        return repo.findByMemberId(me.memberId()).map(PatientResponse::from)
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "환자 프로필이 없습니다. 건강정보에서 먼저 등록하세요."));
    }

    @Transactional(readOnly = true)
    public PatientResponse get(Long id) {
        return PatientResponse.from(repo.findById(id)
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "환자를 찾을 수 없습니다.")));
    }

    @Transactional(readOnly = true)
    public Page<PatientResponse> list(String q, Pageable pageable) {
        if (q == null || q.isBlank()) return repo.findAll(pageable).map(PatientResponse::from);
        return repo.findByNameContainingIgnoreCase(q, pageable).map(PatientResponse::from);
    }

    private void apply(Patient p, UpsertRequest req) {
        if (req.name() != null) p.setName(req.name());
        if (req.phone() != null) p.setPhone(req.phone());
        if (req.birthDate() != null) p.setBirthDate(req.birthDate());
        if (req.gender() != null) p.setGender(req.gender());
        if (req.bloodType() != null) p.setBloodType(req.bloodType());
        if (req.allergies() != null) p.setAllergies(req.allergies());
        if (req.medicalHistory() != null) p.setMedicalHistory(req.medicalHistory());
        if (req.medications() != null) p.setMedications(req.medications());
        if (req.guardianName() != null) p.setGuardianName(req.guardianName());
        if (req.guardianPhone() != null) p.setGuardianPhone(req.guardianPhone());
    }
}
`);

write('domain/patient/controller/PatientController.java', `package com.healthcare.domain.patient.controller;

import com.healthcare.common.security.UserPrincipal;
import com.healthcare.domain.patient.dto.PatientDtos.*;
import com.healthcare.domain.patient.service.PatientService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.web.PageableDefault;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/patients")
@RequiredArgsConstructor
public class PatientController {

    private final PatientService service;

    @GetMapping("/me")
    public PatientResponse me(@AuthenticationPrincipal UserPrincipal me) {
        return service.myProfile(me);
    }

    @PutMapping("/me")
    public PatientResponse upsert(@AuthenticationPrincipal UserPrincipal me, @RequestBody UpsertRequest req) {
        return service.upsertMine(me, req);
    }

    @GetMapping("/{id}")
    @PreAuthorize("hasAnyRole('DOCTOR','ADMIN')")
    public PatientResponse get(@PathVariable Long id) {
        return service.get(id);
    }

    @GetMapping
    @PreAuthorize("hasAnyRole('DOCTOR','ADMIN')")
    public Page<PatientResponse> list(@RequestParam(required = false) String q,
                                      @PageableDefault(size = 10) Pageable pageable) {
        return service.list(q, pageable);
    }
}
`);

console.log('member + patient done');
