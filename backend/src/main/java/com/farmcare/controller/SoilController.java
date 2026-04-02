package com.farmcare.controller;

import com.farmcare.dto.SoilRequest;
import com.farmcare.dto.SoilResponse;
import com.farmcare.service.PredictionHistoryService;
import com.farmcare.service.SoilService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/soil")
@RequiredArgsConstructor
public class SoilController {

    private final SoilService soilService;
    private final PredictionHistoryService historyService;

    @PostMapping("/analyze")
    public ResponseEntity<SoilResponse> analyze(@RequestBody SoilRequest request) {
        SoilResponse result = soilService.analyze(request);
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        String summary = result.getStatus() + " — " + result.getSuitableCrops().stream().limit(3)
                .reduce((a, b) -> a + ", " + b).orElse("N/A");
        String details = "{\"status\":\"" + result.getStatus() + "\",\"crops\":"
                + result.getSuitableCrops().toString().replace("'", "\"") + "}";
        historyService.save(email, "SOIL", summary, details);
        return ResponseEntity.ok(result);
    }
}
