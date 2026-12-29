package com.healthcare.domain.medical.entity;
import jakarta.persistence.*; import lombok.*;
@Entity @Table(name="prescription_items") @Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class PrescriptionItem {
  @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
  @ManyToOne(fetch=FetchType.LAZY) @JoinColumn(name="prescription_id") private Prescription prescription;
  private String medicineName; private String dosage; private String frequency; private String durationDays;
}