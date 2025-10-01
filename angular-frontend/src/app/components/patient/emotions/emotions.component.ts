import { Component, type OnInit } from "@angular/core"
import { CommonModule } from "@angular/common"
import { FormsModule } from "@angular/forms"
import { RouterLink } from "@angular/router"
import { NavbarComponent } from "../../shared/navbar/navbar.component"
import { EmergencyButtonComponent } from "../../shared/emergency-button/emergency-button.component"
import type { AuthService } from "../../../services/auth.service"
import type { EmotionService } from "../../../services/emotion.service"
import type { EmotionEntry, EmotionEntryRequest } from "../../../models/emotion.model"

@Component({
  selector: "app-emotions",
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, NavbarComponent, EmergencyButtonComponent],
  templateUrl: "./emotions.component.html",
  styleUrls: ["./emotions.component.css"],
})
export class EmotionsComponent implements OnInit {
  emotions: EmotionEntry[] = []
  loading = true
  showForm = false

  newEntry: EmotionEntryRequest = {
    emoji: "😊",
    intensity: 5,
    note: "",
  }

  availableEmojis = [
    { emoji: "😊", label: "Feliz" },
    { emoji: "😢", label: "Triste" },
    { emoji: "😰", label: "Ansioso" },
    { emoji: "😡", label: "Enojado" },
    { emoji: "😴", label: "Cansado" },
    { emoji: "😌", label: "Tranquilo" },
    { emoji: "😔", label: "Deprimido" },
    { emoji: "😃", label: "Alegre" },
  ]

  constructor(
    private authService: AuthService,
    private emotionService: EmotionService,
  ) {}

  ngOnInit(): void {
    this.loadEmotions()
  }

  loadEmotions(): void {
    const user = this.authService.getCurrentUser()
    if (user) {
      this.emotionService.getPatientEntries(user.userId).subscribe({
        next: (emotions) => {
          this.emotions = emotions
          this.loading = false
        },
        error: () => {
          this.loading = false
        },
      })
    }
  }

  selectEmoji(emoji: string): void {
    this.newEntry.emoji = emoji
  }

  onSubmit(): void {
    const user = this.authService.getCurrentUser()
    if (user) {
      this.emotionService.createEntry(user.userId, this.newEntry).subscribe({
        next: () => {
          this.showForm = false
          this.newEntry = { emoji: "😊", intensity: 5, note: "" }
          this.loadEmotions()
        },
      })
    }
  }

  getEmotionColor(intensity: number): string {
    if (intensity <= 3) return "bg-red-100 text-red-800"
    if (intensity <= 6) return "bg-yellow-100 text-yellow-800"
    return "bg-green-100 text-green-800"
  }

  formatDate(date: string): string {
    return new Date(date).toLocaleDateString("es-ES", {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    })
  }
}
