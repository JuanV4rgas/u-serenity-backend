import { Injectable } from "@angular/core"
import  { HttpClient } from "@angular/common/http"
import  { Observable } from "rxjs"
import  { EmotionEntry, EmotionEntryRequest } from "../models/emotion.model"

@Injectable({
  providedIn: "root",
})
export class EmotionService {
  private apiUrl = "http://localhost:8080/api/emotions"

  constructor(private http: HttpClient) {}

  createEntry(patientId: number, request: EmotionEntryRequest): Observable<EmotionEntry> {
    return this.http.post<EmotionEntry>(`${this.apiUrl}/patient/${patientId}`, request)
  }

  getPatientEntries(patientId: number): Observable<EmotionEntry[]> {
    return this.http.get<EmotionEntry[]>(`${this.apiUrl}/patient/${patientId}`)
  }

  getPatientEntriesInRange(patientId: number, start: string, end: string): Observable<EmotionEntry[]> {
    return this.http.get<EmotionEntry[]>(`${this.apiUrl}/patient/${patientId}/range?start=${start}&end=${end}`)
  }
}
