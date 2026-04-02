package com.farmcare.model;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Table(name = "financial_schemes")
@Data
public class FinancialScheme {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String name;

    @Column(nullable = false, columnDefinition = "TEXT")
    private String description;

    @Column(columnDefinition = "TEXT")
    private String eligibility;

    @Column(name = "apply_link")
    private String applyLink;
}
