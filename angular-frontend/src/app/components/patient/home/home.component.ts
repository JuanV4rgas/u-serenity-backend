import { Component, OnInit } from "@angular/core";
import { CommonModule, DatePipe } from "@angular/common";
import { Router } from "@angular/router";
import { AppointmentService } from "../../../services/appointment.service";
import { AuthService } from "../../../services/auth.service";
import { Appointment } from "../../../models/appointment.model";
import { MatCardModule } from "@angular/material/card";
import { MatButtonModule } from "@angular/material/button";
import { MatIconModule } from "@angular/material/icon";
import { MatToolbarModule } from "@angular/material/toolbar";
import { MatProgressSpinnerModule } from "@angular/material/progress-spinner";
import { LucideAngularModule, User, Brain, BookOpen, Calendar } from "lucide-angular";
import { BottomNavigationComponent } from "../../shared/bottom-navigation/bottom-navigation.component";

interface ServiceCard {
  id: string;
  title: string;
  icon: any;
  description: string;
  color: string;
  bgColor: string;
  targetScreen: string;
}

@Component({
  selector: "app-home",
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatToolbarModule,
    MatProgressSpinnerModule,
    LucideAngularModule,
    BottomNavigationComponent,
  ],
  templateUrl: "./home.component.html",
  styleUrls: ["./home.component.css"],
  providers: [DatePipe]
})

export class HomeComponent implements OnInit {
  userName = '';
  appointments: Appointment[] = [];
  loading = true;
  
  // Icons
  User = User;
  Brain = Brain;
  BookOpen = BookOpen;
  Calendar = Calendar;

  serviceCards: ServiceCard[] = [
    {
      id: "therapy",
      title: "Hablar con un psicólogo",
      icon: User,
      description: "Agenda una sesión personalizada",
      color: "text-blue-600",
      bgColor: "bg-blue-100",
      targetScreen: "dashboard"
    },
    {
      id: "relaxation",
      title: "Ejercicios de relajación",
      icon: Brain,
      description: "Meditaciones y técnicas de calma",
      color: "text-purple-600",
      bgColor: "bg-purple-100",
      targetScreen: "emotions"
    },
    {
      id: "diary",
      title: "Diario personal",
      icon: BookOpen,
      description: "Registra tus pensamientos y emociones",
      color: "text-green-600",
      bgColor: "bg-green-100",
      targetScreen: "emotions"
    },
    {
      id: "resources",
      title: "Recursos de bienestar",
      icon: Calendar,
      description: "Contenido educativo y herramientas",
      color: "text-orange-600",
      bgColor: "bg-orange-100",
      targetScreen: "library"
    }
  ];

  constructor(
    private appointmentService: AppointmentService,
    private authService: AuthService,
    private router: Router,
    private datePipe: DatePipe
  ) {}

  ngOnInit(): void {
    const user = this.authService.getCurrentUser();
    if (user) {
      this.userName = `${user.firstName} ${user.lastName}`;
      this.appointmentService.getPatientAppointments(user.userId).subscribe({
        next: (appts) => {
          this.appointments = appts;
          this.loading = false;
        },
        error: () => {
          this.loading = false;
        }
      });
    }
  }

  getGreeting(): string {
    const currentHour = new Date().getHours();
    if (currentHour < 12) return "Buenos días";
    if (currentHour < 18) return "Buenas tardes";
    return "Buenas noches";
  }

  handleCardClick(service: ServiceCard): void {
    if (service.targetScreen === "dashboard") {
      this.router.navigate(["/patient/dashboard"]);
    } else if (service.targetScreen === "emotions") {
      this.router.navigate(["/patient/emotions"]);
    } else if (service.targetScreen === "library") {
      this.router.navigate(["/patient/library"]);
    }
  }

  formatDate(date: string | Date): string {
    return this.datePipe.transform(date, "medium") ?? '';
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(["/login"]);
  }
}
