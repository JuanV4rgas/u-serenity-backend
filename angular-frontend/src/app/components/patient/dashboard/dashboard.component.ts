import { Component, type OnInit } from "@angular/core"
import { CommonModule } from "@angular/common"
import { RouterLink } from "@angular/router"
import { NavbarComponent } from "../../shared/navbar/navbar.component"
import { EmergencyButtonComponent } from "../../shared/emergency-button/emergency-button.component"
import { AuthService } from "../../../services/auth.service"
import { AppointmentService } from "../../../services/appointment.service"
import { EmotionService } from "../../../services/emotion.service"
import { Phq9Service } from "../../../services/phq9.service"
import { Appointment } from "../../../models/appointment.model"
import { EmotionEntry } from "../../../models/emotion.model"
import { PHQ9Survey } from "../../../models/phq9.model"
import { LucideAngularModule, Plus, User } from "lucide-angular"
import { AppointmentCardComponent, AppointmentStatus } from "../../shared/appointment-card/appointment-card.component"
import { BottomNavigationComponent } from "../../shared/bottom-navigation/bottom-navigation.component"

interface MockAppointment {
  professionalName: string;
  date: string;
  time: string;
  status: AppointmentStatus;
}

@Component({
  selector: "app-dashboard",
  standalone: true,
  imports: [
    CommonModule, 
    RouterLink, 
    NavbarComponent, 
    EmergencyButtonComponent,
    LucideAngularModule,
    AppointmentCardComponent,
    BottomNavigationComponent
  ],
  templateUrl: "./dashboard.component.html",
  styleUrls: ["./dashboard.component.css"],
})

export class DashboardComponent implements OnInit {
  upcomingAppointments: Appointment[] = []
  recentEmotions: EmotionEntry[] = []
  latestSurvey: PHQ9Survey | null = null
  loading = true
  userName = '';
  
  // Icons
  Plus = Plus;
  User = User;

  // Mock data for demonstration
  mockAppointments: MockAppointment[] = [
    {
      professionalName: "Dra. María García",
      date: "Viernes, 4 de octubre",
      time: "10:30 AM",
      status: "Confirmada",
    },
    {
      professionalName: "Dr. Carlos Rodríguez",
      date: "Lunes, 7 de octubre",
      time: "2:00 PM",
      status: "Pendiente",
    },
    {
      professionalName: "Dra. Ana López",
      date: "Miércoles, 9 de octubre",
      time: "4:15 PM",
      status: "Confirmada",
    },
    {
      professionalName: "Dr. Luis Martínez",
      date: "Viernes, 11 de octubre",
      time: "11:00 AM",
      status: "Reagendada",
    },
  ];

  constructor(
    private authService: AuthService,
    private appointmentService: AppointmentService,
    private emotionService: EmotionService,
    private phq9Service: Phq9Service,
  ) {}

  ngOnInit(): void {
    const user = this.authService.getCurrentUser()
    if (user) {
      this.userName = `${user.firstName} ${user.lastName}`;
      this.loadDashboardData(user.userId)
    }
  }

  onScheduleAppointment(): void {
    // Navigate to schedule appointment or open modal
    console.log('Schedule appointment clicked');
  }

  onModifyAppointment(appointment: MockAppointment): void {
    console.log('Modify appointment:', appointment);
  }

  onCancelAppointment(appointment: MockAppointment): void {
    console.log('Cancel appointment:', appointment);
  }

  loadDashboardData(patientId: number): void {
    this.appointmentService.getPatientAppointments(patientId).subscribe({
      next: (appointments) => {
        this.upcomingAppointments = appointments
          .filter((apt) => apt.status === "SCHEDULED" && new Date(apt.scheduledAt) > new Date())
          .slice(0, 3)
      },
    })

    this.emotionService.getPatientEntries(patientId).subscribe({
      next: (emotions) => {
        this.recentEmotions = emotions.slice(0, 5)
        this.loading = false
      },
    })

    this.phq9Service.getLatestSurvey(patientId).subscribe({
      next: (survey) => {
        this.latestSurvey = survey
      },
      error: () => {
        this.latestSurvey = null
      },
    })
  }

  getEmotionColor(intensity: number): string {
    if (intensity <= 3) return "text-red-600"
    if (intensity <= 6) return "text-yellow-600"
    return "text-green-600"
  }

  getSeverityColor(severity: string): string {
    switch (severity) {
      case "NONE":
        return "bg-green-100 text-green-800"
      case "MILD":
        return "bg-yellow-100 text-yellow-800"
      case "MODERATE":
        return "bg-orange-100 text-orange-800"
      case "MODERATELY_SEVERE":
        return "bg-red-100 text-red-800"
      case "SEVERE":
        return "bg-red-200 text-red-900"
      default:
        return "bg-gray-100 text-gray-800"
    }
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
