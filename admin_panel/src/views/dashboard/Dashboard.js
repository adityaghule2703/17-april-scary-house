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
import WidgetsDropdown from '../widgets/WidgetsDropdown'
import MainChart from './MainChart'

const ManagerDashboard = () => {
  const [selectedToggle, setSelectedToggle] = useState('Month') // State to manage the selected toggle
  const [combinedData, setCombinedData] = useState([])

  // Function to handle toggle click
  const handleToggleClick = (value) => {
    setSelectedToggle(value)
  }

  // Function to generate date range text based on toggle value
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
        'https://futuresind.com/scary-house-ticket-management/public/api/daywise',
      )
      const data = await response.json()

      // Extract total_tickets, total_net_collection, and total_games from each object in the data array
      const totalData = data.map((item) => ({
        month: item.date,
        totalTickets: item.total_tickets,
        totalCash: item.total_cash_payments,
        totalDigital: item.total_digital_payments,
        totalNetCollection: item.net_total,
        totalGames: item.total_games,
      }))

      return totalData
    } catch (error) {
      console.error('Error fetching total tickets and month:', error)
      throw error // Optional: re-throw the error for handling by the caller
    }
  }

  async function fetchTotalMovieTicketsAndMonth() {
    try {
      const response = await fetch(
        'https://futuresind.com/scary-house-ticket-management/public/api/tickets/daywisess',
      )
      const responseData = await response.json()

      // Extract movie data from the response
      const movieData = responseData.movie_data

      // Extract total_tickets, total_collection, and total_movie_count from each object in the data array
      const totalData = movieData.map((item) => ({
        month: item.date,
        totalTickets: parseInt(item.total_tickets),
        totalCollection: parseFloat(item.total_collection),
        totalCash: parseFloat(item.total_cash_payments),
        totalDigital: parseFloat(item.total_digital_payments),
        totalMovieCount: parseInt(item.total_movie_count),
      }))

      return totalData
    } catch (error) {
      console.error('Error fetching total tickets and month:', error)
      throw error // Optional: re-throw the error for handling by the caller
    }
  }

  // Function to calculate percentage change compared to the last month
  function calculatePercentageChange(currentValue, lastValue) {
    if (lastValue === 0) return 0 // Avoid division by zero
    const percentageChange = ((currentValue - lastValue) / lastValue) * 100
    return Math.round(percentageChange * 100) / 100 // Round to two decimal places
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
              totalCash: gameItem.totalCash,
              totalDigital: gameItem.totalDigital,
              totalNetCollection: gameItem.totalNetCollection,
              totalGames: gameItem.totalGames,
            },
            movie: {
              totalTickets: movieItem.totalTickets || 0,
              totalCash: movieItem.totalCash || 0,
              totalDigital: movieItem.totalDigital || 0,
              totalCollection: movieItem.totalCollection || 0,
              totalMovieCount: movieItem.totalMovieCount || 0,
            },
          }
        })

        // Calculate percentage change compared to the previous month
        const combinedWithPercentageChange = combined.map((item, index) => {
          const lastMonthData = index === 0 ? item : combined[index - 1]

          return {
            ...item,
            game: {
              ...item.game,
              percentTickets: calculatePercentageChange(
                item.game.totalTickets,
                lastMonthData.game.totalTickets || item.game.totalTickets,
              ),
              percentNetCollection: calculatePercentageChange(
                item.game.totalNetCollection,
                lastMonthData.game.totalNetCollection || item.game.totalNetCollection,
              ),
              percentGames: calculatePercentageChange(
                item.game.totalGames,
                lastMonthData.game.totalGames || item.game.totalGames,
              ),
            },
            movie: {
              ...item.movie,
              percentTickets: calculatePercentageChange(
                item.movie.totalTickets,
                lastMonthData.movie.totalTickets || item.movie.totalTickets,
              ),
              percentCollection: calculatePercentageChange(
                item.movie.totalCollection,
                lastMonthData.movie.totalCollection || item.movie.totalCollection,
              ),
              percentMovieCount: calculatePercentageChange(
                item.movie.totalMovieCount,
                lastMonthData.movie.totalMovieCount || item.movie.totalMovieCount,
              ),
            },
          }
        })

        setCombinedData(combinedWithPercentageChange.slice(-3))
      } catch (error) {
        console.error('Error fetching data:', error)
      }
    }

    fetchData()
  }, [])

  return (
    <>
      <WidgetsDropdown className="mb-4" />
      <CCard className="mb-4">
        <CCardBody>
          <CRow>
            <CCol xs={12} sm={5}>
              <h4 id="traffic" className="card-title mb-0">
                Traffic
              </h4>
              <div className="small text-body-secondary">{getDateRangeText(selectedToggle)}</div>
            </CCol>
            <CCol xs={12} sm={7} className="d-none d-md-block">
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
                xs={12}
                key={index}
                style={{
                  border: '1px solid #ccc',
                  borderRadius: '5px',
                  padding: '10px',
                  textAlign: 'start',
                  marginLeft: '10px',
                  maxWidth: '30%',
                }}
              >
                <div className="text-body-secondary" style={{ fontWeight: 'bold' }}>
                  {item.month}
                </div>
                <div style={{ textAlign: 'start' }}>Game</div>
                <div className="fw-semibold text-truncate">
                  {item.game.totalTickets} Customers ({item.game.percentTickets}%)
                </div>
                <div className="fw-semibold text-truncate">{item.game.totalCash} ₹ cash</div>
                <div className="fw-semibold text-truncate">{item.game.totalDigital} ₹ digital</div>
                <div className="fw-semibold text-truncate">
                  {item.game.totalNetCollection} ₹ total({item.game.percentNetCollection}%)
                </div>
                <div className="fw-semibold text-truncate">
                  {item.game.totalGames} Games ({item.game.percentGames}%)
                </div>
                <CProgress thin className="mt-2" color="success" value={item.game.percentTickets} />

                <div style={{ textAlign: 'start', marginTop: '10px' }}>Movie</div>
                <div className="fw-semibold text-truncate">
                  {item.movie.totalTickets} Customers ({item.movie.percentTickets}%)
                </div>
                <div className="fw-semibold text-truncate">{item.movie.totalCash} ₹ cash</div>
                <div className="fw-semibold text-truncate">{item.movie.totalDigital} ₹ digital</div>
                <div className="fw-semibold text-truncate">
                  {item.movie.totalCollection} ₹ total ({item.movie.percentCollection}%)
                </div>
                <div className="fw-semibold text-truncate">
                  {item.movie.totalMovieCount} Movies ({item.movie.percentMovieCount}%)
                </div>
                <CProgress thin className="mt-2" color="danger" value={item.movie.percentTickets} />
              </CCol>
            ))}
          </CRow>
        </CCardFooter>
      </CCard>
    </>
  )
}

export default ManagerDashboard
