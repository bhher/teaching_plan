package com.healthcare.domain.member.service;

import com.healthcare.common.exception.ApiException;
import com.healthcare.common.security.*;
import com.healthcare.domain.member.dto.AuthDtos.*;
import com.healthcare.domain.member.entity.Member;
import com.healthcare.domain.member.repository.MemberRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.*;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service @RequiredArgsConstructor
public class AuthService {
    private final MemberRepository memberRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtTokenProvider jwtTokenProvider;

    @Transactional
    public MemberResponse register(RegisterRequest req) {
        if (memberRepository.existsByEmail(req.email())) throw new ApiException(HttpStatus.CONFLICT, "이미 사용 중인 이메일입니다.");
        Member.Role role;
        try { role = Member.Role.valueOf(req.role().toUpperCase()); }
        catch (Exception e) { throw new ApiException(HttpStatus.BAD_REQUEST, "role은 PATIENT 또는 DOCTOR 입니다."); }
        if (role == Member.Role.ADMIN) throw new ApiException(HttpStatus.FORBIDDEN, "관리자 계정은 공개 가입할 수 없습니다.");
        Member member = Member.builder().email(req.email()).password(passwordEncoder.encode(req.password()))
                .name(req.name()).phone(req.phone()).role(role).status(Member.Status.ACTIVE).build();
        return MemberResponse.from(memberRepository.save(member));
    }

    @Transactional(readOnly = true)
    public TokenResponse login(LoginRequest req) {
        Member member = memberRepository.findByEmail(req.email())
                .orElseThrow(() -> new ApiException(HttpStatus.UNAUTHORIZED, "이메일 또는 비밀번호가 올바르지 않습니다."));
        if (member.getStatus() != Member.Status.ACTIVE) throw new ApiException(HttpStatus.FORBIDDEN, "비활성 계정입니다.");
        if (!passwordEncoder.matches(req.password(), member.getPassword()))
            throw new ApiException(HttpStatus.UNAUTHORIZED, "이메일 또는 비밀번호가 올바르지 않습니다.");
        String token = jwtTokenProvider.createToken(member.getId(), member.getEmail(), member.getRole().name(), member.getName());
        return new TokenResponse(token, "Bearer", member.getId(), member.getEmail(), member.getName(), member.getRole().name());
    }

    @Transactional(readOnly = true)
    public MemberResponse me(UserPrincipal principal) {
        return MemberResponse.from(memberRepository.findById(principal.memberId())
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "회원을 찾을 수 없습니다.")));
    }

    @Transactional(readOnly = true)
    public Page<MemberResponse> list(String q, Pageable pageable) {
        if (q == null || q.isBlank()) return memberRepository.findAll(pageable).map(MemberResponse::from);
        return memberRepository.findByNameContainingIgnoreCaseOrEmailContainingIgnoreCase(q, q, pageable).map(MemberResponse::from);
    }

    @Transactional
    public MemberResponse updateStatus(Long id, String status) {
        Member member = memberRepository.findById(id).orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "회원을 찾을 수 없습니다."));
        member.setStatus(Member.Status.valueOf(status.toUpperCase()));
        return MemberResponse.from(member);
    }
}
