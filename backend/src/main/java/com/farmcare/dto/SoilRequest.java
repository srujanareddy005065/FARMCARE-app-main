package com.farmcare.dto;

import lombok.Data;

@Data
public class SoilRequest {
    private double ph;
    private double nitrogen;
    private double phosphorus;
    private double potassium;
    private double moisture;
}
