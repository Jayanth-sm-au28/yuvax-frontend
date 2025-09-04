export interface User {
  id: string
  email: string
  name: string
  role: 'PARENT' | 'STUDENT' | 'TEACHER' | 'ADMIN'
  avatar?: string
}

// Login request - what data is sent to login API
export interface LoginRequest {
  email: string
  password: string
}

// Auth response - what your backend returns after successful login
export interface AuthResponse {
  user: User
  token: string
  refreshToken: string
}

// Auth state - structure of authentication state in Redux
export interface AuthState {
  user: User | null
  token: string | null
  isAuthenticated: boolean
  isLoading: boolean
}

// Student interface - for future use
export interface Student {
  id: string
  name: string
  grade: number
  interests: string[]
  parentId: string
  createdAt: string
}

// Teacher interface - for future use
export interface Teacher {
  id: string
  name: string
  email: string
  avatar?: string
  specialization: string[]
  rating?: number
}

// Trial Class interface - for future use
export interface TrialClass {
  id: string
  studentId: string
  teacherId: string
  scheduledAt: string
  duration: number
  status: 'SCHEDULED' | 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED'
  meetingUrl?: string
  aiTestTriggered: boolean
  teacher: Teacher
}