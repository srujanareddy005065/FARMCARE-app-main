package com.farmcare.service;

import com.farmcare.dto.EquipmentListingRequest;
import com.farmcare.model.EquipmentListing;
import com.farmcare.model.User;
import com.farmcare.repository.EquipmentListingRepository;
import com.farmcare.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class EquipmentService {

    private final EquipmentListingRepository equipmentListingRepository;
    private final UserRepository userRepository;

    public List<EquipmentListing> getAll() {
        return equipmentListingRepository.findByAvailableTrueOrderByCreatedAtDesc();
    }

    public EquipmentListing create(EquipmentListingRequest request) {
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        User user = userRepository.findByEmail(email).orElseThrow();
        EquipmentListing listing = new EquipmentListing();
        listing.setUser(user);
        listing.setName(request.getName());
        listing.setType(request.getType());
        listing.setPricePerDay(request.getPricePerDay());
        listing.setDescription(request.getDescription());
        return equipmentListingRepository.save(listing);
    }

    public EquipmentListing getById(Long id) {
        return equipmentListingRepository.findById(id).orElseThrow();
    }

    public void delete(Long id) {
        equipmentListingRepository.deleteById(id);
    }
}
