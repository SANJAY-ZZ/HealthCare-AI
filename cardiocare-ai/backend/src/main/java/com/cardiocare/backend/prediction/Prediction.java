package com.cardiocare.backend.prediction;

import com.cardiocare.backend.user.User;
import jakarta.persistence.*;
import lombok.Data;
import java.time.Instant;

@Entity
@Data
public class Prediction {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @ManyToOne(fetch = FetchType.LAZY) @JoinColumn(name = "user_id")
    private User user;
    private Integer age; private Integer sex; private Integer cp; private Integer trestbps; private Integer chol;
    private Integer fbs; private Integer restecg; private Integer thalach; private Integer exang; private Double oldpeak;
    private Integer slope; private Integer ca; private Integer thal;
    private Double riskScore; private String riskLevel; private Double confidence; private Double aucRoc;
    private Boolean deleted = false;
    private Instant createdAt = Instant.now();
}
