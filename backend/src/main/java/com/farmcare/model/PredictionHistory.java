package com.farmcare.model;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDateTime;

@Entity
@Table(name = "prediction_history")
@Data
public class PredictionHistory {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    @JsonIgnoreProperties({"hibernateLazyInitializer", "handler"})
    private User user;

    @Column(nullable = false)
    private String type; // DISEASE, PEST, SOIL

    @Column(nullable = false)
    private String summary; // short display string e.g. "Tomato Late Blight (92%)"

    @Column(columnDefinition = "TEXT")
    private String details; // JSON string of full result

    @Column(name = "created_at")
    private LocalDateTime createdAt = LocalDateTime.now();
}
