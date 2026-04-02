package com.farmcare.dto;

import lombok.Data;
import java.math.BigDecimal;

@Data
public class LandListingRequest {
    private String location;
    private BigDecimal areaAcres;
    private BigDecimal pricePerAcre;
    private String description;
}
