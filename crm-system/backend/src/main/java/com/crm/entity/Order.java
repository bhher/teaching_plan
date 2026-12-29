package com.crm.entity;

import jakarta.persistence.*;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.*;

import java.math.BigDecimal;
import java.time.LocalDate;

@Entity
@Table(name = "orders")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Order {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotNull(message = "고객 ID는 필수입니다.")
    private Long customerId;

    private String customerName;

    @NotBlank(message = "제품명은 필수입니다.")
    private String productName;

    @Min(value = 1, message = "수량은 1 이상이어야 합니다.")
    private Integer quantity;

    @NotNull(message = "단가는 필수입니다.")
    private BigDecimal unitPrice;

    private BigDecimal totalAmount;

    // PENDING, PROCESSING, SHIPPED, COMPLETED, CANCELLED
    @Builder.Default
    private String status = "PENDING";

    @Builder.Default
    private LocalDate orderDate = LocalDate.now();

    @PrePersist
    @PreUpdate
    public void calculateTotal() {
        if (quantity != null && unitPrice != null) {
            this.totalAmount = unitPrice.multiply(BigDecimal.valueOf(quantity));
        }
    }
}
