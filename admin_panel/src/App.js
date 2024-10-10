import React, { useEffect, useState, Suspense } from 'react'
import { HashRouter as Router, Route, Routes, Navigate } from 'react-router-dom'
import { CSpinner, useColorModes } from '@coreui/react'
import './scss/style.scss'
import Login from './views/pages/login/Login'
import Page404 from './views/pages/page404/Page404'
import Page500 from './views/pages/page500/Page500'
import DefaultLayout from './layout/DefaultLayout'
import routes from './routes' // Import your routes configuration

const App = () => {
  const { isColorModeSet, setColorMode } = useColorModes('coreui-free-react-admin-template-theme')
  const storedTheme = localStorage.getItem('theme') || 'default'
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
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
    setIsAuthenticated(false)
    localStorage.removeItem('token')
  }

  return (
    <Router>
      <Suspense fallback={<CSpinner color="primary" />}>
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
      </Suspense>
    </Router>
  )
}

export default App
