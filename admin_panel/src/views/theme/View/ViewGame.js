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
import CIcon from '@coreui/icons-react'
import { cilTrash, cilPencil } from '@coreui/icons'
import { fetchData } from '../typography/ViewApi'
import { handleDeleteFunction } from '../typography/DeleteApi'

const GamesList = () => {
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

  const handleDelete = (id) => {
    handleDeleteFunction(
      `https://futuresind.com/scary-house-ticket-management/public/api/games/${id}`,
      id,
      setGames,
    )
  }

  const handleUpdate = (id) => {
    navigate(`/theme/updategame/${id}`)
    console.log('Update game with id:', id)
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
      <CRow className="gy-4 justify-content-center">
        {games.map((game, index) => (
          <CCol sm="6" md="4" lg="3" style={{ margin: '15px', width: '200px' }} key={index}>
            <div style={{ height: '300px', width: '200px', margin: 'auto' }}>
              <CCard style={{ width: '100%', height: '100%', overflow: 'hidden' }}>
                <CCardImage
                  orientation="top"
                  src={game.image_url}
                  alt={`Image for ${game.gameName}`}
                  style={{ width: '100%', objectFit: 'cover', height: '75%' }}
                />

                <CCardBody style={{ paddingLeft: '5px', padding: '0px' }}>
                  <CCardTitle style={{ paddingLeft: '5px' }}>
                    <b>{game.gameName.charAt(0).toUpperCase() + game.gameName.slice(1)}</b>
                  </CCardTitle>
                  <CCardText style={{ paddingLeft: '15px' }}>{game.ticketPrice}₹</CCardText>
                  <CRow className="justify-content-end" style={{ marginRight: '5px' }}>
                    <CCol xs="auto" className="text-end">
                      <CIcon
                        icon={cilTrash}
                        style={{ color: 'red', height: '22px', width: '22px', cursor: 'pointer' }}
                        onClick={() => handleDelete(game.id)}
                      />
                    </CCol>
                    <CCol xs="auto" className="text-end">
                      <CIcon
                        icon={cilPencil}
                        style={{
                          height: '22px',
                          width: '22px',
                          cursor: 'pointer',
                          marginRight: '5px',
                        }}
                        onClick={() => handleUpdate(game.id)}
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

export default GamesList
