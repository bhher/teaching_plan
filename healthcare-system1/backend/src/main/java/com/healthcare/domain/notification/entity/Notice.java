package com.healthcare.domain.notification.entity;
import jakarta.persistence.*; import lombok.*; import java.time.LocalDateTime;
@Entity @Table(name="notices") @Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class Notice {
  @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
  private String title; @Column(length=4000) private String content; private boolean published;
  private LocalDateTime createdAt; private LocalDateTime updatedAt;
  @PrePersist void c(){createdAt=LocalDateTime.now();updatedAt=createdAt;} @PreUpdate void u(){updatedAt=LocalDateTime.now();}
}