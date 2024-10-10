/* eslint-disable prettier/prettier */
import React, { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import {
  CContainer,
  CRow,
  CCol,
  CCard,
  CCardBody,
  CCardTitle,
  CCardImage,
  CCardText,
  CButton,
} from '@coreui/react'
import { fetchData } from '../typography/ViewApi'

const TicketView = () => {
  const [games, setGames] = useState([])
  const [movies, setMovies] = useState([])
  const [filteredData, setFilteredData] = useState([])
  const navigate = useNavigate()
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const { id } = useParams()
  const [selectedType, setSelectedType] = useState('9D') // Default selection set to 'games'

  useEffect(() => {
    fetchGamesData()
    fetchMoviesData()
  }, [])

  useEffect(() => {
    filterData()
  }, [selectedType, games, movies])

  const fetchGamesData = async () => {
    await fetchData(
      `https://futuresind.com/scary-house-ticket-management/public/api/games?`,
      setGames,
      setLoading,
      setError,
    )
  }

  const fetchMoviesData = async () => {
    await fetchData(
      'https://futuresind.com/scary-house-ticket-management/public/api/movies',
      setMovies,
      setLoading,
      setError,
    )
  }

  const handleNavigate = (id) => {
    navigate(`/theme/gameticket/${id}`)
  }

  const handleMovieNavigate = (id) => {
    navigate(`/theme/movieticketprint/${id}`)
  }

  const filterData = () => {
    if (selectedType === 'games') {
      setFilteredData(games)
    } else {
      const filteredMovies = movies.filter((movie) => movie.type === selectedType)
      setFilteredData(filteredMovies)
    }
  }

  const handleTypeToggle = (type) => {
    setSelectedType(type === selectedType ? null : type)
  }

  if (loading) {
    return <div className="d-flex align-items-center justify-content-center">Loading...</div>
  }

  if (error || (games.length === 0 && movies.length === 0)) {
    return (
      <CContainer>
        <CCard>
          <CCardBody style={{ textAlign: 'center' }}>
            <CCardTitle>No Games or Movies are available</CCardTitle>
          </CCardBody>
        </CCard>
      </CContainer>
    )
  }

  return (
    <CContainer>
      <div className="mb-4 d-flex justify-content-end">
        <CButton
          color={selectedType === 'games' ? 'primary' : 'secondary'}
          className="me-2"
          onClick={() => handleTypeToggle('games')}
        >
          Games
        </CButton>
        <CButton
          color={selectedType === '9D' ? 'primary' : 'secondary'}
          className="me-2"
          onClick={() => handleTypeToggle('9D')}
        >
          9D
        </CButton>
        <CButton
          color={selectedType === '360 VR' ? 'primary' : 'secondary'}
          className="me-2"
          onClick={() => handleTypeToggle('360 VR')}
        >
          360 VR
        </CButton>
        <CButton
          color={selectedType === 'Interactive VR' ? 'primary' : 'secondary'}
          onClick={() => handleTypeToggle('Interactive VR')}
        >
          Interactive VR
        </CButton>
      </div>
      <CRow className="gy-4 justify-content-center">
        {filteredData.map((item, index) => (
          <CCol sm="6" md="4" lg="3" key={index} style={{ margin: '15px', width: '200px' }}>
            <CCard
              style={{ width: '200px', height: '300px', overflow: 'hidden' }}
              onClick={() =>
                selectedType === 'games' ? handleNavigate(item.id) : handleMovieNavigate(item.id)
              }
            >
              <CCardImage
                orientation="top"
                src={selectedType === 'games' ? item.image_url : item.image_url}
                alt={`Image for ${selectedType === 'games' ? item.gameName : item.name}`}
                style={{ width: '100%', objectFit: 'cover', height: '75%' }}
              />
              <CCardBody style={{ padding: '10px' }}>
                <CCardTitle>
                  <b>
                    {selectedType === 'games'
                      ? (item.gameName || 'Unknown').charAt(0).toUpperCase() +
                        (item.gameName || 'Unknown').slice(1)
                      : (item.name || 'Unknown').charAt(0).toUpperCase() +
                        (item.name || 'Unknown').slice(1)}
                  </b>
                </CCardTitle>
                <CCardText>
                  {(selectedType === 'games' ? item.ticketPrice : item.ticket_price) || 'Unknown'}₹
                </CCardText>
              </CCardBody>
            </CCard>
          </CCol>
        ))}
      </CRow>
    </CContainer>
  )
}

export default TicketView
