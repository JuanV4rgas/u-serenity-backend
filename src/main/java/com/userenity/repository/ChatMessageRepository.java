package com.userenity.repository;

import com.userenity.model.ChatMessage;
import com.userenity.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ChatMessageRepository extends JpaRepository<ChatMessage, Long> {
    
    @Query("SELECT m FROM ChatMessage m WHERE (m.sender = :user1 AND m.receiver = :user2) OR (m.sender = :user2 AND m.receiver = :user1) ORDER BY m.createdAt ASC")
    List<ChatMessage> findConversationBetween(User user1, User user2);
    
    List<ChatMessage> findByReceiverAndIsReadFalse(User receiver);
    
    List<ChatMessage> findByIsEmergencyTrueAndIsReadFalse();
}
