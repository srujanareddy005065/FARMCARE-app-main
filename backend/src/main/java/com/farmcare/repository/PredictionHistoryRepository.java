package com.farmcare.repository;

import com.farmcare.model.PredictionHistory;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface PredictionHistoryRepository extends JpaRepository<PredictionHistory, Long> {
    List<PredictionHistory> findByUserEmailOrderByCreatedAtDesc(String email);
}
