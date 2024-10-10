import React, { useEffect, useState } from 'react'
import { HashRouter as Router, Route, Routes, Navigate } from 'react-router-dom'
import { useColorModes } from '@coreui/react'
import './scss/style.scss'
import Login from './views/pages/login/Login'
import DefaultLayout from './layout/DefaultLayout'

const App = () => {
  const { isColorModeSet, setColorMode } = useColorModes('coreui-free-react-admin-template-theme')
  const storedTheme = localStorage.getItem('theme') || 'default' // Assuming 'default' as fallback theme
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    // Get initial authentication status from local storage
    const token = localStorage.getItem('token')
    return !!token
  })

  useEffect(() => {
    const theme = localStorage.getItem('theme')
    if (theme) {
      setColorMode(theme)
    }

    if (isColorModeSet()) {
      return
    }

    setColorMode(storedTheme)
  }, [])

  const handleLogout = () => {
    // Clear authentication state and remove token from local storage
    setIsAuthenticated(false)
    localStorage.removeItem('token')
  }

  return (
    <Router>
      <Routes>
        {isAuthenticated ? (
          <Route path="*" element={<DefaultLayout handleLogout={handleLogout} />} />
        ) : (
          <Route path="/" element={<Navigate to="/login" />} />
        )}
        <Route path="/login" element={<Login setIsAuthenticated={setIsAuthenticated} />} />
      </Routes>
    </Router>
  )
}

export default App
