export interface LoginRequest {
  email: string
  password: string
}

export interface User {
  id: string
  email: string
  name: string
}

export interface AuthResponse {
  message: string
  token?: string
  user?: User
}

export interface AuthToken {
  userId: string
  email: string
  iat: number
}
