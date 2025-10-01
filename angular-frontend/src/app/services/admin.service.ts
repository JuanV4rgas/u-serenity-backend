import { Injectable } from "@angular/core"
import type { HttpClient } from "@angular/common/http"
import type { Observable } from "rxjs"

@Injectable({
  providedIn: "root",
})
export class AdminService {
  private apiUrl = "http://localhost:8080/api/admin"

  constructor(private http: HttpClient) {}

  getDashboardStats(): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/stats`)
  }

  getRecentActivity(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/activity`)
  }

  getAllUsers(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/users`)
  }

  updateUser(userId: number, userData: any): Observable<any> {
    return this.http.put<any>(`${this.apiUrl}/users/${userId}`, userData)
  }

  deleteUser(userId: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/users/${userId}`)
  }

  toggleUserStatus(userId: number): Observable<void> {
    return this.http.post<void>(`${this.apiUrl}/users/${userId}/toggle-status`, {})
  }

  getPendingProfessionals(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/professionals/pending`)
  }

  approveProfessional(professionalId: number): Observable<void> {
    return this.http.post<void>(`${this.apiUrl}/professionals/${professionalId}/approve`, {})
  }

  rejectProfessional(professionalId: number, reason: string): Observable<void> {
    return this.http.post<void>(`${this.apiUrl}/professionals/${professionalId}/reject`, { reason })
  }
}
