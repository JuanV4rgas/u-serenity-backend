import type { Routes } from "@angular/router"
import { authGuard } from "./guards/auth.guard"
import { roleGuard } from "./guards/role.guard"

export const routes: Routes = [
  { path: "", redirectTo: "/login", pathMatch: "full" },
  {
    path: "login",
    loadComponent: () => import("./components/auth/login/login.component").then((m) => m.LoginComponent),
  },
  {
    path: "register",
    loadComponent: () => import("./components/auth/register/register.component").then((m) => m.RegisterComponent),
  },
  {
    path: "verify",
    loadComponent: () =>
      import("./components/auth/verify-email/verify-email.component").then((m) => m.VerifyEmailComponent),
  },
  {
    path: "forgot-password",
    loadComponent: () =>
      import("./components/auth/forgot-password/forgot-password.component").then((m) => m.ForgotPasswordComponent),
  },
  {
    path: "reset-password",
    loadComponent: () =>
      import("./components/auth/reset-password/reset-password.component").then((m) => m.ResetPasswordComponent),
  },
  {
    path: "patient",
    canActivate: [authGuard, roleGuard],
    data: { role: "PATIENT" },
    children: [
      {
        path: "dashboard",
        loadComponent: () =>
          import("./components/patient/dashboard/dashboard.component").then((m) => m.DashboardComponent),
      },
      {
        path: "emotions",
        loadComponent: () =>
          import("./components/patient/emotions/emotions.component").then((m) => m.EmotionsComponent),
      },
      {
        path: "phq9",
        loadComponent: () => import("./components/patient/phq9/phq9.component").then((m) => m.Phq9Component),
      },
      {
        path: "appointments",
        loadComponent: () =>
          import("./components/patient/appointments/appointments.component").then((m) => m.AppointmentsComponent),
      },
      {
        path: "chat",
        loadComponent: () => import("./components/patient/chat/chat.component").then((m) => m.ChatComponent),
      },
      {
        path: "resources",
        loadComponent: () =>
          import("./components/shared/resources/resources.component").then((m) => m.ResourcesComponent),
      },
    ],
  },
  {
    path: "professional",
    canActivate: [authGuard, roleGuard],
    data: { role: "PROFESSIONAL" },
    children: [
      {
        path: "dashboard",
        loadComponent: () =>
          import("./components/professional/dashboard/dashboard.component").then(
            (m) => m.ProfessionalDashboardComponent,
          ),
      },
      {
        path: "patients",
        loadComponent: () =>
          import("./components/professional/patients/patients.component").then((m) => m.PatientsComponent),
      },
      {
        path: "patient/:id",
        loadComponent: () =>
          import("./components/professional/patient-detail/patient-detail.component").then(
            (m) => m.PatientDetailComponent,
          ),
      },
      {
        path: "appointments",
        loadComponent: () =>
          import("./components/professional/appointments/appointments.component").then(
            (m) => m.ProfessionalAppointmentsComponent,
          ),
      },
      {
        path: "chat",
        loadComponent: () =>
          import("./components/professional/chat/chat.component").then((m) => m.ProfessionalChatComponent),
      },
      {
        path: "alerts",
        loadComponent: () => import("./components/professional/alerts/alerts.component").then((m) => m.AlertsComponent),
      },
    ],
  },
  {
    path: "admin",
    canActivate: [authGuard, roleGuard],
    data: { role: "ADMIN" },
    children: [
      {
        path: "dashboard",
        loadComponent: () =>
          import("./components/admin/dashboard/dashboard.component").then((m) => m.AdminDashboardComponent),
      },
      {
        path: "users",
        loadComponent: () => import("./components/admin/users/users.component").then((m) => m.UsersComponent),
      },
      {
        path: "verify-professionals",
        loadComponent: () =>
          import("./components/admin/verify-professionals/verify-professionals.component").then(
            (m) => m.VerifyProfessionalsComponent,
          ),
      },
    ],
  },
  { path: "**", redirectTo: "/login" },
]
