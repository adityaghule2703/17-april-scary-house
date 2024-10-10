import React, { createContext, useState, useEffect } from 'react'

// Create the context
export const UserRoleContext = createContext()

// Create a provider component
export const UserRoleProvider = ({ children }) => {
  const [role, setRole] = useState(() => {
    // Get the role from local storage or default to 'manager'
    const storedRole = localStorage.getItem('role')

    return storedRole ? storedRole : 'manager'
  })

  useEffect(() => {
    localStorage.setItem('role', role) // Sync role with local storage
  }, [role])

  return <UserRoleContext.Provider value={{ role, setRole }}>{children}</UserRoleContext.Provider>
}
