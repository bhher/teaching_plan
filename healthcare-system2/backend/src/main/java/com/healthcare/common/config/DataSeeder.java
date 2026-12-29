package com.healthcare.common.config;

import com.healthcare.domain.doctor.entity.*;
import com.healthcare.domain.doctor.repository.*;
import com.healthcare.domain.member.entity.Member;
import com.healthcare.domain.member.repository.MemberRepository;
import com.healthcare.domain.notification.entity.Notice;
import com.healthcare.domain.notification.repository.NoticeRepository;
import com.healthcare.domain.patient.entity.Patient;
import com.healthcare.domain.patient.repository.PatientRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;
import java.time.LocalDate;

/** 서버 시작 시 데모 데이터 자동 등록 (이미 있으면 건너뜀) */
@Component
@RequiredArgsConstructor
public class DataSeeder implements CommandLineRunner {

    private final MemberRepository memberRepository;
    private final PatientRepository patientRepository;
    private final DoctorRepository doctorRepository;
    private final DepartmentRepository departmentRepository;
    private final NoticeRepository noticeRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) {
        Member admin = seedMember("admin@hospital.com", "admin123!", "시스템관리자", "010-0000-0001", Member.Role.ADMIN);
        Member doctor = seedMember("doctor@hospital.com", "doctor123!", "김의사", "010-0000-0002", Member.Role.DOCTOR);
        Member patient = seedMember("patient@hospital.com", "patient123!", "이환자", "010-0000-0003", Member.Role.PATIENT);

        Department internal = departmentRepository.findByName("내과")
                .orElseGet(() -> departmentRepository.save(Department.builder().name("내과").description("일반 내과 진료").build()));
        departmentRepository.findByName("외과")
                .orElseGet(() -> departmentRepository.save(Department.builder().name("외과").description("일반 외과 진료").build()));
        departmentRepository.findByName("소아과")
                .orElseGet(() -> departmentRepository.save(Department.builder().name("소아과").description("소아 진료").build()));

        if (doctorRepository.findByMemberId(doctor.getId()).isEmpty()) {
            doctorRepository.save(Doctor.builder()
                    .memberId(doctor.getId()).name(doctor.getName()).phone(doctor.getPhone())
                    .specialty("소화기내과").bio("소화기 질환 전문의").availableHours("09:00-17:00")
                    .departmentId(internal.getId()).departmentName(internal.getName()).build());
        }

        if (patientRepository.findByMemberId(patient.getId()).isEmpty()) {
            patientRepository.save(Patient.builder()
                    .memberId(patient.getId()).name(patient.getName()).phone(patient.getPhone())
                    .birthDate(LocalDate.of(1990, 5, 12)).gender("F").bloodType("A+")
                    .allergies("페니실린").medicalHistory("고혈압 가족력").medications("없음")
                    .guardianName("이보호").guardianPhone("010-1111-2222").build());
        }

        if (noticeRepository.count() == 0) {
            noticeRepository.save(Notice.builder()
                    .title("병원 시스템 오픈 안내")
                    .content("환자 중심 종합 의료 관리 시스템(단일 서버 버전)이 오픈되었습니다.")
                    .published(true).build());
        }

        // admin 변수 미사용 경고 방지용 (시드만 수행)
        if (admin.getId() == null) { /* no-op */ }
    }

    private Member seedMember(String email, String rawPw, String name, String phone, Member.Role role) {
        return memberRepository.findByEmail(email).orElseGet(() ->
                memberRepository.save(Member.builder()
                        .email(email).password(passwordEncoder.encode(rawPw))
                        .name(name).phone(phone).role(role).status(Member.Status.ACTIVE).build()));
    }
}
