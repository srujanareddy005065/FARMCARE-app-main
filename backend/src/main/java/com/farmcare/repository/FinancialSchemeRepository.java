package com.farmcare.repository;

import com.farmcare.model.FinancialScheme;
import org.springframework.data.jpa.repository.JpaRepository;

public interface FinancialSchemeRepository extends JpaRepository<FinancialScheme, Long> {
}
