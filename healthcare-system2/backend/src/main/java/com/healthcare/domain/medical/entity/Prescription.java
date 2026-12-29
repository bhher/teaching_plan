package com.healthcare.domain.medical.entity;
import jakarta.persistence.*; import lombok.*; import java.time.*; import java.util.*;
@Entity @Table(name="prescriptions") @Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class Prescription {
  @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
  private Long medicalRecordId; private Long patientMemberId; private Long doctorMemberId;
  private LocalDate prescribedDate; @Column(length=500) private String notes;
  @OneToMany(mappedBy="prescription", cascade=CascadeType.ALL, orphanRemoval=true)
  @Builder.Default private List<PrescriptionItem> items=new ArrayList<>();
  private LocalDateTime createdAt; private LocalDateTime updatedAt;
  @PrePersist void c(){createdAt=LocalDateTime.now();updatedAt=createdAt;} @PreUpdate void u(){updatedAt=LocalDateTime.now();}
}