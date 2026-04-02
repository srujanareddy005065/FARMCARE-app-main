package com.farmcare.controller;

import com.farmcare.service.AiProxyService;
import com.farmcare.service.PredictionHistoryService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.Map;

@RestController
@RequestMapping("/api/disease")
@RequiredArgsConstructor
public class DiseaseController {

    private final AiProxyService aiProxyService;
    private final PredictionHistoryService historyService;

    @PostMapping("/detect")
    public ResponseEntity<Map<?, ?>> detect(@RequestParam("file") MultipartFile file) throws IOException {
        Map<?, ?> result = aiProxyService.forwardImage(file, "/predict/disease");
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        String disease = String.valueOf(result.get("disease"));
        String confidence = String.valueOf(result.get("confidence"));
        String summary = disease + " (" + confidence + "%)";
        String details = "{\"disease\":\"" + disease + "\",\"confidence\":" + confidence
                + ",\"treatment\":\"" + result.get("treatment") + "\"}";
        historyService.save(email, "DISEASE", summary, details);
        return ResponseEntity.ok(result);
    }
}
