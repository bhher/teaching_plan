package com.healthcare.domain.medical.entity;
import jakarta.persistence.*; import lombok.*; import java.time.*;
@Entity @Table(name="test_results") @Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class TestResult {
  @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
  private Long patientMemberId; private Long doctorMemberId; private String testName; private LocalDate testDate;
  private String resultValue; private String referenceRange; @Column(length=1000) private String notes;
  private LocalDateTime createdAt; private LocalDateTime updatedAt;
  @PrePersist void c(){createdAt=LocalDateTime.now();updatedAt=createdAt;} @PreUpdate void u(){updatedAt=LocalDateTime.now();}
}