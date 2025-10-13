import { Injectable } from "@angular/core"
import  { HttpClient } from "@angular/common/http"
import { BehaviorSubject, Observable, tap } from "rxjs"
import  { AuthRequest, AuthResponse, RegisterRequest, UserRole } from "../models/user.model"
import  { Router } from "@angular/router"

@Injectable({
  providedIn: "root",
})
export class AuthService {
  private apiUrl = "http://localhost:8080/api/auth"
  private currentUserSubject = new BehaviorSubject<AuthResponse | null>(null)
  public currentUser$ = this.currentUserSubject.asObservable()

  constructor(
    private http: HttpClient,
    private router: Router,
  ) {
    const storedUser = localStorage.getItem("currentUser")
    if (storedUser) {
      this.currentUserSubject.next(JSON.parse(storedUser))
    }
  }

  register(request: RegisterRequest): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.apiUrl}/register`, request).pipe(
      tap((response) => {
        localStorage.setItem("token", response.token)
        localStorage.setItem("currentUser", JSON.stringify(response))
        this.currentUserSubject.next(response)
      })
    );
  }

  login(request: AuthRequest): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.apiUrl}/login`, request).pipe(
      tap((response) => {
        localStorage.setItem("token", response.token)
        localStorage.setItem("currentUser", JSON.stringify(response))
        this.currentUserSubject.next(response)
      })
    );
  }

  logout(): void {
    localStorage.removeItem("token")
    localStorage.removeItem("currentUser")
    this.currentUserSubject.next(null)
    this.router.navigate(["/login"])
  }

  verifyEmail(token: string): Observable<string> {
    return this.http.get(`${this.apiUrl}/verify?token=${token}`, { responseType: "text" })
  }

  forgotPassword(email: string): Observable<string> {
    return this.http.post(`${this.apiUrl}/forgot-password?email=${email}`, {}, { responseType: "text" })
  }

  resetPassword(token: string, newPassword: string): Observable<string> {
    return this.http.post(
      `${this.apiUrl}/reset-password?token=${token}&newPassword=${newPassword}`,
      {},
      { responseType: "text" },
    )
  }

  getToken(): string | null {
    return localStorage.getItem("token")
  }

  getCurrentUser(): AuthResponse | null {
    const stored = localStorage.getItem("currentUser");
    if (stored) return JSON.parse(stored);
    return null;
  }

  isAuthenticated(): boolean {
    return !!this.getToken()
  }

  hasRole(role: UserRole): boolean {
    const user = this.getCurrentUser()
    return user?.role === role
  }
}
