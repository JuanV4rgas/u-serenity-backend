import { Component } from "@angular/core"
import { CommonModule } from "@angular/common"
import { FormsModule } from "@angular/forms"
import { type Router, RouterLink } from "@angular/router"
import type { AuthService } from "../../../services/auth.service"
import type { AuthRequest } from "../../../models/user.model"

@Component({
  selector: "app-login",
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: "./login.component.html",
  styleUrls: ["./login.component.css"],
})
export class LoginComponent {
  credentials: AuthRequest = { email: "", password: "" }
  errorMessage = ""
  loading = false

  constructor(
    private authService: AuthService,
    private router: Router,
  ) {}

  onSubmit(): void {
    this.loading = true
    this.errorMessage = ""

    this.authService.login(this.credentials).subscribe({
      next: (response) => {
        const role = response.role.toLowerCase()
        this.router.navigate([`/${role}/dashboard`])
      },
      error: (error) => {
        this.errorMessage = "Invalid email or password"
        this.loading = false
      },
    })
  }
}
