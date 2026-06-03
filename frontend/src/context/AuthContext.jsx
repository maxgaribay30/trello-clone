import { createContext, useContext, useState } from 'react'
import { authService } from '../services/authService'

// This context makes the logged-in user available everywhere in the app
const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [isAuthenticated, setIsAuthenticated] = useState(authService.isLoggedIn())

  const login = async (email, password) => {
    await authService.login(email, password)
    setIsAuthenticated(true)
  }

  const logout = () => {
    authService.logout()
    setIsAuthenticated(false)
  }

  return (
    <AuthContext.Provider value={{ isAuthenticated, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

// Custom hook — instead of useContext(AuthContext) everywhere, just call useAuth()
export function useAuth() {
  return useContext(AuthContext)
}
