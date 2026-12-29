package com.healthcare.domain.doctor.entity;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "doctors")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class Doctor {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true)
    private Long memberId;

    private String name;
    private String phone;
    private String specialty;

    @Column(length = 1000)
    private String bio;

    private String availableHours;
    private Long departmentId;
    private String departmentName;

    /** 저장된 사진 상대 URL 예: /uploads/doctors/1.jpg */
    @Column(length = 500)
    private String photoUrl;

    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;

    @PrePersist
    void c() {
        createdAt = LocalDateTime.now();
        updatedAt = createdAt;
    }

    @PreUpdate
    void u() {
        updatedAt = LocalDateTime.now();
    }
}
