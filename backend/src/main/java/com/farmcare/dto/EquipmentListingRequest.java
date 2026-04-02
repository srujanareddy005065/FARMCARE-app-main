package com.farmcare.dto;

import lombok.Data;
import java.math.BigDecimal;

@Data
public class EquipmentListingRequest {
    private String name;
    private String type;
    private BigDecimal pricePerDay;
    private String description;
}
