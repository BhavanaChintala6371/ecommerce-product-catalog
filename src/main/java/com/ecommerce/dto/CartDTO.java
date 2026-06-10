package com.ecommerce.dto;

import lombok.*;
import java.util.List;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class CartDTO {
    
    private Long id;
    private Long userId;
    private List<CartItemDTO> items;
    private Double totalPrice;
}