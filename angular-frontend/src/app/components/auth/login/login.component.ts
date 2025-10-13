import { Component } from "@angular/core";
import { CommonModule } from "@angular/common";
import { Router, RouterLink } from "@angular/router";
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from "@angular/forms";
import { MatSnackBar, MatSnackBarModule } from "@angular/material/snack-bar";
import { AuthService } from "../../../services/auth.service";
import { MatButtonModule } from "@angular/material/button";
import { MatInputModule } from "@angular/material/input";
import { MatCardModule } from "@angular/material/card";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatProgressSpinnerModule } from "@angular/material/progress-spinner";
import { MatIconModule } from "@angular/material/icon";
import { LucideAngularModule, Eye, EyeOff, Mail, Lock } from "lucide-angular";

@Component({
  selector: "app-login",
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterLink,
    MatButtonModule,
    MatInputModule,
    MatCardModule,
    MatSnackBarModule,
    MatFormFieldModule,
    MatProgressSpinnerModule,
    MatIconModule,
    LucideAngularModule
  ],
  templateUrl: "./login.component.html",
  styleUrls: ["./login.component.css"],
})
export class LoginComponent {
  form: FormGroup;
  loading = false;
  showPassword = false;
  
  // Icons
  Eye = Eye;
  EyeOff = EyeOff;
  Mail = Mail;
  Lock = Lock;

  constructor(
    private authService: AuthService,
    private router: Router,
    private fb: FormBuilder,
    private snackBar: MatSnackBar
  ) {
    this.form = this.fb.group({
      email: ["", [Validators.required, Validators.email]],
      password: ["", [Validators.required]]
    });
  }

  togglePasswordVisibility(): void {
    this.showPassword = !this.showPassword;
  }

  onSubmit(): void {
    if (this.form.invalid) return;
    this.loading = true;
    const credentials = this.form.value;
    this.authService.login(credentials).subscribe({
      next: (response) => {
        let role = response.role?.toLowerCase();
        if (role === 'patient') {
          this.router.navigate(["/patient/dashboard"]);
        } else if (role === 'professional') {
          this.router.navigate(["/professional/dashboard"]);
        } else if (role === 'admin') {
          this.router.navigate(["/admin/dashboard"]);
        } else {
          this.router.navigate(["/"]);
        }
      },
      error: () => {
        this.snackBar.open("Credenciales inválidas. Intenta nuevamente.", "Cerrar", {
          duration: 4000,
          panelClass: 'snackbar-error'
        });
        this.loading = false;
      }
    });
  }
}
