package com.farmcare.repository;

import com.farmcare.model.LandListing;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface LandListingRepository extends JpaRepository<LandListing, Long> {
    List<LandListing> findByAvailableTrueOrderByCreatedAtDesc();
}
