import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import CIcon from '@coreui/icons-react'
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
  CDropdown,
  CDropdownItem,
  CDropdownMenu,
  CDropdownToggle,
} from '@coreui/react'
import { handleOperatorSubmit } from '../Service/OperatorApi'

const AddOperator = () => {
  const navigate = useNavigate()
  const [name, setName] = useState('')
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [role, setRole] = useState('admin')
  const [error, setError] = useState('')

  const handleFormSubmit = async (event) => {
    event.preventDefault()
    await handleOperatorSubmit(
      'https://futuresind.com/scary-house-ticket-management/public/api/register-operator',
      'POST',
      name, // Pass name instead of username
      username,
      password,
      role,
      setError,
      navigate,
      setName, // Pass setName instead of setUsername
      setUsername,
      setPassword,
      setRole,
    )
  }
  const handleViewButtonClick = () => {
    navigate('/operator-list') // Navigate to the OperatorList page
  }

  return (
    <div className="bg-body-tertiary d-flex align-items-center justify-content-center min-vh-85">
      <CContainer style={{ maxWidth: '700px' }} className="mt-4 mb-4">
        <CRow className="justify-content-center">
          <CCol md={8}>
            <CCardGroup>
              <CCard className="p-4">
                <CCardBody>
                  <CForm onSubmit={handleFormSubmit}>
                    <h1 className="mt-4 mb-4" style={{ fontSize: '26px' }}>
                      <b>ADD OPERATOR</b>
                    </h1>
                    <CInputGroup className="mb-3">
                      <CInputGroupText>
                        <CIcon icon={cilUser} />
                      </CInputGroupText>
                      <CFormInput
                        placeholder="Name"
                        autoComplete="name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                      />
                    </CInputGroup>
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
                    {/* <CInputGroup className="mb-3">
                      <CInputGroupText>
                        <CIcon icon={cilUser} />
                      </CInputGroupText>
                      <CDropdown>
                        <CDropdownToggle caret>
                          {role === 'manager' ? 'Manager' : 'Admin'}
                        </CDropdownToggle>
                        <CDropdownMenu>
                          <CDropdownItem onClick={() => setRole('manager')}>Manager</CDropdownItem>
                          <CDropdownItem onClick={() => setRole('admin')}>Admin</CDropdownItem>
                        </CDropdownMenu>
                      </CDropdown>
                    </CInputGroup> */}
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
                    {error && <div className="text-danger">{error}</div>}
                    <CRow className="gx-2">
                      {' '}
                      {/* Add the class "gx-2" to reduce horizontal gap */}
                      <CCol xs={6}>
                        <CButton type="submit" color="primary" className="px-4">
                          ADD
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

export default AddOperator
