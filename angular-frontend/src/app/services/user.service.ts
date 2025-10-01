import { Injectable } from "@angular/core"
import  { HttpClient } from "@angular/common/http"
import  { Observable } from "rxjs"
import  { User } from "../models/user.model"

@Injectable({
  providedIn: "root",
})
export class UserService {
  private apiUrl = "http://localhost:8080/api/users"

  constructor(private http: HttpClient) {}

  getUserById(id: number): Observable<User> {
    return this.http.get<User>(`${this.apiUrl}/${id}`)
  }

  getAllProfessionals(): Observable<User[]> {
    return this.http.get<User[]>(`${this.apiUrl}/professionals`)
  }

  getAllPatients(): Observable<User[]> {
    return this.http.get<User[]>(`${this.apiUrl}/patients`)
  }

  deactivateUser(id: number): Observable<void> {
    return this.http.put<void>(`${this.apiUrl}/${id}/deactivate`, {})
  }

  verifyProfessional(id: number): Observable<void> {
    return this.http.put<void>(`${this.apiUrl}/${id}/verify-professional`, {})
  }
}
