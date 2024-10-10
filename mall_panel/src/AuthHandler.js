// AuthHandler.js
import React, { useEffect, useState } from 'react'
import { useLocation, Navigate } from 'react-router-dom'

const AuthHandler = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const token = localStorage.getItem('token')
    if (token) {
      setIsAuthenticated(true)
    }
  }, [])

  useEffect(() => {
    const token = localStorage.getItem('token')
    if (!token && location.pathname !== '/login') {
      setIsAuthenticated(false)
    }
  }, [location])

  // Redirect to login page if not authenticated and not on login page
  if (!isAuthenticated && location.pathname !== '/login') {
    return <Navigate to="/login" />
  }

  return children
}

export default AuthHandler
