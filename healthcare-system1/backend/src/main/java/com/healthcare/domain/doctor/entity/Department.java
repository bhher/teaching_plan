package com.healthcare.domain.doctor.entity;
import jakarta.persistence.*; import lombok.*; import java.time.LocalDateTime;
@Entity @Table(name="departments") @Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class Department {
  @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
  @Column(nullable=false, unique=true) private String name;
  @Column(length=500) private String description;
  private LocalDateTime createdAt; private LocalDateTime updatedAt;
  @PrePersist void c(){createdAt=LocalDateTime.now();updatedAt=createdAt;} @PreUpdate void u(){updatedAt=LocalDateTime.now();}
}