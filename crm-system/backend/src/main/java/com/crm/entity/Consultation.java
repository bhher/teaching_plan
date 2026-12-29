package com.crm.entity;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import lombok.*;

import java.time.LocalDateTime;

@Entity
@Table(name = "consultations")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Consultation {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Long customerId;

    private String customerName;

    @NotBlank(message = "상담 제목은 필수입니다.")
    private String title;

    @NotBlank(message = "상담 내용은 필수입니다.")
    @Column(length = 4000)
    private String content;

    @Column(length = 2000)
    private String aiSummary;

    // 긍정, 중립, 불만
    private String sentiment;

    @Builder.Default
    private LocalDateTime consultedAt = LocalDateTime.now();
}
