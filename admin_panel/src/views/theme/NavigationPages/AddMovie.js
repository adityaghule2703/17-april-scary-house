// AddMovieForm.js

import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { handleMovieSubmit } from '../Service/MovieApi'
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
import { cilDollar, cilMovie, cilImage, cilList, cilClock } from '@coreui/icons'
import ruleArray from '../../../data/GameRules'

const AddMovieForm = () => {
  const navigate = useNavigate()
  const [movieName, setMovieName] = useState('')
  const [ticketPrice, setTicketPrice] = useState('')
  const [movieDuration, setMovieDuration] = useState('')
  const [movieType, setMovieType] = useState('')
  const [movieImage, setMovieImage] = useState('')
  const [role, setRole] = useState('admin')
  const [selectedRules, setSelectedRules] = useState([])
  const [error, setError] = useState('')
  const [dropdownOpen, setDropdownOpen] = useState(false)

  const toggleDropdown = () => setDropdownOpen(!dropdownOpen)

  const handleFileChange = (event) => {
    const file = event.target.files[0]
    setMovieImage(file)
  }

  const handleGenreChange = (index) => {
    const updatedGenres = [...selectedRules]
    updatedGenres[index] = !updatedGenres[index]
    setSelectedRules(updatedGenres)
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (!movieType) {
      setError('Please select a movie type.')
      return
    }

    const selectedRulesString = selectedRules
      .map((isSelected, index) => (isSelected ? ruleArray[index] : null))
      .filter(Boolean)
      .join(', ')

    try {
      await handleMovieSubmit(
        'https://futuresind.com/scary-house-ticket-management/public/api/movies',
        movieName,
        ticketPrice,
        movieType,
        movieImage,
        role,
        movieDuration,
        selectedRulesString,
        setError,
        navigate,
        setMovieName,
        setTicketPrice,
        setMovieType,
        setMovieImage,
        setRole,
        setMovieDuration,
        setSelectedRules,
      )
    } catch (error) {
      console.error('Error submitting movie:', error)
      setError('Failed to submit movie. Please try again.')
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
                      <b>ADD MOVIE</b>
                    </h1>
                    <CInputGroup className="mb-3">
                      <CInputGroupText>
                        <CIcon icon={cilMovie} />
                      </CInputGroupText>
                      <CFormInput
                        placeholder="Movie Name"
                        value={movieName}
                        onChange={(e) => setMovieName(e.target.value)}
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
                        <CIcon icon={cilClock} />
                      </CInputGroupText>
                      <CFormInput
                        type="text"
                        placeholder="Movie Duration"
                        value={movieDuration}
                        onChange={(e) => setMovieDuration(e.target.value)}
                      />
                    </CInputGroup>
                    <CInputGroup className="mb-3">
                      <CInputGroupText>
                        <CIcon icon={cilList} />
                      </CInputGroupText>
                      <CDropdown isOpen={dropdownOpen} toggle={toggleDropdown}>
                        <CDropdownToggle caret>{movieType || 'Select Movie Type'}</CDropdownToggle>
                        <CDropdownMenu>
                          <CDropdownItem onClick={() => setMovieType('9D')}>9D</CDropdownItem>
                          <CDropdownItem onClick={() => setMovieType('Interactive VR')}>
                            Interactive VR
                          </CDropdownItem>
                          <CDropdownItem onClick={() => setMovieType('360 VR')}>
                            360 VR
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
                        className="form-control"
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
                  <h1 style={{ fontSize: '18px', fontWeight: 'bold' }}>MOVIE RULES</h1>
                  <CRow>
                    {ruleArray.map((rule, index) => (
                      <CCol key={index} xs={12}>
                        <CFormCheck
                          type="checkbox"
                          id={`ruleCheckbox${index + 1}`}
                          label={rule}
                          checked={selectedRules[index]}
                          onChange={() => handleGenreChange(index)}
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

export default AddMovieForm

// MovieApi.js
