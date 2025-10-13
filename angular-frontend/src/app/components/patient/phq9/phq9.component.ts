import { Component, OnInit } from "@angular/core"
import { CommonModule } from "@angular/common"
import { FormsModule } from "@angular/forms"
import { RouterLink } from "@angular/router"
import { NavbarComponent } from "../../shared/navbar/navbar.component"
import { EmergencyButtonComponent } from "../../shared/emergency-button/emergency-button.component"
import { AuthService } from "../../../services/auth.service"
import { Phq9Service } from "../../../services/phq9.service"
import { PHQ9Survey, PHQ9SurveyRequest } from "../../../models/phq9.model"

@Component({
  selector: "app-phq9",
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, NavbarComponent, EmergencyButtonComponent],
  templateUrl: "./phq9.component.html",
  styleUrls: ["./phq9.component.css"],
})
export class Phq9Component implements OnInit {
  surveys: PHQ9Survey[] = []
  loading = true
  showForm = false
  submitting = false

  surveyRequest: { [key: string]: any } = {
    q1LittleInterest: 0,
    q2FeelingDown: 0,
    q3SleepProblems: 0,
    q4FeelingTired: 0,
    q5AppetiteProblems: 0,
    q6FeelingBad: 0,
    q7Concentration: 0,
    q8MovingSpeaking: 0,
    q9SelfHarm: 0,
  }

  questions = [
    { key: "q1LittleInterest", text: "Poco interés o placer en hacer cosas" },
    { key: "q2FeelingDown", text: "Sentirse desanimado, deprimido o sin esperanza" },
    { key: "q3SleepProblems", text: "Problemas para dormir o dormir demasiado" },
    { key: "q4FeelingTired", text: "Sentirse cansado o tener poca energía" },
    { key: "q5AppetiteProblems", text: "Poco apetito o comer en exceso" },
    {
      key: "q6FeelingBad",
      text: "Sentirse mal consigo mismo o sentir que es un fracaso o que ha quedado mal con usted mismo o con su familia",
    },
    { key: "q7Concentration", text: "Dificultad para concentrarse en cosas como leer o ver televisión" },
    {
      key: "q8MovingSpeaking",
      text: "Moverse o hablar tan lento que otras personas podrían notarlo, o lo contrario, estar tan inquieto que se mueve mucho más de lo habitual",
    },
    { key: "q9SelfHarm", text: "Pensamientos de que estaría mejor muerto o de hacerse daño de alguna manera" },
  ]

  options = [
    { value: 0, label: "Nunca" },
    { value: 1, label: "Varios días" },
    { value: 2, label: "Más de la mitad de los días" },
    { value: 3, label: "Casi todos los días" },
  ]

  constructor(
    private authService: AuthService,
    private phq9Service: Phq9Service,
  ) {}

  ngOnInit(): void {
    this.loadSurveys()
  }

  loadSurveys(): void {
    const user = this.authService.getCurrentUser()
    if (user) {
      this.phq9Service.getPatientSurveys(user.userId).subscribe({
        next: (surveys) => {
          this.surveys = surveys
          this.loading = false
        },
        error: () => {
          this.loading = false
        },
      })
    }
  }

  onSubmit(): void {
    this.submitting = true
    const user = this.authService.getCurrentUser()
    if (user) {
      this.phq9Service.createSurvey(user.userId, this.surveyRequest as unknown as PHQ9SurveyRequest).subscribe({
        next: () => {
          this.showForm = false
          this.submitting = false
          this.resetForm()
          this.loadSurveys()
        },
        error: () => {
          this.submitting = false
        },
      })
    }
  }

  resetForm(): void {
    this.surveyRequest = {
      q1LittleInterest: 0,
      q2FeelingDown: 0,
      q3SleepProblems: 0,
      q4FeelingTired: 0,
      q5AppetiteProblems: 0,
      q6FeelingBad: 0,
      q7Concentration: 0,
      q8MovingSpeaking: 0,
      q9SelfHarm: 0,
    }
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

  getSeverityLabel(severity: string): string {
    const labels: { [key: string]: string } = {
      NONE: "Ninguna",
      MILD: "Leve",
      MODERATE: "Moderada",
      MODERATELY_SEVERE: "Moderadamente Severa",
      SEVERE: "Severa",
    }
    return labels[severity] || severity
  }

  formatDate(date: string): string {
    return new Date(date).toLocaleDateString("es-ES", {
      year: "numeric",
      month: "long",
      day: "numeric",
    })
  }
}
