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
import { cilDollar, cilImage, cilList, cilMovie, cilClock } from '@coreui/icons'
import ruleArray from '../../../data/GameRules'

const UpdateMovie = () => {
  const navigate = useNavigate()
  const { id } = useParams()
  const [movieName, setMovieName] = useState('')
  const [ticketPrice, setTicketPrice] = useState('')
  const [movieDuration, setMovieDuration] = useState('')
  const [movieType, setMovieType] = useState('')
  const [movieImage, setMovieImage] = useState(null)
  const [movieImageUrl, setMovieImageUrl] = useState('')
  const [role, setRole] = useState('manager')
  const [selectedRules, setSelectedRules] = useState(new Array(ruleArray.length).fill(false))
  const [error, setError] = useState('')
  const [dropdownOpen, setDropdownOpen] = useState(false)

  const toggleDropdown = () => setDropdownOpen(!dropdownOpen)

  useEffect(() => {
    fetchMovieData()
  }, [id])

  const fetchMovieData = async () => {
    try {
      const response = await fetch(
        `https://futuresind.com/scary-house-ticket-management/public/api/movies/${id}`,
        {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
          },
        },
      )

      if (!response.ok) {
        throw new Error('Failed to fetch movie data')
      }

      const data = await response.json()
      setMovieName(data.name)
      setTicketPrice(data.ticket_price)
      setMovieDuration(data.movie_duration)
      setMovieType(data.type)
      setMovieImageUrl(data.image)
      setRole(data.role)
      const rulesArray = data.rules.split(', ')
      setSelectedRules(ruleArray.map((rule) => rulesArray.includes(rule)))
    } catch (error) {
      console.error('Error fetching movie data:', error)
      setError('Failed to fetch movie data')
    }
  }

  const handleFileChange = (event) => {
    const file = event.target.files[0]
    setMovieImage(file)
  }

  const handleRuleChange = (index) => {
    const updatedRules = [...selectedRules]
    updatedRules[index] = !updatedRules[index]
    setSelectedRules(updatedRules)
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
      const formData = new FormData()
      formData.append('name', movieName)
      formData.append('ticket_price', ticketPrice)
      formData.append('movie_duration', movieDuration)
      formData.append('type', movieType)
      if (movieImage) {
        formData.append('image', movieImage)
      }
      formData.append('role', role)
      formData.append('rules', selectedRulesString)

      const response = await fetch(
        `https://futuresind.com/scary-house-ticket-management/public/api/movies/${id}`,
        {
          method: 'PUT',
          body: formData,
        },
      )

      if (!response.ok) {
        throw new Error('Failed to update movie data')
      }

      navigate(`/movie/${id}`)
    } catch (error) {
      console.error('Error updating movie data:', error)
      setError('Failed to update movie data')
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
                      <b>UPDATE MOVIE</b>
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
                    {movieImageUrl && (
                      <div className="mb-3">
                        <img
                          src={`https://futuresind.com/scary-house-ticket-management/public/images/${movieImageUrl}`}
                          style={{ width: '100%', maxHeight: '300px', objectFit: 'cover' }}
                          alt={`${movieName} image`}
                        />
                      </div>
                    )}
                    {error && <div className="text-danger">{error}</div>}
                    <CRow className="gx-2">
                      <CCol xs={6}>
                        <CButton type="submit" color="primary" className="px-4">
                          Update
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

export default UpdateMovie
