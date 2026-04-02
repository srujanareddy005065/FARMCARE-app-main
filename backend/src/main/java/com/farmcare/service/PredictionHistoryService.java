package com.farmcare.service;

import com.farmcare.model.PredictionHistory;
import com.farmcare.model.User;
import com.farmcare.repository.PredictionHistoryRepository;
import com.farmcare.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class PredictionHistoryService {

    private final PredictionHistoryRepository historyRepository;
    private final UserRepository userRepository;

    public void save(String email, String type, String summary, String details) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));
        PredictionHistory entry = new PredictionHistory();
        entry.setUser(user);
        entry.setType(type);
        entry.setSummary(summary);
        entry.setDetails(details);
        historyRepository.save(entry);
    }

    public List<PredictionHistory> getHistory(String email) {
        return historyRepository.findByUserEmailOrderByCreatedAtDesc(email);
    }
}
