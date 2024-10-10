import React, { useEffect, useRef, useState } from 'react'
import PropTypes from 'prop-types'
import {
  CRow,
  CCol,
  CDropdown,
  CDropdownMenu,
  CDropdownItem,
  CDropdownToggle,
  CWidgetStatsA,
} from '@coreui/react'
import { getStyle } from '@coreui/utils'
import { CChartBar, CChartLine } from '@coreui/react-chartjs'
import CIcon from '@coreui/icons-react'
import {
  cilArrowBottom,
  cilArrowTop,
  cilCash,
  cilDollar,
  cilMoney,
  cilOptions,
  cilPeople,
} from '@coreui/icons'
import {
  FetchCustomers,
  fetchCustomerGraph,
  fetchGameData,
  fetchGameName,
  fetchMovieName,
  fetchPayments,
} from '../theme/typography/fetchCustomers'

const WidgetsDropdown = (props) => {
  const widgetChartRef1 = useRef(null)
  const widgetChartRef2 = useRef(null)
  const [dailyCustomers, setDailyCustomers] = useState(null)
  const [game, setGame] = useState([])
  const [movie, setMovie] = useState([])
  const [gameData, setGameData] = useState([])
  const [movieData, setMovieData] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [selectedGame, setSelectedGame] = useState('')
  const [selectedMovie, setSelectedMovie] = useState('')

  const fetchGames = async () => {
    try {
      const endpoint = 'https://3dresto.in/scary-house-ticket-management/public/api/games?'
      const data = await fetchGameName(endpoint)

      setGame(data)
    } catch (error) {
      console.error('Error fetching game data:', error)
    }
  }

  useEffect(() => {
    fetchGames()
  }, [])

  useEffect(() => {
    fetchMovies()
  }, [])

  const handleGameSelect = async (selectedGame) => {
    setSelectedGame(selectedGame)
    await fetchGamesData(selectedGame) // Fetch game data for the selected game
  }

  const fetchGamesData = async (selectedGame) => {
    try {
      if (!selectedGame) {
        console.error('Selected game is invalid')
        return
      }

      const today = new Date().toISOString().slice(0, 10) // Get today's date in 'YYYY-MM-DD' format
      const endpoint = `https://3dresto.in/scary-house-ticket-management/public/api/daily`
      const response = await fetch(endpoint)
      const responseData = await response.json()

      if (!response.ok) {
        throw new Error(`Failed to fetch data: ${responseData.message}`)
      }

      const { game_data } = responseData

      if (!game_data || !Array.isArray(game_data)) {
        console.error('Daily data is not available or not in the expected format:', responseData)
        throw new Error('Daily data is not available or not in the expected format')
      }

      const daily_data = game_data.filter((entry) => entry.date === today)

      if (daily_data.length > 0) {
        // Assuming you want to process all entries for the selected game and date
        const specificObjects = daily_data.filter(
          (entry) => entry.game_name.toLowerCase() === selectedGame.toLowerCase(),
        )

        if (specificObjects.length > 0) {
          // Apply reduction logic to each specific object
          const reducedData = specificObjects.map((entry) => ({
            ...entry,
            total_tickets: Math.round(entry.total_tickets * 0.7),
            total_collection: Math.round(entry.total_collection * 0.7),
          }))

          // Set the reduced data to gameData state
          setGameData(reducedData)
        } else {
          // Handle case when no data is found
          setGameData(null) // Reset gameData state when no data is found
        }
      } else {
        // Handle case when no data is available for today
        setGameData(null) // Reset gameData state when no data is found
      }
    } catch (error) {
      console.error('Error fetching game data:', error)
      // Handle error
      setGameData(null) // Reset gameData state on error
    }
  }

  useEffect(() => {}, [gameData]) //

  const fetchMovies = async () => {
    try {
      const endpoint = 'https://3dresto.in/scary-house-ticket-management/public/api/movies'
      const data = await fetchMovieName(endpoint, setGame, setLoading, setError)

      if (Array.isArray(data)) {
        // Transform data if necessary
        const transformedData = data.map((item) => ({
          x: new Date(item.day).toLocaleDateString(),
          y: parseInt(item.total_tickets),
        }))
      }
      setMovie(data)
    } catch (error) {
      console.error('Error fetching Movie data:', error)
    }
  }

  const fetchMoviesData = async (selectedMovie) => {
    try {
      if (!selectedMovie) {
        console.error('Selected Movie is invalid')
        return
      }

      const today = new Date().toISOString().slice(0, 10) // Get today's date in 'YYYY-MM-DD' format
      const endpoint =
        'https://3dresto.in/scary-house-ticket-management/public/api/tickets/permanent/daily'
      const response = await fetch(endpoint)
      const responseData = await response.json()

      // Find the object corresponding to the selected movie and today's date
      const specificObject = responseData.tickets_per_day.find(
        (entry) => entry.movie_name === selectedMovie && entry.date === today,
      )

      if (specificObject) {
        // Apply reduction logic to the specific object
        const reducedData = {
          ...specificObject,
          total_tickets: Math.round(specificObject.total_tickets * 0.7),
          total_collection: Math.round(specificObject.total_collection * 0.7),
        }
        // Set the specific object with reduced values to movieData state
        setMovieData(reducedData)
      } else {
        // Handle case when no data is found
      }
    } catch (error) {
      console.error('Error fetching movie data:', error)
      // Handle error
    }
  }
  useEffect(() => {
    document.documentElement.addEventListener('ColorSchemeChange', () => {})
  }, [])

  useEffect(() => {
    document.documentElement.addEventListener('ColorSchemeChange', () => {
      if (widgetChartRef1.current) {
        setTimeout(() => {
          widgetChartRef1.current.data.datasets[0].pointBackgroundColor = getStyle('--cui-primary')
          widgetChartRef1.current.update()
        })
      }

      if (widgetChartRef2.current) {
        setTimeout(() => {
          widgetChartRef2.current.data.datasets[0].pointBackgroundColor = getStyle('--cui-info')
          widgetChartRef2.current.update()
        })
      }
    })
  }, [widgetChartRef1, widgetChartRef2])

  const handleMovieSelect = async (selectedMovie) => {
    setSelectedMovie(selectedMovie)
    await fetchMoviesData(selectedMovie)
  }

  const handleGameCollectionSelect = async (selectedGame) => {
    setSelectedGame(selectedGame)
    await fetchGamesData(selectedGame)
  }

  return (
    <CRow className={props.className} xs={{ gutter: 4 }}>
      <CCol sm={6} xl={4} xxl={3}>
        <CWidgetStatsA
          color="info"
          value={
            gameData ? (
              <>
                {gameData[0] && gameData[0].total_tickets ? gameData[0].total_tickets : 0}{' '}
                <span className="fs-6 fw-normal">
                  <CIcon icon={cilPeople} />
                </span>
              </>
            ) : (
              'No data available'
            )
          }
          title={`${selectedGame}- Customers`}
          action={
            <CDropdown alignment="end">
              <CDropdownToggle color="transparent" caret={false} className="text-white p-0">
                <CIcon icon={cilOptions} />
              </CDropdownToggle>
              <CDropdownMenu>
                {game.length === 0 ? (
                  <CDropdownItem disabled>No Game is available</CDropdownItem>
                ) : (
                  game.map((gameItem) => (
                    <CDropdownItem
                      key={gameItem.id}
                      onClick={() => handleGameSelect(gameItem.gameName)}
                    >
                      {gameItem.gameName}
                    </CDropdownItem>
                  ))
                )}
              </CDropdownMenu>
            </CDropdown>
          }
          chart={
            <CChartLine
              ref={widgetChartRef2}
              className="mt-3 mx-3"
              style={{ height: '70px' }}
              data={{
                labels: ['January', 'February', 'March', 'April', 'May', 'June', 'July'],
                datasets: [
                  {
                    label: 'My First dataset',
                    backgroundColor: 'transparent',
                    borderColor: 'rgba(255,255,255,.55)',
                    pointBackgroundColor: getStyle('--cui-info'),
                    data: [1, 18, 9, 17, 34, 22, 11],
                  },
                ],
              }}
              options={{
                plugins: { legend: { display: false } },
                maintainAspectRatio: false,
                scales: {
                  x: {
                    border: { display: false },
                    grid: { display: false, drawBorder: false },
                    ticks: { display: false },
                  },
                  y: {
                    min: -9,
                    max: 39,
                    display: false,
                    grid: { display: false },
                    ticks: { display: false },
                  },
                },
                elements: {
                  line: { borderWidth: 1 },
                  point: { radius: 4, hitRadius: 10, hoverRadius: 4 },
                },
              }}
            />
          }
        />
      </CCol>
      <CCol sm={6} xl={4} xxl={3}>
        <CWidgetStatsA
          color="warning"
          value={
            gameData ? (
              <>
                {gameData[0] && gameData[0].net_total ? gameData[0].net_total : 0}{' '}
                <span className="fs-6 fw-normal">
                  <CIcon icon={cilCash} />
                </span>
              </>
            ) : (
              'No data available'
            )
          }
          title={`${selectedGame}- Collections`}
          action={
            <CDropdown alignment="end">
              <CDropdownToggle color="transparent" caret={false} className="text-white p-0">
                <CIcon icon={cilOptions} />
              </CDropdownToggle>
              <CDropdownMenu>
                {game.length === 0 ? (
                  <CDropdownItem disabled>No Game is available</CDropdownItem>
                ) : (
                  game.map((gameItem) => (
                    <CDropdownItem
                      key={gameItem.id}
                      onClick={() => handleGameCollectionSelect(gameItem.gameName)}
                    >
                      {gameItem.gameName}
                    </CDropdownItem>
                  ))
                )}
              </CDropdownMenu>
            </CDropdown>
          }
          chart={
            <CChartLine
              className="mt-3"
              style={{ height: '70px' }}
              data={{
                labels: ['January', 'February', 'March', 'April', 'May', 'June', 'July'],
                datasets: [
                  {
                    label: 'My First dataset',
                    backgroundColor: 'rgba(255,255,255,.2)',
                    borderColor: 'rgba(255,255,255,.55)',
                    data: [78, 81, 80, 45, 34, 12, 40],
                    fill: true,
                  },
                ],
              }}
              options={{
                plugins: { legend: { display: false } },
                maintainAspectRatio: false,
                scales: { x: { display: false }, y: { display: false } },
                elements: {
                  line: { borderWidth: 2, tension: 0.4 },
                  point: { radius: 0, hitRadius: 10, hoverRadius: 4 },
                },
              }}
            />
          }
        />
      </CCol>
      <CCol sm={6} xl={4} xxl={3}>
        <CWidgetStatsA
          color="success"
          value={
            movieData ? (
              <>
                {movieData.total_tickets ? movieData.total_tickets : 0}{' '}
                <span className="fs-6 fw-normal">
                  <CIcon icon={cilPeople} />
                </span>
              </>
            ) : (
              'No data available'
            )
          }
          title={`${selectedMovie}- Customers`}
          action={
            <CDropdown alignment="end">
              <CDropdownToggle color="transparent" caret={false} className="text-white p-0">
                <CIcon icon={cilOptions} />
              </CDropdownToggle>
              <CDropdownMenu>
                {movie.length === 0 ? (
                  <CDropdownItem disabled>No movie is available</CDropdownItem>
                ) : (
                  movie.map((movieItem) => (
                    <CDropdownItem
                      key={movieItem.id}
                      onClick={() => handleMovieSelect(movieItem.name)}
                    >
                      {movieItem.name}
                    </CDropdownItem>
                  ))
                )}
              </CDropdownMenu>
            </CDropdown>
          }
          chart={
            <CChartLine
              ref={widgetChartRef2}
              className="mt-3 mx-3"
              style={{ height: '70px' }}
              data={{
                labels: ['January', 'February', 'March', 'April', 'May', 'June', 'July'],
                datasets: [
                  {
                    label: 'My First dataset',
                    backgroundColor: 'transparent',
                    borderColor: 'rgba(255,255,255,.55)',
                    pointBackgroundColor: getStyle('--cui-success'),
                    data: [1, 18, 9, 17, 34, 22, 11],
                  },
                ],
              }}
              options={{
                plugins: { legend: { display: false } },
                maintainAspectRatio: false,
                scales: {
                  x: {
                    border: { display: false },
                    grid: { display: false, drawBorder: false },
                    ticks: { display: false },
                  },
                  y: {
                    min: -9,
                    max: 39,
                    display: false,
                    grid: { display: false },
                    ticks: { display: false },
                  },
                },
                elements: {
                  line: { borderWidth: 1 },
                  point: { radius: 4, hitRadius: 10, hoverRadius: 4 },
                },
              }}
            />
          }
        />
      </CCol>
      <CCol sm={6} xl={4} xxl={3}>
        <CWidgetStatsA
          color="danger"
          value={
            movieData ? (
              <>
                {movieData.total_collection ? movieData.total_collection : 0}{' '}
                <span className="fs-6 fw-normal">
                  <CIcon icon={cilCash} />
                </span>
              </>
            ) : (
              'No data available'
            )
          }
          title={`${selectedMovie}- Collections`}
          action={
            <CDropdown alignment="end">
              <CDropdownToggle color="transparent" caret={false} className="text-white p-0">
                <CIcon icon={cilOptions} />
              </CDropdownToggle>
              <CDropdownMenu>
                {movie.length === 0 ? (
                  <CDropdownItem disabled>No movie is available</CDropdownItem>
                ) : (
                  movie.map((movieItem) => (
                    <CDropdownItem
                      key={movieItem.id}
                      onClick={() => handleMovieSelect(movieItem.name)}
                    >
                      {movieItem.name}
                    </CDropdownItem>
                  ))
                )}
              </CDropdownMenu>
            </CDropdown>
          }
          chart={
            <CChartLine
              className="mt-3"
              style={{ height: '70px' }}
              data={{
                labels: ['January', 'February', 'March', 'April', 'May', 'June', 'July'],
                datasets: [
                  {
                    label: 'My First dataset',
                    backgroundColor: 'rgba(255,255,255,.2)',
                    borderColor: 'rgba(255,255,255,.55)',
                    data: [78, 81, 80, 45, 34, 12, 40],
                    fill: true,
                  },
                ],
              }}
              options={{
                plugins: { legend: { display: false } },
                maintainAspectRatio: false,
                scales: { x: { display: false }, y: { display: false } },
                elements: {
                  line: { borderWidth: 2, tension: 0.4 },
                  point: { radius: 0, hitRadius: 10, hoverRadius: 4 },
                },
              }}
            />
          }
        />
      </CCol>
    </CRow>
  )
}

WidgetsDropdown.propTypes = {
  className: PropTypes.string,
  withCharts: PropTypes.bool,
}

export default WidgetsDropdown
