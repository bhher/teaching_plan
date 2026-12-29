package com.crm.entity;

import jakarta.persistence.*;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import lombok.*;

import java.time.LocalDate;

@Entity
@Table(name = "customers")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Customer {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank(message = "고객 이름은 필수입니다.")
    private String name;

    private String company;

    @Email(message = "이메일 형식이 올바르지 않습니다.")
    @NotBlank(message = "이메일은 필수입니다.")
    private String email;

    private String phone;

    // VIP, GOLD, SILVER, BRONZE
    @Builder.Default
    private String grade = "SILVER";

    private String region;

    // ACTIVE, INACTIVE, CHURNED
    @Builder.Default
    private String status = "ACTIVE";

    @Builder.Default
    private LocalDate joinedDate = LocalDate.now();
}
