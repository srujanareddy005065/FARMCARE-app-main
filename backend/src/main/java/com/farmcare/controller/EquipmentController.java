package com.farmcare.controller;

import com.farmcare.dto.EquipmentListingRequest;
import com.farmcare.model.EquipmentListing;
import com.farmcare.service.EquipmentService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/equipment")
@RequiredArgsConstructor
public class EquipmentController {

    private final EquipmentService equipmentService;

    @GetMapping
    public ResponseEntity<List<EquipmentListing>> getAll() {
        return ResponseEntity.ok(equipmentService.getAll());
    }

    @PostMapping
    public ResponseEntity<EquipmentListing> create(@RequestBody EquipmentListingRequest request) {
        return ResponseEntity.ok(equipmentService.create(request));
    }

    @GetMapping("/{id}")
    public ResponseEntity<EquipmentListing> getById(@PathVariable Long id) {
        return ResponseEntity.ok(equipmentService.getById(id));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        equipmentService.delete(id);
        return ResponseEntity.noContent().build();
    }
}
