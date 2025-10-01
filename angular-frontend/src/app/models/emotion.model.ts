export interface EmotionEntry {
  id: number
  emoji: string
  intensity: number
  note?: string
  createdAt: string
}

export interface EmotionEntryRequest {
  emoji: string
  intensity: number
  note?: string
}
