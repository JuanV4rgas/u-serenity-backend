import { Component, type OnInit } from "@angular/core"
import { CommonModule } from "@angular/common"
import { FormsModule } from "@angular/forms"
import { RouterLink } from "@angular/router"
import { NavbarComponent } from "../../shared/navbar/navbar.component"
import { EmergencyButtonComponent } from "../../shared/emergency-button/emergency-button.component"
import { AuthService } from "../../../services/auth.service"
import { EmotionService } from "../../../services/emotion.service"
import { EmotionEntry, EmotionEntryRequest } from "../../../models/emotion.model"
import { LucideAngularModule, ChevronLeft, ChevronRight } from "lucide-angular"
import { BottomNavigationComponent } from "../../shared/bottom-navigation/bottom-navigation.component"

interface Emotion {
  id: string;
  name: string;
  emoji: string;
  color: string;
}

interface EmotionRecord {
  date: string;
  emotion: string;
  day: string;
}

@Component({
  selector: "app-emotions",
  standalone: true,
  imports: [
    CommonModule, 
    FormsModule, 
    RouterLink, 
    NavbarComponent, 
    EmergencyButtonComponent,
    LucideAngularModule,
    BottomNavigationComponent
  ],
  templateUrl: "./emotions.component.html",
  styleUrls: ["./emotions.component.css"],
})

export class EmotionsComponent implements OnInit {
  emotions: EmotionEntry[] = []
  loading = true
  showForm = false
  selectedEmotion: string | null = null;
  currentIndex = 0;
  showSuccessMessage = false;

  // Icons
  ChevronLeft = ChevronLeft;
  ChevronRight = ChevronRight;

  emotionsList: Emotion[] = [
    { id: "happy", name: "Feliz", emoji: "😊", color: "bg-yellow-100 border-yellow-300" },
    { id: "neutral", name: "Neutral", emoji: "😐", color: "bg-gray-100 border-gray-300" },
    { id: "sad", name: "Triste", emoji: "😢", color: "bg-blue-100 border-blue-300" },
    { id: "angry", name: "Enojado", emoji: "😠", color: "bg-red-100 border-red-300" },
    { id: "anxious", name: "Ansioso", emoji: "😰", color: "bg-orange-100 border-orange-300" },
  ];

  // Mock data for the last 7 days
  mockEmotionHistory: EmotionRecord[] = [
    { date: "2024-10-25", emotion: "happy", day: "Lun" },
    { date: "2024-10-26", emotion: "neutral", day: "Mar" },
    { date: "2024-10-27", emotion: "happy", day: "Mié" },
    { date: "2024-10-28", emotion: "anxious", day: "Jue" },
    { date: "2024-10-29", emotion: "sad", day: "Vie" },
    { date: "2024-10-30", emotion: "neutral", day: "Sáb" },
    { date: "2024-10-31", emotion: "happy", day: "Dom" },
  ];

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

  nextEmotion(): void {
    this.currentIndex = (this.currentIndex + 1) % this.emotionsList.length;
  }

  prevEmotion(): void {
    this.currentIndex = (this.currentIndex - 1 + this.emotionsList.length) % this.emotionsList.length;
  }

  handleEmotionSelect(emotionId: string): void {
    this.selectedEmotion = emotionId;
  }

  handleRegisterEmotion(): void {
    if (this.selectedEmotion) {
      this.showSuccessMessage = true;
      setTimeout(() => {
        this.showSuccessMessage = false;
        this.selectedEmotion = null;
      }, 2000);
    }
  }

  getVisibleEmotions(): any[] {
    const result = [];
    for (let i = -1; i <= 1; i++) {
      const index = (this.currentIndex + i + this.emotionsList.length) % this.emotionsList.length;
      result.push({ ...this.emotionsList[index], position: i });
    }
    return result;
  }

  getRecentEmotions(): any[] {
    return this.mockEmotionHistory.slice(-3).reverse().map(record => {
      const emotion = this.emotionsList.find(e => e.id === record.emotion);
      return { ...record, emotionData: emotion };
    });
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
