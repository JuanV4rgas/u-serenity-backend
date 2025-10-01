import { Component } from "@angular/core"
import { CommonModule } from "@angular/common"
import { FormsModule } from "@angular/forms"
import { RouterLink } from "@angular/router"
import type { AuthService } from "../../../services/auth.service"

@Component({
  selector: "app-forgot-password",
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: "./forgot-password.component.html",
  styleUrls: ["./forgot-password.component.css"],
})
export class ForgotPasswordComponent {
  email = ""
  loading = false
  success = false
  errorMessage = ""

  constructor(private authService: AuthService) {}

  onSubmit(): void {
    this.loading = true
    this.errorMessage = ""
    this.success = false

    this.authService.forgotPassword(this.email).subscribe({
      next: () => {
        this.loading = false
        this.success = true
      },
      error: (error) => {
        this.loading = false
        this.errorMessage = "Error al enviar el email. Verifica que el correo sea correcto."
      },
    })
  }
}
