import React, { useEffect, useState } from 'react'
import { HashRouter as Router, Route, Routes, Navigate } from 'react-router-dom'
import { CSpinner, useColorModes } from '@coreui/react'
import './scss/style.scss'
import Login from './views/pages/login/Login'
import Page404 from './views/pages/page404/Page404'
import Page500 from './views/pages/page500/Page500'
import DefaultLayout from './layout/DefaultLayout'
import { UserRoleProvider } from './roleprovider'

const App = () => {
  const { isColorModeSet, setColorMode } = useColorModes('coreui-free-react-admin-template-theme')
  const storedTheme = localStorage.getItem('theme') || 'default' // Assuming 'default' as fallback theme
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    // Get initial authentication status from local storage
    const token = localStorage.getItem('token')

    return !!token
  })
  const isMallPanel = window.location.pathname.includes('mall')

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
    <UserRoleProvider>
      <Router>
        <Routes>
          {isAuthenticated ? (
            <Route path="*" element={<DefaultLayout handleLogout={handleLogout} />} />
          ) : (
            <Route path="/" element={<Navigate to="/login" />} />
          )}
          <Route path="/login" element={<Login setIsAuthenticated={setIsAuthenticated} />} />
          <Route path="/404" element={<Page404 />} />
          <Route path="/500" element={<Page500 />} />
        </Routes>
      </Router>
    </UserRoleProvider>
  )
}

export default App
