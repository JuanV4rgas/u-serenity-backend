package com.userenity.service;

import com.userenity.model.Alert;
import com.userenity.model.User;
import com.userenity.repository.AlertRepository;
import com.userenity.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
public class AlertService {
    
    private final AlertRepository alertRepository;
    private final UserRepository userRepository;
    
    public List<Alert> getPatientAlerts(Long patientId) {
        User patient = userRepository.findById(patientId)
                .orElseThrow(() -> new RuntimeException("Patient not found"));
        return alertRepository.findByPatientAndIsResolvedFalse(patient);
    }
    
    public List<Alert> getAllUnresolvedAlerts() {
        return alertRepository.findByIsResolvedFalseOrderByCreatedAtDesc();
    }
    
    @Transactional
    public void resolveAlert(Long alertId) {
        Alert alert = alertRepository.findById(alertId)
                .orElseThrow(() -> new RuntimeException("Alert not found"));
        alert.setIsResolved(true);
        alertRepository.save(alert);
    }
}
