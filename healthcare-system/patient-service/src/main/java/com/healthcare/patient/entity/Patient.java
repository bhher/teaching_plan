package com.healthcare.patient.entity;
import jakarta.persistence.*;import lombok.*;import java.time.LocalDate;import java.time.LocalDateTime;
@Entity @Table(name="patients") @Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class Patient {
  @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
  @Column(nullable=false, unique=true) private Long memberId;
  private String name; private String phone; private LocalDate birthDate; private String gender; private String bloodType;
  @Column(length=1000) private String allergies; @Column(length=2000) private String medicalHistory;
  @Column(length=1000) private String medications; private String guardianName; private String guardianPhone;
  private LocalDateTime createdAt; private LocalDateTime updatedAt;
  @PrePersist void c(){createdAt=LocalDateTime.now();updatedAt=createdAt;}
  @PreUpdate void u(){updatedAt=LocalDateTime.now();}
}