package com.farmcare.service;

import com.farmcare.model.FinancialScheme;
import com.farmcare.repository.FinancialSchemeRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class SchemeService {

    private final FinancialSchemeRepository schemeRepository;

    public List<FinancialScheme> getAll() {
        return schemeRepository.findAll();
    }
}
