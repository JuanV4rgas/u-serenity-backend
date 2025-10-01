package com.userenity.controller;

import com.userenity.dto.ChatMessageRequest;
import com.userenity.model.ChatMessage;
import com.userenity.service.ChatService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/chat")
@RequiredArgsConstructor
public class ChatController {
    
    private final ChatService chatService;
    
    @PostMapping("/send/{senderId}")
    @PreAuthorize("hasRole('PATIENT') or hasRole('PROFESSIONAL')")
    public ResponseEntity<ChatMessage> sendMessage(
            @PathVariable Long senderId,
            @Valid @RequestBody ChatMessageRequest request
    ) {
        return ResponseEntity.ok(chatService.sendMessage(senderId, request));
    }
    
    @GetMapping("/conversation/{user1Id}/{user2Id}")
    @PreAuthorize("hasRole('PATIENT') or hasRole('PROFESSIONAL') or hasRole('ADMIN')")
    public ResponseEntity<List<ChatMessage>> getConversation(
            @PathVariable Long user1Id,
            @PathVariable Long user2Id
    ) {
        return ResponseEntity.ok(chatService.getConversation(user1Id, user2Id));
    }
    
    @PutMapping("/read/{messageId}")
    @PreAuthorize("hasRole('PATIENT') or hasRole('PROFESSIONAL')")
    public ResponseEntity<Void> markAsRead(@PathVariable Long messageId) {
        chatService.markAsRead(messageId);
        return ResponseEntity.ok().build();
    }
    
    @GetMapping("/unread/{userId}")
    @PreAuthorize("hasRole('PATIENT') or hasRole('PROFESSIONAL')")
    public ResponseEntity<List<ChatMessage>> getUnreadMessages(@PathVariable Long userId) {
        return ResponseEntity.ok(chatService.getUnreadMessages(userId));
    }
}
