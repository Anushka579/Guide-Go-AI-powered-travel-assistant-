"use client"

import { useEffect, useState } from "react"

interface MockUser {
  id: string
  email: string
  user_metadata?: {
    role?: string
  }
}

export function useAuth() {
  const [user, setUser] = useState<MockUser | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Simulate loading delay
    const timer = setTimeout(() => {
      // Check if user is in localStorage (mock session)
      const storedUser = localStorage.getItem("mockUser")
      if (storedUser) {
        setUser(JSON.parse(storedUser))
      }
      setLoading(false)
    }, 500)

    return () => clearTimeout(timer)
  }, [])

  const signOut = async () => {
    try {
      localStorage.removeItem("mockUser")
      setUser(null)
      console.log("User logged out")
    } catch (error) {
      console.error("Error signing out:", error)
    }
  }

  const signIn = async (email: string) => {
    try {
      const mockUser: MockUser = {
        id: `user-${Date.now()}`,
        email,
        user_metadata: {
          role: email === 'admin@guidego.io' ? 'admin' : 'user'
        }
      }
      localStorage.setItem("mockUser", JSON.stringify(mockUser))
      setUser(mockUser)
      return { user: mockUser, error: null }
    } catch (error) {
      console.error("Error signing in:", error)
      return { user: null, error }
    }
  }

  return {
    user,
    loading,
    signOut,
    signIn,
    isAuthenticated: !!user,
    isAdmin: user?.email === 'admin@guidego.io' || user?.user_metadata?.role === 'admin',
    logout: signOut
  }
}

