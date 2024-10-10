import React, { useState, useContext, useEffect } from 'react'
import CIcon from '@coreui/icons-react'
import { handleSubmit } from './service/LoginApi.js'
import { cilLockLocked, cilUser } from '@coreui/icons'
import {
  CButton,
  CCard,
  CCardBody,
  CCardGroup,
  CCol,
  CContainer,
  CForm,
  CFormInput,
  CInputGroup,
  CInputGroupText,
  CRow,
} from '@coreui/react'
import { UserRoleContext } from '../../../roleprovider'

const Login = ({ setIsAuthenticated }) => {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const { setRole } = useContext(UserRoleContext)
  const [selectedRole, setSelectedRole] = useState('manager') // Default role selection

  useEffect(() => {
    // Reset fields when role changes
    setUsername('')
    setPassword('')
    setError('')
  }, [selectedRole])

  const toggleRole = (role) => {
    setSelectedRole(role)
  }

  const handleFormSubmit = async (event) => {
    event.preventDefault()

    const managerEndpoint =
      'https://futuresind.com/scary-house-ticket-management/public/api/login-manager'
    const mallEndpoint =
      'https://futuresind.com/scary-house-ticket-management/public/api/login-malloperator'

    let endpoint = ''
    let redirectPath = ''

    if (selectedRole === 'manager') {
      endpoint = managerEndpoint
      redirectPath = '/dashboard'
    } else if (selectedRole === 'mall') {
      endpoint = mallEndpoint
      redirectPath = '/malldashboard'
    }

    const result = await handleSubmit(endpoint, 'POST', username, password, setError)

    if (result) {
      // Ensure result is valid
      setRole(selectedRole) // Set the role in the context
      localStorage.setItem('role', selectedRole) // Save role to local storage
      setIsAuthenticated(true)
      window.location.href = redirectPath // Perform the redirection
    }
  }

  const getLoginHeading = () => {
    if (selectedRole === 'manager') {
      return 'MANAGER LOGIN'
    } else if (selectedRole === 'mall') {
      return 'MALL LOGIN'
    } else {
      return 'LOGIN'
    }
  }

  return (
    <div className="bg-body-tertiary min-vh-100 d-flex flex-row align-items-center">
      <CContainer style={{ maxWidth: '600px' }}>
        <CRow className="justify-content-center">
          <CCol md={8}>
            <CCardGroup>
              <CCard className="p-4">
                <CCardBody>
                  <CForm onSubmit={handleFormSubmit}>
                    <h1 style={{ fontSize: '22px', fontWeight: 'bold' }}>{getLoginHeading()}</h1>
                    <div className="mb-3">
                      <button
                        type="button"
                        className={`btn ${selectedRole === 'manager' ? 'btn-primary' : 'btn-outline-primary'} me-2`}
                        onClick={() => toggleRole('manager')}
                      >
                        Manager
                      </button>
                      <button
                        type="button"
                        className={`btn ${selectedRole === 'mall' ? 'btn-primary' : 'btn-outline-primary'}`}
                        onClick={() => toggleRole('mall')}
                      >
                        Mall Operator
                      </button>
                    </div>
                    <p className="text-body-secondary">Sign In to your account</p>
                    <CInputGroup className="mb-3">
                      <CInputGroupText>
                        <CIcon icon={cilUser} />
                      </CInputGroupText>
                      <CFormInput
                        placeholder="Username"
                        autoComplete="username"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                      />
                    </CInputGroup>
                    <CInputGroup className="mb-4">
                      <CInputGroupText>
                        <CIcon icon={cilLockLocked} />
                      </CInputGroupText>
                      <CFormInput
                        type="password"
                        placeholder="Password"
                        autoComplete="current-password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                      />
                    </CInputGroup>
                    {error && <div className="text-danger mb-3">{error}</div>}
                    <CRow>
                      <CCol xs="6">
                        <CButton type="submit" color="primary" className="px-4">
                          Login
                        </CButton>
                      </CCol>
                    </CRow>
                  </CForm>
                </CCardBody>
              </CCard>
            </CCardGroup>
          </CCol>
        </CRow>
      </CContainer>
    </div>
  )
}

export default Login
