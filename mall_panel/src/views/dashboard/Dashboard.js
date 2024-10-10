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

const Dashboard = () => {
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
        'https://3dresto.in/scary-house-ticket-management/public/api/monthwise',
      )
      const data = await response.json()

      return data.map((item) => ({
        month: item.month_name,
        totalTickets: Math.round(item.total_tickets * 0.7), // Reduce total tickets by 30%
        totalNetCollection: Math.round(item.net_total * 0.7), // Reduce net total by 30%
        totalGames: Math.round(item.total_games * 0.7), // Reduce total games by 30%
      }))
    } catch (error) {
      console.error('Error fetching total tickets and month:', error)
      throw error
    }
  }

  async function fetchTotalMovieTicketsAndMonth() {
    try {
      const response = await fetch(
        'https://3dresto.in/scary-house-ticket-management/public/api/tickets/monthwisess',
      )
      const responseData = await response.json()

      const movieData = responseData.movie_data

      return movieData.map((item) => ({
        month: item.month,
        totalTickets: Math.round(item.total_tickets * 0.7), // Reduce total tickets by 30%
        totalCollection: Math.round(item.total_collection * 0.7), // Reduce net total by 30%
        totalMovieCount: Math.round(item.total_movie_count * 0.7), // Reduce total movies by 30%
      }))
    } catch (error) {
      console.error('Error fetching total tickets and month:', error)
      throw error
    }
  }

  // Function to calculate percentage change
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

        setCombinedData(combinedWithPercentageChange)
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
                }}
              >
                <div className="text-body-secondary" style={{ fontWeight: 'bold' }}>
                  {item.month}
                </div>
                <div style={{ textAlign: 'start' }}>Game</div>
                <div className="fw-semibold text-truncate">
                  {item.game.totalTickets} Customers ({item.game.percentTickets}%)
                </div>
                <div className="fw-semibold text-truncate">
                  {item.game.totalNetCollection} ₹ ({item.game.percentNetCollection}%)
                </div>
                <div className="fw-semibold text-truncate">
                  {item.game.totalGames} Games ({item.game.percentGames}%)
                </div>
                <CProgress thin className="mt-2" color="success" value={item.game.percentTickets} />

                <div style={{ textAlign: 'start', marginTop: '10px' }}>Movie</div>
                <div className="fw-semibold text-truncate">
                  {item.movie.totalTickets} Customers ({item.movie.percentTickets}%)
                </div>
                <div className="fw-semibold text-truncate">
                  {item.movie.totalCollection} ₹ ({item.movie.percentCollection}%)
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

export default Dashboard
