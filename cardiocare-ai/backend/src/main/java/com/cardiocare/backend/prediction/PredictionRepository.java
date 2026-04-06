package com.cardiocare.backend.prediction;

import com.cardiocare.backend.user.User;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface PredictionRepository extends JpaRepository<Prediction, Long> {
    Page<Prediction> findByUserAndDeletedFalseOrderByCreatedAtDesc(User user, Pageable pageable);
    Optional<Prediction> findByIdAndUserAndDeletedFalse(Long id, User user);
}
