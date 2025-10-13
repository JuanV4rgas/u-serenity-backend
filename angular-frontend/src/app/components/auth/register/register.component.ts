import { Component } from "@angular/core";
import { CommonModule } from "@angular/common";
import { Router, RouterLink } from "@angular/router";
import { FormBuilder, FormGroup, Validators, ValidationErrors, ValidatorFn, AbstractControl, ReactiveFormsModule } from "@angular/forms";
import { MatSnackBar, MatSnackBarModule } from "@angular/material/snack-bar";
import { AuthService } from "../../../services/auth.service";
import { MatButtonModule } from "@angular/material/button";
import { MatInputModule } from "@angular/material/input";
import { MatCardModule } from "@angular/material/card";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatProgressSpinnerModule } from "@angular/material/progress-spinner";
import { UserRole } from "../../../models/user.model";

function passwordMatchValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const password = control.get("password")?.value;
    const confirmPassword = control.get("confirmPassword")?.value;
    return password === confirmPassword ? null : { passwordMismatch: true };
  };
}

@Component({
  selector: "app-register",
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
    MatProgressSpinnerModule
  ],
  templateUrl: "./register.component.html",
  styleUrls: ["./register.component.css"],
})
export class RegisterComponent {
  form: FormGroup;
  loading = false;

  constructor(
    private authService: AuthService,
    private router: Router,
    private fb: FormBuilder,
    private snackBar: MatSnackBar
  ) {
    this.form = this.fb.group(
      {
        fullName: ["", [Validators.required]],
  email: ["", [Validators.required, (control: AbstractControl) => control.value && control.value.includes('@') ? null : { email: true }]],
        password: ["", [Validators.required]],
        confirmPassword: ["", [Validators.required]]
      },
      { validators: passwordMatchValidator() }
    );
  }

  onSubmit(): void {
    if (this.form.invalid) {
      this.snackBar.open("Por favor completa todos los campos correctamente.", "Cerrar", {
        duration: 4000,
        panelClass: "snackbar-error"
      });
      return;
    }

    const { fullName, email, password } = this.form.value;
    const names = fullName.trim().split(" ");
    const firstName = names[0] || "";
    const lastName = names.slice(1).join(" ") || "";

    // Validación mínima: email debe contener '@'
    if (!email.includes("@")) {
      this.snackBar.open("El correo debe contener @.", "Cerrar", {
        duration: 4000,
        panelClass: "snackbar-error"
      });
      return;
    }

    // No validamos requisitos de contraseña ni apellido obligatorio

    this.loading = true;

    this.authService.register({
      firstName,
      lastName,
      email,
      password,
      role: UserRole.PATIENT
    }).subscribe({
      next: (response) => {
        this.snackBar.open("Registro exitoso. Ya puedes iniciar sesión.", "Cerrar", {
          duration: 6000,
          panelClass: "snackbar-success"
        });
        this.router.navigate(["/login"]);
      },
      error: (err) => {
        let msg = "Error en el registro. Intenta nuevamente.";
        if (err?.error) {
          if (err.error.error) msg = err.error.error;
          else if (typeof err.error === 'string') msg = err.error;
          else msg = Object.values(err.error).join(" ");
        }
        if (msg.includes('already registered')) {
          msg = 'El correo ya está registrado. ¿Ya verificaste tu email?';
        }
        this.snackBar.open(msg, "Cerrar", {
          duration: 6000,
          panelClass: "snackbar-error"
        });
        this.loading = false;
      }
    });
  }
}
