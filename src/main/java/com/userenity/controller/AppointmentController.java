package com.userenity.controller;

import com.userenity.dto.AppointmentRequest;
import com.userenity.model.Appointment;
import com.userenity.service.AppointmentService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;

@RestController
@CrossOrigin(origins = "http://localhost:4200")
@RequestMapping("/api/appointments")
@RequiredArgsConstructor
public class AppointmentController {
    
    private final AppointmentService appointmentService;
    
    @PostMapping("/patient/{patientId}")
    @PreAuthorize("hasRole('PATIENT') or hasRole('ADMIN')")
    public ResponseEntity<Appointment> createAppointment(
            @PathVariable Long patientId,
            @Valid @RequestBody AppointmentRequest request
    ) {
        return ResponseEntity.ok(appointmentService.createAppointment(patientId, request));
    }
    
    @PutMapping("/{appointmentId}")
    @PreAuthorize("hasRole('PATIENT') or hasRole('PROFESSIONAL') or hasRole('ADMIN')")
    public ResponseEntity<Appointment> updateAppointment(
            @PathVariable Long appointmentId,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) LocalDateTime newTime
    ) {
        return ResponseEntity.ok(appointmentService.updateAppointment(appointmentId, newTime));
    }
    
    @DeleteMapping("/{appointmentId}")
    @PreAuthorize("hasRole('PATIENT') or hasRole('PROFESSIONAL') or hasRole('ADMIN')")
    public ResponseEntity<Void> cancelAppointment(
            @PathVariable Long appointmentId,
            @RequestParam String reason
    ) {
        appointmentService.cancelAppointment(appointmentId, reason);
        return ResponseEntity.ok().build();
    }
    
    @PostMapping("/{appointmentId}/complete")
    @PreAuthorize("hasRole('PROFESSIONAL') or hasRole('ADMIN')")
    public ResponseEntity<Void> completeAppointment(
            @PathVariable Long appointmentId,
            @RequestParam(required = false) String notes
    ) {
        appointmentService.completeAppointment(appointmentId, notes);
        return ResponseEntity.ok().build();
    }
    
    @GetMapping("/patient/{patientId}")
    @PreAuthorize("hasRole('PATIENT') or hasRole('PROFESSIONAL') or hasRole('ADMIN')")
    public ResponseEntity<List<Appointment>> getPatientAppointments(@PathVariable Long patientId) {
        return ResponseEntity.ok(appointmentService.getPatientAppointments(patientId));
    }
    
    @GetMapping("/professional/{professionalId}")
    @PreAuthorize("hasRole('PROFESSIONAL') or hasRole('ADMIN')")
    public ResponseEntity<List<Appointment>> getProfessionalAppointments(@PathVariable Long professionalId) {
        return ResponseEntity.ok(appointmentService.getProfessionalAppointments(professionalId));
    }
    
    @GetMapping("/professional/{professionalId}/range")
    @PreAuthorize("hasRole('PROFESSIONAL') or hasRole('ADMIN')")
    public ResponseEntity<List<Appointment>> getProfessionalAppointmentsInRange(
            @PathVariable Long professionalId,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) LocalDateTime start,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) LocalDateTime end
    ) {
        return ResponseEntity.ok(appointmentService.getProfessionalAppointmentsInRange(professionalId, start, end));
    }
}
