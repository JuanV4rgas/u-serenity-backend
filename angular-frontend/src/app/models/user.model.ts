export interface User {
  id: number
  email: string
  firstName: string
  lastName: string
  role: UserRole
  isVerified: boolean
  isActive: boolean
  professionalLicense?: string
  certificateUrl?: string
  isProfessionalVerified?: boolean
  createdAt: string
}

export enum UserRole {
  PATIENT = "PATIENT",
  PROFESSIONAL = "PROFESSIONAL",
  ADMIN = "ADMIN",
}

export interface AuthRequest {
  email: string
  password: string
}

export interface RegisterRequest {
  email: string
  password: string
  firstName: string
  lastName: string
  role: UserRole
  professionalLicense?: string
  certificateUrl?: string
}

export interface AuthResponse {
  token: string
  userId: number
  email: string
  firstName: string
  lastName: string
  role: UserRole
  isVerified: boolean
}
