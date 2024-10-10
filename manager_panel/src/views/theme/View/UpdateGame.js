import React, { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import CIcon from '@coreui/icons-react'
import {
  CButton,
  CCard,
  CCardBody,
  CCardGroup,
  CCol,
  CContainer,
  CForm,
  CFormInput,
  CFormCheck,
  CInputGroup,
  CInputGroupText,
  CRow,
  CDropdown,
  CDropdownToggle,
  CDropdownMenu,
  CDropdownItem,
} from '@coreui/react'
import { cilDollar, cilGamepad, cilImage, cilList, cilUser } from '@coreui/icons'
import ruleArray from '../../../data/GameRules'

const UpdateGameForm = () => {
  const [gameName, setGameName] = useState('')
  const [ticketPrice, setTicketPrice] = useState('')
  const [gameType, setGameType] = useState('single')
  const [gameImage, setGameImage] = useState(null)
  const [role, setRole] = useState('manager')
  const [error, setError] = useState('')
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const [selectedRules, setSelectedRules] = useState(new Array(ruleArray.length).fill(false))
  const { id } = useParams()
  const navigate = useNavigate()

  const toggleDropdown = () => setDropdownOpen(!dropdownOpen)

  useEffect(() => {
    fetchGameData()
  }, [id])

  const fetchGameData = async () => {
    try {
      const response = await fetch(
        `https://futuresind.com/scary-house-ticket-management/public/api/games/${id}`,
        {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
          },
        },
      )

      if (!response.ok) {
        throw new Error('Failed to fetch game data')
      }

      const data = await response.json()
      setGameName(data.gameName)
      setTicketPrice(data.ticketPrice)
      setGameType(data.gameType)
      setRole(data.role)
      const rulesArray = data.rules.split(', ')
      setSelectedRules(rulesArray.map((rule) => rulesArray.includes(rule)))
    } catch (error) {
      console.error('Error fetching game data:', error)
      setError('Failed to fetch game data')
    }
  }

  const handleFileChange = (event) => {
    const file = event.target.files[0]
    setGameImage(file)
  }

  const handleRuleChange = (index) => {
    const updatedRules = [...selectedRules]
    updatedRules[index] = !updatedRules[index]
    setSelectedRules(updatedRules)
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    try {
      const formData = new FormData()
      formData.append('gameName', gameName)
      formData.append('ticketPrice', ticketPrice)
      formData.append('gameType', gameType)
      formData.append('role', role)
      formData.append('gameImage', gameImage)
      // Append selected rules to formData
      const selectedRuleValues = selectedRules.map((rule, index) => (rule ? index + 1 : ''))
      formData.append('rules', selectedRuleValues.join(', '))

      const response = await fetch(
        `https://futuresind.com/scary-house-ticket-management/public/api/games/${id}`,
        {
          method: 'PUT',
          body: formData,
        },
      )

      if (!response.ok) {
        const errorMessage = await response.text() // Get error message from response
        throw new Error(`Failed to update game data: ${errorMessage}`)
      }

      navigate(`/theme/viewgame`)
    } catch (error) {
      console.error('Error updating game data:', error.message)
      setError('Failed to update game data')
    }
  }

  return (
    <div className="bg-body-tertiary d-flex align-items-center justify-content-center min-vh-85">
      <CContainer style={{ maxWidth: '700px' }} className="mt-4 mb-4">
        <CRow className="justify-content-center">
          <CCol md={8} style={{ width: '100%' }}>
            <CCardGroup>
              <CCard className="p-4">
                <CCardBody>
                  <CForm onSubmit={handleSubmit}>
                    <h1 className="mt-4 mb-4" style={{ fontSize: '26px' }}>
                      <b>UPDATE GAME</b>
                    </h1>
                    <CInputGroup className="mb-3">
                      <CInputGroupText>
                        <CIcon icon={cilGamepad} />
                      </CInputGroupText>
                      <CFormInput
                        placeholder="Game Name"
                        value={gameName}
                        onChange={(e) => setGameName(e.target.value)}
                      />
                    </CInputGroup>
                    <CInputGroup className="mb-3">
                      <CInputGroupText>
                        <CIcon icon={cilDollar} />
                      </CInputGroupText>
                      <CFormInput
                        placeholder="Ticket Price"
                        type="number"
                        value={ticketPrice}
                        onChange={(e) => setTicketPrice(e.target.value)}
                      />
                    </CInputGroup>
                    <CInputGroup className="mb-3">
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
                    </CInputGroup>
                    <CInputGroup className="mb-3">
                      <CInputGroupText>
                        <CIcon icon={cilList} />
                      </CInputGroupText>
                      <CDropdown isOpen={dropdownOpen} toggle={toggleDropdown}>
                        <CDropdownToggle caret>
                          {gameType === 'single' ? 'Single Player' : 'Multiplayer'}
                        </CDropdownToggle>
                        <CDropdownMenu>
                          <CDropdownItem onClick={() => setGameType('single')}>
                            Single Player
                          </CDropdownItem>
                          <CDropdownItem onClick={() => setGameType('multiplayer')}>
                            Multiplayer
                          </CDropdownItem>
                        </CDropdownMenu>
                      </CDropdown>
                    </CInputGroup>
                    <CInputGroup className="mb-3">
                      <CInputGroupText>
                        <CIcon icon={cilImage} />
                      </CInputGroupText>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleFileChange}
                        className="form-control" // Apply necessary Bootstrap or CoreUI styles
                      />
                    </CInputGroup>
                    {error && <div className="text-danger">{error}</div>}
                    <CRow className="gx-2">
                      <CCol xs={6}>
                        <CButton type="submit" color="primary" className="px-4">
                          UPDATE
                        </CButton>
                      </CCol>
                    </CRow>
                  </CForm>
                </CCardBody>
              </CCard>
              <CCard>
                <CCardBody style={{ alignContent: 'center' }}>
                  <h1 style={{ fontSize: '18px', fontWeight: 'bold' }}>GAME RULES</h1>
                  <CRow>
                    {ruleArray.map((rule, index) => (
                      <CCol key={index} xs={12}>
                        <CFormCheck
                          type="checkbox"
                          id={`featureCheckbox${index + 1}`}
                          label={rule}
                          checked={selectedRules[index]}
                          onChange={() => handleRuleChange(index)}
                        />
                      </CCol>
                    ))}
                  </CRow>
                </CCardBody>
              </CCard>
            </CCardGroup>
          </CCol>
        </CRow>
      </CContainer>
    </div>
  )
}

export default UpdateGameForm
