package com.userenity.repository;

import com.userenity.model.Alert;
import com.userenity.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface AlertRepository extends JpaRepository<Alert, Long> {
    List<Alert> findByPatientAndIsResolvedFalse(User patient);
    List<Alert> findByIsResolvedFalseOrderByCreatedAtDesc();
}
