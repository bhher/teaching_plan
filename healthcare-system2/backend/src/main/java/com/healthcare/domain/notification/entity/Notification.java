package com.healthcare.domain.notification.entity;
import jakarta.persistence.*; import lombok.*; import java.time.LocalDateTime;
@Entity @Table(name="notifications") @Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class Notification {
  @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
  private Long memberId; private String title; @Column(length=1000) private String message; private String type;
  private boolean readFlag; private LocalDateTime createdAt;
  @PrePersist void c(){createdAt=LocalDateTime.now();}
}