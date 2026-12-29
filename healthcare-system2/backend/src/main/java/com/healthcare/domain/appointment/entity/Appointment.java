package com.healthcare.domain.appointment.entity;
import jakarta.persistence.*; import lombok.*; import java.time.*;
@Entity @Table(name="appointments") @Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class Appointment {
  @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
  private Long patientMemberId; private Long patientId; private String patientName;
  private Long doctorMemberId; private Long doctorId; private String doctorName;
  private Long departmentId; private String departmentName;
  private LocalDate appointmentDate; private LocalTime appointmentTime;
  @Enumerated(EnumType.STRING) private Status status;
  @Column(length=500) private String reason; @Column(length=500) private String cancelReason;
  private LocalDateTime createdAt; private LocalDateTime updatedAt;
  public enum Status { REQUESTED, CONFIRMED, CANCELLED, COMPLETED, NO_SHOW }
  @PrePersist void c(){createdAt=LocalDateTime.now();updatedAt=createdAt; if(status==null) status=Status.REQUESTED;}
  @PreUpdate void u(){updatedAt=LocalDateTime.now();}
}