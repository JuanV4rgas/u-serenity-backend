package com.userenity.service;

import com.userenity.dto.ChatMessageRequest;
import com.userenity.model.Alert;
import com.userenity.model.AlertType;
import com.userenity.model.ChatMessage;
import com.userenity.model.User;
import com.userenity.repository.AlertRepository;
import com.userenity.repository.ChatMessageRepository;
import com.userenity.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
public class ChatService {
    
    private final ChatMessageRepository chatMessageRepository;
    private final UserRepository userRepository;
    private final AlertRepository alertRepository;
    
    @Transactional
    public ChatMessage sendMessage(Long senderId, ChatMessageRequest request) {
        User sender = userRepository.findById(senderId)
                .orElseThrow(() -> new RuntimeException("Sender not found"));
        
        User receiver = userRepository.findById(request.getReceiverId())
                .orElseThrow(() -> new RuntimeException("Receiver not found"));
        
        ChatMessage message = new ChatMessage();
        message.setSender(sender);
        message.setReceiver(receiver);
        message.setContent(request.getContent());
        message.setIsEmergency(request.getIsEmergency());
        message.setIsRead(false);
        
        message = chatMessageRepository.save(message);
        
        // Create alert for emergency messages
        if (request.getIsEmergency()) {
            Alert alert = new Alert();
            alert.setPatient(sender);
            alert.setType(AlertType.EMERGENCY_MESSAGE);
            alert.setMessage("Emergency message from " + sender.getFirstName() + " " + sender.getLastName());
            alert.setIsResolved(false);
            alertRepository.save(alert);
        }
        
        return message;
    }
    
    public List<ChatMessage> getConversation(Long user1Id, Long user2Id) {
        User user1 = userRepository.findById(user1Id)
                .orElseThrow(() -> new RuntimeException("User not found"));
        User user2 = userRepository.findById(user2Id)
                .orElseThrow(() -> new RuntimeException("User not found"));
        
        return chatMessageRepository.findConversationBetween(user1, user2);
    }
    
    @Transactional
    public void markAsRead(Long messageId) {
        ChatMessage message = chatMessageRepository.findById(messageId)
                .orElseThrow(() -> new RuntimeException("Message not found"));
        message.setIsRead(true);
        chatMessageRepository.save(message);
    }
    
    public List<ChatMessage> getUnreadMessages(Long userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));
        return chatMessageRepository.findByReceiverAndIsReadFalse(user);
    }
}
