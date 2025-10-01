export interface ChatMessage {
  id: number
  sender: any
  receiver: any
  content: string
  isEmergency: boolean
  isRead: boolean
  createdAt: string
}

export interface ChatMessageRequest {
  receiverId: number
  content: string
  isEmergency?: boolean
}
