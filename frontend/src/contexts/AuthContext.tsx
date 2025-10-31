import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react'
import { authService } from '../services/api'

interface AuthContextType {
  isAuthenticated: boolean
  token: string | null
  userId: number | null
  username: string | null
  login: (token: string, userId: number, username: string) => void
  logout: () => void
  loading: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [token, setToken] = useState<string | null>(null)
  const [userId, setUserId] = useState<number | null>(null)
  const [username, setUsername] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const storedToken = localStorage.getItem('token')
    const storedUserId = localStorage.getItem('userId')
    const storedUsername = localStorage.getItem('username')

    if (storedToken && storedUserId && storedUsername) {
      setToken(storedToken)
      setUserId(parseInt(storedUserId))
      setUsername(storedUsername)
      authService.setToken(storedToken)
    }
    setLoading(false)
  }, [])

  const login = (newToken: string, newUserId: number, newUsername: string) => {
    setToken(newToken)
    setUserId(newUserId)
    setUsername(newUsername)
    localStorage.setItem('token', newToken)
    localStorage.setItem('userId', newUserId.toString())
    localStorage.setItem('username', newUsername)
    authService.setToken(newToken)
  }

  const logout = () => {
    setToken(null)
    setUserId(null)
    setUsername(null)
    localStorage.removeItem('token')
    localStorage.removeItem('userId')
    localStorage.removeItem('username')
    authService.setToken(null)
  }

  return (
    <AuthContext.Provider
      value={{
        isAuthenticated: !!token,
        token,
        userId,
        username,
        login,
        logout,
        loading,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

