package com.userenity.controller;

import com.userenity.model.User;
import com.userenity.model.UserRole;
import com.userenity.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/users")
@RequiredArgsConstructor
public class UserController {
    
    private final UserRepository userRepository;
    
    @GetMapping("/{id}")
    @PreAuthorize("hasRole('PATIENT') or hasRole('PROFESSIONAL') or hasRole('ADMIN')")
    public ResponseEntity<User> getUserById(@PathVariable Long id) {
        return userRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }
    
    @GetMapping("/professionals")
    @PreAuthorize("hasRole('PATIENT') or hasRole('ADMIN')")
    public ResponseEntity<List<User>> getAllProfessionals() {
        return ResponseEntity.ok(userRepository.findByRoleAndIsActive(UserRole.PROFESSIONAL, true));
    }
    
    @GetMapping("/patients")
    @PreAuthorize("hasRole('PROFESSIONAL') or hasRole('ADMIN')")
    public ResponseEntity<List<User>> getAllPatients() {
        return ResponseEntity.ok(userRepository.findByRoleAndIsActive(UserRole.PATIENT, true));
    }
    
    @PutMapping("/{id}/deactivate")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Void> deactivateUser(@PathVariable Long id) {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("User not found"));
        user.setIsActive(false);
        userRepository.save(user);
        return ResponseEntity.ok().build();
    }
    
    @PutMapping("/{id}/verify-professional")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Void> verifyProfessional(@PathVariable Long id) {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("User not found"));
        if (user.getRole() != UserRole.PROFESSIONAL) {
            return ResponseEntity.badRequest().build();
        }
        user.setIsProfessionalVerified(true);
        userRepository.save(user);
        return ResponseEntity.ok().build();
    }
}
