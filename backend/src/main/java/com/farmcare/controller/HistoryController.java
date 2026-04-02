package com.farmcare.controller;

import com.farmcare.model.PredictionHistory;
import com.farmcare.service.PredictionHistoryService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/history")
@RequiredArgsConstructor
public class HistoryController {

    private final PredictionHistoryService historyService;

    @GetMapping
    public ResponseEntity<List<PredictionHistory>> getHistory() {
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        return ResponseEntity.ok(historyService.getHistory(email));
    }
}
