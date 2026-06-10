package com.ecommerce.dto;

import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class CartItemDTO {
    
    private Long id;
    private Long productId;
    private String productName;
    private Integer quantity;
    private Double price;
}