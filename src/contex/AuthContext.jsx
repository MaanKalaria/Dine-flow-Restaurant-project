import React, { createContext, useState, useContext, useEffect } from 'react'
import { getCurrentUser, getToken, logout as authLogout } from '../services/authService'

const AuthContext = createContext(null)

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const currentUser = getCurrentUser()
    const token = getToken()
    if (currentUser && token) {
      setUser(currentUser)
    }
    setLoading(false)
  }, [])

  const login = (userData, token) => {
    localStorage.setItem('token', token)
    localStorage.setItem('user', JSON.stringify(userData))
    setUser(userData)
  }

  const logout = () => {
    authLogout()
    setUser(null)
  }

  const value = {
    user,
    login,
    logout,
    loading,
    isAuthenticated: !!user,
    isManager: user?.UserRole === 'manager',
    isWaiter: user?.UserRole === 'waiter',
    isChef: user?.UserRole === 'chef',
    isCashier: user?.UserRole === 'cashier',
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider')
  }
  return context
}
export default AuthContext