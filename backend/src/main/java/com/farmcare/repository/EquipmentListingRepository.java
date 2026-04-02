package com.farmcare.repository;

import com.farmcare.model.EquipmentListing;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface EquipmentListingRepository extends JpaRepository<EquipmentListing, Long> {
    List<EquipmentListing> findByAvailableTrueOrderByCreatedAtDesc();
}
