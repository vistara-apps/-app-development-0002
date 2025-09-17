import React, { createContext, useContext, useState, useEffect } from 'react'

const AuthContext = createContext()

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  // Mock authentication - in production, integrate with Firebase/Auth0
  useEffect(() => {
    const savedUser = localStorage.getItem('brandforge_user')
    if (savedUser) {
      setUser(JSON.parse(savedUser))
    }
    setLoading(false)
  }, [])

  const login = async (email, password) => {
    // Mock login - replace with real authentication
    const mockUser = {
      userId: 'user_123',
      email,
      subscriptionPlan: 'pro',
      createdAt: new Date().toISOString()
    }
    setUser(mockUser)
    localStorage.setItem('brandforge_user', JSON.stringify(mockUser))
    return mockUser
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('brandforge_user')
  }

  const signup = async (email, password) => {
    // Mock signup - replace with real authentication
    return login(email, password)
  }

  const value = {
    user,
    login,
    logout,
    signup,
    loading
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}