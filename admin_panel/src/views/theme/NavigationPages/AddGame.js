import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { handleGameSubmit } from '../Service/GameApi'
import CIcon from '@coreui/icons-react'
import {
  CButton,
  CCard,
  CCardBody,
  CCardGroup,
  CCol,
  CContainer,
  CForm,
  CFormCheck,
  CFormInput,
  CInputGroup,
  CInputGroupText,
  CRow,
  CDropdown,
  CDropdownToggle,
  CDropdownMenu,
  CDropdownItem,
} from '@coreui/react'
import { cilDollar, cilGamepad, cilImage, cilList } from '@coreui/icons'
import ruleArray from '../../../data/GameRules' // Adjust the import path accordingly

const AddGameForm = () => {
  const navigate = useNavigate()
  const [gameName, setGameName] = useState('')
  const [ticketPrice, setTicketPrice] = useState('')
  const [gameType, setGameType] = useState('single')
  const [gameImage, setGameImage] = useState('')
  const [role, setRole] = useState('admin')
  const [selectedRules, setSelectedRules] = useState([])
  const [error, setError] = useState('')
  const [dropdownOpen, setDropdownOpen] = useState(false)

  const toggleDropdown = () => setDropdownOpen(!dropdownOpen)

  const handleFileChange = (event) => {
    const file = event.target.files[0] // Get the first file selected by the user
    setGameImage(file) // Update the state with the selected file
  }

  const handleRuleChange = (index) => {
    const updatedRules = [...selectedRules]
    updatedRules[index] = !updatedRules[index]
    setSelectedRules(updatedRules)
  }

  const handleSubmit = async (event) => {
    event.preventDefault()

    const selectedRulesString = selectedRules
      .map((isSelected, index) => (isSelected ? ruleArray[index] : null))
      .filter(Boolean)
      .join(', ')

    await handleGameSubmit(
      'https://futuresind.com/scary-house-ticket-management/public/api/games',
      'POST',
      gameName,
      ticketPrice,
      gameType,
      gameImage,
      role,
      selectedRulesString,
      setError,
      navigate,
      setGameName,
      setTicketPrice,
      setGameType,
      setGameImage,
      setRole,
      setSelectedRules,
    )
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
                      <b>ADD GAME</b>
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
                          ADD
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

export default AddGameForm
