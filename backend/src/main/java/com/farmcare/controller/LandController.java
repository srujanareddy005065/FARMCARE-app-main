package com.farmcare.controller;

import com.farmcare.dto.LandListingRequest;
import com.farmcare.model.LandListing;
import com.farmcare.service.LandService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/land")
@RequiredArgsConstructor
public class LandController {

    private final LandService landService;

    @GetMapping
    public ResponseEntity<List<LandListing>> getAll() {
        return ResponseEntity.ok(landService.getAll());
    }

    @PostMapping
    public ResponseEntity<LandListing> create(@RequestBody LandListingRequest request) {
        return ResponseEntity.ok(landService.create(request));
    }

    @GetMapping("/{id}")
    public ResponseEntity<LandListing> getById(@PathVariable Long id) {
        return ResponseEntity.ok(landService.getById(id));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        landService.delete(id);
        return ResponseEntity.noContent().build();
    }
}
