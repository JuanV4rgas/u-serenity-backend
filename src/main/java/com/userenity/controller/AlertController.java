package com.userenity.controller;

import com.userenity.model.Alert;
import com.userenity.service.AlertService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/alerts")
@RequiredArgsConstructor
public class AlertController {
    
    private final AlertService alertService;
    
    @GetMapping("/patient/{patientId}")
    @PreAuthorize("hasRole('PROFESSIONAL') or hasRole('ADMIN')")
    public ResponseEntity<List<Alert>> getPatientAlerts(@PathVariable Long patientId) {
        return ResponseEntity.ok(alertService.getPatientAlerts(patientId));
    }
    
    @GetMapping("/unresolved")
    @PreAuthorize("hasRole('PROFESSIONAL') or hasRole('ADMIN')")
    public ResponseEntity<List<Alert>> getAllUnresolvedAlerts() {
        return ResponseEntity.ok(alertService.getAllUnresolvedAlerts());
    }
    
    @PutMapping("/{alertId}/resolve")
    @PreAuthorize("hasRole('PROFESSIONAL') or hasRole('ADMIN')")
    public ResponseEntity<Void> resolveAlert(@PathVariable Long alertId) {
        alertService.resolveAlert(alertId);
        return ResponseEntity.ok().build();
    }
}
