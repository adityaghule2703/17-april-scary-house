import React, { useContext } from 'react'
import { AppContent, AppHeader } from '../components/index'
import AppSidebar from '../components/AppSidebar'
import { UserRoleContext } from '../roleprovider'

const DefaultLayout = ({ handleLogout }) => {
  const { role } = useContext(UserRoleContext)
 

  return (
    <div>
      <AppSidebar role={role} />
      <div className="wrapper d-flex flex-column min-vh-100 bg-light">
        <AppHeader role={role} handleLogout={handleLogout} />
        <div className="body flex-grow-1 px-3">
          <AppContent />
        </div>
      </div>
    </div>
  )
}

export default DefaultLayout
