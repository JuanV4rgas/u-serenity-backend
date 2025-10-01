package com.userenity.dto;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class EmotionEntryRequest {
    @NotBlank
    private String emoji;
    
    @NotNull
    @Min(0)
    @Max(10)
    private Integer intensity;
    
    private String note;
}
