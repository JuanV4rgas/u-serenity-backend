package com.userenity.dto;

import jakarta.validation.constraints.Future;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

import java.time.LocalDateTime;

@Data
public class AppointmentRequest {
    @NotNull
    private Long professionalId;
    
    @NotNull
    @Future
    private LocalDateTime scheduledAt;
    
    private String notes;
}
