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
@RequestMapping("/api/pest")
@RequiredArgsConstructor
public class PestController {

    private final AiProxyService aiProxyService;
    private final PredictionHistoryService historyService;

    @PostMapping("/detect")
    public ResponseEntity<Map<?, ?>> detect(@RequestParam("file") MultipartFile file) throws IOException {
        Map<?, ?> result = aiProxyService.forwardImage(file, "/predict/pest");
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        String pest = String.valueOf(result.get("pest"));
        String confidence = String.valueOf(result.get("confidence"));
        String summary = pest + " (" + confidence + "%)";
        String details = "{\"pest\":\"" + pest + "\",\"confidence\":" + confidence
                + ",\"action\":\"" + result.get("action") + "\"}";
        historyService.save(email, "PEST", summary, details);
        return ResponseEntity.ok(result);
    }
}
