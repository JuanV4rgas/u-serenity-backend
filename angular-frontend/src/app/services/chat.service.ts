import { Injectable } from "@angular/core"
import type { HttpClient } from "@angular/common/http"
import type { Observable } from "rxjs"
import type { ChatMessage, ChatMessageRequest } from "../models/chat.model"

@Injectable({
  providedIn: "root",
})
export class ChatService {
  private apiUrl = "http://localhost:8080/api/chat"

  constructor(private http: HttpClient) {}

  sendMessage(senderId: number, request: ChatMessageRequest): Observable<ChatMessage> {
    return this.http.post<ChatMessage>(`${this.apiUrl}/send/${senderId}`, request)
  }

  getConversation(user1Id: number, user2Id: number): Observable<ChatMessage[]> {
    return this.http.get<ChatMessage[]>(`${this.apiUrl}/conversation/${user1Id}/${user2Id}`)
  }

  markAsRead(messageId: number): Observable<void> {
    return this.http.put<void>(`${this.apiUrl}/read/${messageId}`, {})
  }

  getUnreadMessages(userId: number): Observable<ChatMessage[]> {
    return this.http.get<ChatMessage[]>(`${this.apiUrl}/unread/${userId}`)
  }
}
