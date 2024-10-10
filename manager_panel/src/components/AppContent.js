import React, { Suspense, useContext } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import { CContainer, CSpinner } from '@coreui/react'
import { UserRoleContext } from '../roleprovider'
import routes from '../routes'
import mallroutes from '../mallroutes'

const AppContent = () => {
  const { role } = useContext(UserRoleContext)

  // Select routes based on role
  const selectedRoutes = role === 'mall' ? mallroutes : routes

  // Determine the default route based on the role
  const defaultRoute = role === 'mall' ? '/malldashboard' : '/dashboard'

  return (
    <CContainer className="px-4" lg>
      <Suspense fallback={<CSpinner color="primary" />}>
        <Routes>
          {selectedRoutes.map(
            (route, idx) =>
              route.element && (
                <Route key={idx} path={route.path} exact={route.exact} element={route.element} />
              ),
          )}
          <Route path="/" element={<Navigate to={defaultRoute} replace />} />
          <Route path="*" element={<Navigate to="/404" />} />
        </Routes>
      </Suspense>
    </CContainer>
  )
}

export default AppContent
