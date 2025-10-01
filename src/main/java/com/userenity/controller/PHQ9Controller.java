package com.userenity.controller;

import com.userenity.dto.PHQ9SurveyRequest;
import com.userenity.model.PHQ9Survey;
import com.userenity.service.PHQ9Service;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/phq9")
@RequiredArgsConstructor
public class PHQ9Controller {
    
    private final PHQ9Service phq9Service;
    
    @PostMapping("/patient/{patientId}")
    @PreAuthorize("hasRole('PATIENT') or hasRole('ADMIN')")
    public ResponseEntity<PHQ9Survey> createSurvey(
            @PathVariable Long patientId,
            @Valid @RequestBody PHQ9SurveyRequest request
    ) {
        return ResponseEntity.ok(phq9Service.createSurvey(patientId, request));
    }
    
    @GetMapping("/patient/{patientId}")
    @PreAuthorize("hasRole('PATIENT') or hasRole('PROFESSIONAL') or hasRole('ADMIN')")
    public ResponseEntity<List<PHQ9Survey>> getPatientSurveys(@PathVariable Long patientId) {
        return ResponseEntity.ok(phq9Service.getPatientSurveys(patientId));
    }
    
    @GetMapping("/patient/{patientId}/latest")
    @PreAuthorize("hasRole('PATIENT') or hasRole('PROFESSIONAL') or hasRole('ADMIN')")
    public ResponseEntity<PHQ9Survey> getLatestSurvey(@PathVariable Long patientId) {
        PHQ9Survey survey = phq9Service.getLatestSurvey(patientId);
        if (survey == null) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok(survey);
    }
}
