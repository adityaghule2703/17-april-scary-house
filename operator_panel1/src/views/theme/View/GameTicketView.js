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
} from '@coreui/react'
import { fetchData } from '../typography/ViewApi'

const GameTicketView = () => {
  const [games, setGames] = useState([])
  const navigate = useNavigate()
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const { id } = useParams()

  useEffect(() => {
    // Fetch data from the API
    fetchGamesData()
  }, [])

  const fetchGamesData = async () => {
    await fetchData(
      `https://futuresind.com/scary-house-ticket-management/public/api/games?`,
      setGames,
      setLoading,
      setError,
    )
  }

  const handleNavigate = (id) => {
    navigate(`/theme/gameticket/${id}`)
  }

  if (loading) {
    return <div className="d-flex align-items-center justify-content-center">Loading...</div>
  }

  if (error || games.length === 0) {
    return (
      <CContainer>
        <CCard>
          <CCardBody style={{ textAlign: 'center' }}>
            <CCardTitle>No Game is available</CCardTitle>
          </CCardBody>
        </CCard>
      </CContainer>
    )
  }

  return (
    <CContainer>
      <CRow className="gy-4">
        {' '}
        {/* gy-4 adds vertical spacing between rows */}
        {games.map((game, index) => (
          <CCol sm="6" md="4" lg="3" style={{ marginBottom: '15px' }} key={index}>
            <CCard
              onClick={() => handleNavigate(game.id)}
              style={{ width: '100%', height: '200px', overflow: 'hidden' }}
            >
              <CCardImage
                orientation="top"
                src={game.image_url} // Use the field containing the image URL from the API response
                alt={`Image for ${game.gameName}`} // Provide a descriptive alt text for accessibility
                style={{ width: '100%', objectFit: 'cover', height: '130px' }}
              />
              <CCardBody style={{ padding: '10px' }}>
                <CCardTitle>
                  <b>{game.gameName.charAt(0).toUpperCase() + game.gameName.slice(1)}</b>
                </CCardTitle>
                <CCardText>{game.ticketPrice}₹</CCardText>
              </CCardBody>
            </CCard>
          </CCol>
        ))}
      </CRow>
    </CContainer>
  )
}

export default GameTicketView
