package com.userenity.controller;

import com.userenity.dto.EmotionEntryRequest;
import com.userenity.model.EmotionEntry;
import com.userenity.service.EmotionService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;

@RestController
@RequestMapping("/api/emotions")
@RequiredArgsConstructor
public class EmotionController {
    
    private final EmotionService emotionService;
    
    @PostMapping("/patient/{patientId}")
    @PreAuthorize("hasRole('PATIENT') or hasRole('ADMIN')")
    public ResponseEntity<EmotionEntry> createEntry(
            @PathVariable Long patientId,
            @Valid @RequestBody EmotionEntryRequest request
    ) {
        return ResponseEntity.ok(emotionService.createEntry(patientId, request));
    }
    
    @GetMapping("/patient/{patientId}")
    @PreAuthorize("hasRole('PATIENT') or hasRole('PROFESSIONAL') or hasRole('ADMIN')")
    public ResponseEntity<List<EmotionEntry>> getPatientEntries(@PathVariable Long patientId) {
        return ResponseEntity.ok(emotionService.getPatientEntries(patientId));
    }
    
    @GetMapping("/patient/{patientId}/range")
    @PreAuthorize("hasRole('PATIENT') or hasRole('PROFESSIONAL') or hasRole('ADMIN')")
    public ResponseEntity<List<EmotionEntry>> getPatientEntriesInRange(
            @PathVariable Long patientId,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) LocalDateTime start,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) LocalDateTime end
    ) {
        return ResponseEntity.ok(emotionService.getPatientEntriesInRange(patientId, start, end));
    }
}
