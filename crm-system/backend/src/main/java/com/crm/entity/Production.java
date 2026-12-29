package com.crm.entity;

import jakarta.persistence.*;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import lombok.*;

import java.time.LocalDate;

@Entity
@Table(name = "productions")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Production {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank(message = "제품명은 필수입니다.")
    private String productName;

    @NotBlank(message = "생산 라인은 필수입니다.")
    private String lineName;

    @Min(1)
    private Integer targetQty;

    @Min(0)
    private Integer producedQty;

    @Min(0)
    @Builder.Default
    private Integer defectQty = 0;

    // PLANNED, IN_PROGRESS, COMPLETED
    @Builder.Default
    private String status = "IN_PROGRESS";

    @Builder.Default
    private LocalDate productionDate = LocalDate.now();
}
