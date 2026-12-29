package com.healthcare.domain.medical.entity;
import jakarta.persistence.*; import lombok.*; import java.time.*;
@Entity @Table(name="medical_records") @Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class MedicalRecord {
  @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
  private Long appointmentId; private Long patientMemberId; private Long patientId; private String patientName;
  private Long doctorMemberId; private Long doctorId; private String doctorName;
  private LocalDate visitDate; @Column(length=1000) private String diagnosis; @Column(length=2000) private String opinion;
  private LocalDateTime createdAt; private LocalDateTime updatedAt;
  @PrePersist void c(){createdAt=LocalDateTime.now();updatedAt=createdAt;} @PreUpdate void u(){updatedAt=LocalDateTime.now();}
}