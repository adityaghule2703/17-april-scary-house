import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  CContainer,
  CRow,
  CCol,
  CCard,
  CCardBody,
  CCardTitle,
  CButton,
  CCardImage,
  CCardText,
  CButtonGroup,
} from '@coreui/react'
import CIcon from '@coreui/icons-react'
import { cilPencil, cilTrash } from '@coreui/icons'
import { fetchData } from '../typography/ViewApi'
import { handleDeleteFunction } from '../typography/DeleteApi'

const MoviesList = () => {
  const [movies, setMovies] = useState([])
  const [filter, setFilter] = useState('all')
  const navigate = useNavigate()
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    // Fetch data from the API
    fetchMoviesData()
  }, [])

  const fetchMoviesData = async () => {
    await fetchData(
      'https://futuresind.com/scary-house-ticket-management/public/api/movies',
      setMovies,
      setLoading,
      setError,
    )
  }

  const handleDelete = async (id) => {
    handleDeleteFunction(
      `https://futuresind.com/scary-house-ticket-management/public/api/movies/${id}`,
      id,
      setMovies,
    )
  }

  const handleUpdate = (id) => {
    navigate(`/theme/updatemovie/${id}`)
  }

  const filteredMovies = filter === 'all' ? movies : movies.filter((movie) => movie.type === filter)

  if (loading) {
    return <div className="d-flex align-items-center justify-content-center">Loading...</div>
  }

  if (movies.length === 0) {
    return (
      <CContainer>
        <CRow className="justify-content-center">
          <CCol md="6">
            <CCard>
              <CCardBody className="text-center">
                <CCardTitle>No Movie is added yet</CCardTitle>
              </CCardBody>
            </CCard>
          </CCol>
        </CRow>
      </CContainer>
    )
  }

  return (
    <CContainer>
      <CRow className="justify-content-end mb-4">
        <CButtonGroup style={{ width: '35%' }}>
          <CButton color="primary" onClick={() => setFilter('all')} active={filter === 'all'}>
            All
          </CButton>
          <CButton color="primary" onClick={() => setFilter('9D')} active={filter === '9D'}>
            9D
          </CButton>
          <CButton color="primary" onClick={() => setFilter('360 VR')} active={filter === '360 VR'}>
            360VR
          </CButton>
          <CButton
            color="primary"
            onClick={() => setFilter('Interactive VR')}
            active={filter === 'Interactive VR'}
          >
            Interactive VR
          </CButton>
        </CButtonGroup>
      </CRow>
      <CRow className="gy-4 justify-content-center">
        {filteredMovies.map((movie, index) => (
          <CCol sm="6" md="4" lg="3" style={{ margin: '15px', width: '200px' }} key={index}>
            <div style={{ height: '300px', width: '200px' }}>
              <CCard style={{ width: '100%', height: '100%', overflow: 'hidden' }}>
                <CCardImage
                  orientation="top"
                  src={movie.image_url}
                  alt={`Image for ${movie.name}`}
                  style={{ width: '100%', objectFit: 'cover', height: '75%' }}
                />
                <CCardBody style={{ padding: '0px' }}>
                  <CCardTitle style={{ paddingLeft: '5px' }}>
                    <b>{movie.name.charAt(0).toUpperCase() + movie.name.slice(1)}</b>
                  </CCardTitle>
                  <CCardText style={{ paddingLeft: '15px' }}>{movie.ticket_price}₹</CCardText>
                  <CRow className="justify-content-end" style={{ marginTop: '30px' }}>
                    <CCol xs="auto" className="text-end">
                      <CIcon
                        icon={cilTrash}
                        style={{ color: 'red', height: '22px', width: '22px' }}
                        onClick={() => handleDelete(movie.id)}
                      />
                    </CCol>
                    <CCol xs="auto" className="text-end">
                      <CIcon
                        icon={cilPencil}
                        style={{ height: '22px', width: '22px', paddingRight: '5px' }}
                        onClick={() => handleUpdate(movie.id)}
                      />
                    </CCol>
                  </CRow>
                </CCardBody>
              </CCard>
            </div>
          </CCol>
        ))}
      </CRow>
    </CContainer>
  )
}

export default MoviesList
