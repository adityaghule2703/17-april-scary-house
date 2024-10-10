import React, { useEffect, useState } from 'react'
import classNames from 'classnames'
import {
  CButton,
  CButtonGroup,
  CCard,
  CCardBody,
  CCardFooter,
  CCol,
  CProgress,
  CRow,
} from '@coreui/react'
import CIcon from '@coreui/icons-react'
import { cilCloudDownload, cilGamepad } from '@coreui/icons'
// import WidgetsDropdown from '../widgets/WidgetsDropdown'
import MainChart from './MainChart'
import WidgetsDropdownCopy from '../widgets/WidgetsDropdownCopy'

const MallDashboard = () => {
  const [selectedToggle, setSelectedToggle] = useState('Month') // State to manage the selected toggle
  const [combinedData, setCombinedData] = useState([])

  // Function to handle toggle click
  const handleToggleClick = (value) => {
    setSelectedToggle(value)
  }

  const getDateRangeText = (toggle) => {
    if (toggle === 'Day') {
      return 'The Week Days'
    } else if (toggle === 'Month') {
      return 'January - December'
    } else {
      return 'Years'
    }
  }

  async function fetchTotalGameTicketsAndMonth() {
    try {
      const response = await fetch(
        'https://futuresind.com/scary-house-ticket-management/public/api/monthwise',
      )
      const data = await response.json()

      return data.map((item) => ({
        month: item.month_name,
        totalTickets: item.total_tickets, // Reduce total tickets by 30%
        totalNetCollection: item.net_total, // Reduce net total by 30%
        totalGames: item.total_games, // Reduce total games by 30%
      }))
    } catch (error) {
      console.error('Error fetching total tickets and month:', error)
      throw error
    }
  }

  async function fetchTotalMovieTicketsAndMonth() {
    try {
      const response = await fetch(
        'https://futuresind.com/scary-house-ticket-management/public/api/tickets/monthwisess',
      )
      const responseData = await response.json()

      const movieData = responseData.movie_data

      return movieData.map((item) => ({
        month: item.month,
        totalTickets: item.total_tickets, // Reduce total tickets by 30%
        totalCollection: item.total_collection, // Reduce net total by 30%
        totalMovieCount: item.total_movie_count, // Reduce total movies by 30%
      }))
    } catch (error) {
      console.error('Error fetching total tickets and month:', error)
      throw error
    }
  }

  useEffect(() => {
    async function fetchData() {
      try {
        const gameData = await fetchTotalGameTicketsAndMonth()
        const movieData = await fetchTotalMovieTicketsAndMonth()

        // Combine data based on the month
        const combined = gameData.map((gameItem) => {
          const movieItem = movieData.find((movie) => movie.month === gameItem.month) || {}

          return {
            month: gameItem.month,
            game: {
              totalTickets: gameItem.totalTickets,
              totalNetCollection: gameItem.totalNetCollection,
              totalGames: gameItem.totalGames,
            },
            movie: {
              totalTickets: movieItem.totalTickets || 0,
              totalCollection: movieItem.totalCollection || 0,
              totalMovieCount: movieItem.totalMovieCount || 0,
            },
          }
        })

        setCombinedData(combined)
      } catch (error) {
        console.error('Error fetching data:', error)
      }
    }

    fetchData()
  }, [])

  return (
    <>
      <WidgetsDropdownCopy className="mb-4" />
      <CCard className="mb-4">
        <CCardBody>
          <CRow>
            <CCol sm={5}>
              <h4 id="traffic" className="card-title mb-0">
                Traffic
              </h4>
              <div className="small text-body-secondary">{getDateRangeText(selectedToggle)}</div>
            </CCol>
            <CCol sm={7} className="d-none d-md-block">
              <CButtonGroup className="float-end me-3">
                {['Day', 'Month', 'Year'].map((value) => (
                  <CButton
                    color="outline-secondary"
                    key={value}
                    className="mx-0"
                    active={selectedToggle === value} // Set active based on selectedToggle state
                    onClick={() => handleToggleClick(value)} // Handle toggle click
                  >
                    {value}
                  </CButton>
                ))}
              </CButtonGroup>
            </CCol>
          </CRow>
          <MainChart toggle={selectedToggle} />{' '}
          {/* Pass selected toggle value to MainChart component */}
        </CCardBody>
        <CCardFooter>
          <CRow
            xs={{ cols: 1, gutter: 4 }}
            sm={{ cols: 2 }}
            lg={{ cols: 4 }}
            xl={{ cols: 5 }}
            className="mb-2 text-center"
          >
            {combinedData.map((item, index) => (
              <CCol
                className={classNames({
                  'd-none d-xl-block': index + 1 === combinedData.length,
                })}
                key={index}
                style={{
                  border: '1px solid #ccc',
                  borderRadius: '5px',
                  padding: '10px',
                  textAlign: 'start',
                  marginLeft: '10px',
                  maxWidth: '80%',
                }}
              >
                <div className="text-body-secondary" style={{ fontWeight: 'bold' }}>
                  {item.month}
                </div>
                <div style={{ textAlign: 'start' }}>Game</div>
                <div className="fw-semibold text-truncate">{item.game.totalTickets} Customers</div>
                <div className="fw-semibold text-truncate">{item.game.totalNetCollection} ₹</div>
                <div className="fw-semibold text-truncate">{item.game.totalGames} Games</div>
                <CProgress thin className="mt-2" color="success" value={item.game.totalTickets} />

                <div style={{ textAlign: 'start', marginTop: '10px' }}>Movie</div>
                <div className="fw-semibold text-truncate">{item.movie.totalTickets} Customers</div>
                <div className="fw-semibold text-truncate">{item.movie.totalCollection} ₹</div>
                <div className="fw-semibold text-truncate">{item.movie.totalMovieCount} Movies</div>
                <CProgress thin className="mt-2" color="danger" value={item.movie.totalTickets} />
              </CCol>
            ))}
          </CRow>
        </CCardFooter>
      </CCard>
    </>
  )
}

export default MallDashboard
