import { Injectable } from "@angular/core"
import type { HttpClient } from "@angular/common/http"
import type { Observable } from "rxjs"
import type { Appointment } from "../models/appointment.model"

@Injectable({
  providedIn: "root",
})
export class AppointmentService {
  private apiUrl = "http://localhost:8080/api/appointments"
  private userApiUrl = "http://localhost:8080/api/users"

  constructor(private http: HttpClient) {}

  createAppointment(request: { professionalId: number; dateTime: string; notes: string }): Observable<Appointment> {
    const appointmentRequest = {
      professionalId: request.professionalId,
      scheduledAt: request.dateTime,
      notes: request.notes,
    }
    return this.http.post<Appointment>(`${this.apiUrl}`, appointmentRequest)
  }

  updateAppointment(appointmentId: number, newTime: string): Observable<Appointment> {
    return this.http.put<Appointment>(`${this.apiUrl}/${appointmentId}?newTime=${newTime}`, {})
  }

  cancelAppointment(appointmentId: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${appointmentId}?reason=Cancelled by user`)
  }

  completeAppointment(appointmentId: number, notes?: string): Observable<void> {
    const url = notes
      ? `${this.apiUrl}/${appointmentId}/complete?notes=${notes}`
      : `${this.apiUrl}/${appointmentId}/complete`
    return this.http.post<void>(url, {})
  }

  getPatientAppointments(patientId: number): Observable<Appointment[]> {
    return this.http.get<Appointment[]>(`${this.apiUrl}/patient/${patientId}`)
  }

  getProfessionalAppointments(professionalId: number): Observable<Appointment[]> {
    return this.http.get<Appointment[]>(`${this.apiUrl}/professional/${professionalId}`)
  }

  getProfessionalAppointmentsInRange(professionalId: number, start: string, end: string): Observable<Appointment[]> {
    return this.http.get<Appointment[]>(`${this.apiUrl}/professional/${professionalId}/range?start=${start}&end=${end}`)
  }

  getAvailableProfessionals(): Observable<any[]> {
    return this.http.get<any[]>(`${this.userApiUrl}/professionals`)
  }
}
