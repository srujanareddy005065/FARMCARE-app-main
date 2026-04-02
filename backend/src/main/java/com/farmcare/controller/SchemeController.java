package com.farmcare.controller;

import com.farmcare.model.FinancialScheme;
import com.farmcare.service.SchemeService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/schemes")
@RequiredArgsConstructor
public class SchemeController {

    private final SchemeService schemeService;

    @GetMapping
    public ResponseEntity<List<FinancialScheme>> getAll() {
        return ResponseEntity.ok(schemeService.getAll());
    }
}
