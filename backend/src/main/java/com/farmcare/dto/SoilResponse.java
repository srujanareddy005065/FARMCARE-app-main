package com.farmcare.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import java.util.List;

@Data
@AllArgsConstructor
public class SoilResponse {
    private String status;
    private List<String> recommendations;
    private List<String> suitableCrops;
}
