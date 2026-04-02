package com.farmcare.service;

import com.farmcare.dto.LandListingRequest;
import com.farmcare.model.LandListing;
import com.farmcare.model.User;
import com.farmcare.repository.LandListingRepository;
import com.farmcare.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class LandService {

    private final LandListingRepository landListingRepository;
    private final UserRepository userRepository;

    public List<LandListing> getAll() {
        return landListingRepository.findByAvailableTrueOrderByCreatedAtDesc();
    }

    public LandListing create(LandListingRequest request) {
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        User user = userRepository.findByEmail(email).orElseThrow();
        LandListing listing = new LandListing();
        listing.setUser(user);
        listing.setLocation(request.getLocation());
        listing.setAreaAcres(request.getAreaAcres());
        listing.setPricePerAcre(request.getPricePerAcre());
        listing.setDescription(request.getDescription());
        return landListingRepository.save(listing);
    }

    public LandListing getById(Long id) {
        return landListingRepository.findById(id).orElseThrow();
    }

    public void delete(Long id) {
        landListingRepository.deleteById(id);
    }
}
