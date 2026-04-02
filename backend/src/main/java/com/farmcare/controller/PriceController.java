package com.farmcare.controller;

import com.farmcare.service.PriceService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/price")
@RequiredArgsConstructor
public class PriceController {

    private final PriceService priceService;

    @GetMapping("/status")
    public ResponseEntity<Map<String, Object>> status() {
        boolean configured = priceService.isApiKeyConfigured();
        return ResponseEntity.ok(Map.of("configured", configured));
    }

    @GetMapping
    public ResponseEntity<Map<?, ?>> getPrice(
            @RequestParam String crop,
            @RequestParam String state,
            @RequestParam String district) {
        return ResponseEntity.ok(priceService.getPrice(crop, state, district));
    }
}
