/* eslint-disable prettier/prettier */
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
import { cilCash, cilDelete, cilMoney, cilOptions, cilPeople, cilTrash } from '@coreui/icons'
import {
  FetchCustomers,
  fetchGameName,
  fetchMovieName,
  fetchPayments,
} from '../theme/typography/fetchCustomers'

const WidgetsDropdown = (props) => {
  const widgetChartRef1 = useRef(null)
  const widgetChartRef2 = useRef(null)
  const [dailyCustomers, setDailyCustomers] = useState(null)
  const [Customers, setCustomers] = useState([])
  const [payments, setPayments] = useState(0)
  const [games, setGames] = useState([])
  const [movie, setMovie] = useState([])
  const [gameData, setGameData] = useState([])
  const [movieData, setMovieData] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState('card')
  const [selectedGame, setSelectedGame] = useState('')
  const [selectedMovie, setSelectedMovie] = useState('')
  const [selectedType, setSelectedType] = useState('9D')
  const [deletedTicketsCount, setDeletedTicketsCount] = useState(null)
  const [deletedMovieTicketsCount, setDeletedMovieTicketsCount] = useState(null)


  useEffect(() => {
    const fetchCustomerData = async () => {
      await FetchCustomers(setDailyCustomers)
    }

    fetchCustomerData()
  }, [])

  const fetchGames = async () => {
    try {
      const endpoint = 'https://futuresind.com/scary-house-ticket-management/public/api/games?'
      const data = await fetchGameName(endpoint)
      setGames(data)
    } catch (error) {
      console.error('Error fetching game data:', error)
    }
  }

  const fetchDeletedGamesTicketsCount = async () => {
    try {
      const response = await fetch('https://futuresind.com/scary-house-ticket-management/public/api/game-ticket/deleted/count')

      if (!response.ok) {
        throw new Error('Network response was not ok')
      }

      const data = await response.json()
      console.log("games:", data.deleted_game_tickets_count)
      setDeletedTicketsCount(data.deleted_game_tickets_count)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  // Call the fetchDeletedTicketsCount on component mount
  useEffect(() => {
    fetchDeletedGamesTicketsCount()
  }, [])


  const fetchDeletedMoviesTicketsCount = async () => {
    try {
      const response = await fetch('https://futuresind.com/scary-house-ticket-management/public/api/tickets/deleted/count')

      if (!response.ok) {
        throw new Error('Network response was not ok')
      }

      const data = await response.json()
      console.log("movies:", data.deleted_tickets_count)
      setDeletedMovieTicketsCount(data.deleted_tickets_count)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchDeletedMoviesTicketsCount()
  }, [])

  useEffect(() => {
    fetchGames()
  }, [])

  useEffect(() => {
    fetchMovies()

  }, [])

  const handleGameSelect = async (selectedGame) => {
    setSelectedGame(selectedGame)
    await fetchGamesData(selectedGame)
  }

  const fetchGamesData = async (selectedGame) => {
    try {
      if (!selectedGame) {
        console.error('Selected game is invalid')
        return
      }

      const today = new Date().toISOString().slice(0, 10)
      const endpoint = `https://futuresind.com/scary-house-ticket-management/public/api/daily`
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
        const specificObjects = daily_data.filter(
          (entry) => entry.game_name.toLowerCase() === selectedGame.toLowerCase(),
        )

        if (specificObjects.length > 0) {
          setGameData(specificObjects)
        } else {
          setGameData(null)
        }
      } else {
        setGameData(null)
      }
    } catch (error) {
      console.error('Error fetching game data:', error)

      setGameData(null)
    }
  }

  useEffect(() => {}, [gameData])

  const fetchPaymentsData = async (paymentMethod) => {
    try {
      const apiUrl = `https://futuresind.com/scary-house-ticket-management/public/api/daywise`
      const response = await fetch(apiUrl)
      const data = await response.json()

      let totalPayment = 0

      // Get today's date in the format of the data returned by the API (assuming YYYY-MM-DD)
      const today = new Date().toISOString().split('T')[0]
      console.log(today)
      // Filter data to include only today's payments
      const todaysData = data.filter((item) => item.date === today)

      // Determine the appropriate payment property based on the selected payment method
      switch (paymentMethod) {
        case 'Cash':
          const cashPaymentsArray = todaysData.map((item) => item.total_cash_payments)
          const lastCashPayment = cashPaymentsArray[cashPaymentsArray.length - 1]
          totalPayment = parseFloat(lastCashPayment || 0)
          break
        case 'Digital':
          const digitalPaymentsArray = todaysData.map((item) => item.total_digital_payments)
          const lastDigitalPayment = digitalPaymentsArray[digitalPaymentsArray.length - 1]
          totalPayment = parseFloat(lastDigitalPayment || 0)
          break
        default:
          totalPayment = 0
      }

      setPayments(totalPayment)
      console.log('payments', totalPayment)
    } catch (error) {
      setError('Failed to fetch payment data')
    }
  }

  

  const fetchMovies = async () => {
    try {
      const endpoint = 'https://futuresind.com/scary-house-ticket-management/public/api/movies'
      const data = await fetchMovieName(endpoint, setMovie, setLoading, setError)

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

  const fetchMoviesData = async (selectedType) => {
    try {
      if (!selectedType) {
        console.error('Selected Type is invalid')
        return
      }

      const today = new Date().toISOString().slice(0, 10) // Get today's date in 'YYYY-MM-DD' format
      const endpoint =
        'https://futuresind.com/scary-house-ticket-management/public/api/tickets/permanent/daily'
      const response = await fetch(endpoint)

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }

      const responseData = await response.json()
      console.log(responseData)
      // Filter the tickets_per_day for the selected type and today's date
      const todayTickets = responseData.tickets_per_day.filter(
        (entry) => entry.type === selectedType && entry.date === today,
      )

      if (todayTickets.length > 0) {
        // Aggregate total tickets and collections for the selected type
        const totalTickets = todayTickets.reduce(
          (acc, entry) => acc + parseInt(entry.total_tickets, 10),
          0,
        )
        const totalCollection = todayTickets.reduce(
          (acc, entry) => acc + parseFloat(entry.total_collection),
          0,
        )
        const totalCash = todayTickets.reduce((acc, entry) => acc + parseFloat(entry.total_cash), 0)
        const totalDigital = todayTickets.reduce(
          (acc, entry) => acc + parseFloat(entry.total_digital),
          0,
        )

        const movieData = {
          type: selectedType,
          date: today,
          total_tickets: totalTickets,
          total_collection: totalCollection.toFixed(2),
          total_cash: totalCash.toFixed(2),
          total_digital: totalDigital.toFixed(2),
        }

        setMovieData(movieData)
        console.log(movieData)
      } else {
        setMovieData(null)
        console.log(`No data found for type "${selectedType}" on ${today}`)
        // Handle case when no data is found
      }
    } catch (error) {
      console.error('Error fetching movie data:', error)
      // Handle error
    }
  }

  useEffect(() => {
    fetchMoviesData(selectedType)
  }, [selectedType])

  const handleMovieSelect = (type) => {
    setSelectedType(type)
  }

  useEffect(() => {
    const today = new Date().toISOString().slice(0, 10) // Get today's date in 'YYYY-MM-DD' format
    fetchPaymentsData(selectedPaymentMethod, today)
  }, [selectedPaymentMethod])

  useEffect(() => {
    fetchPaymentsData()
  }, [])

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

  const handlePaymentMethodSelect = async (method) => {
    setSelectedPaymentMethod(method)
    await fetchPaymentsData()
  }

  const handleGameCollectionSelect = async (selectedGame) => {
    setSelectedGame(selectedGame)
    await fetchGamesData(selectedGame)
  }

  return (
    <CRow className={props.className} xs={{ gutter: 4 }}>
      <CCol sm={6} xl={4} xxl={3}>
        <CWidgetStatsA
          color="primary"
          value={
            dailyCustomers !== null ? (
              <>
                {dailyCustomers} <CIcon icon={cilPeople} />
              </>
            ) : (
              '0'
            )
          }
          title="Total Customers(Daily)"
          chart={
            <CChartLine
              ref={widgetChartRef1}
              className="mt-3 mx-3"
              style={{ height: '70px' }}
              data={{
                labels: ['January', 'February', 'March', 'April', 'May', 'June', 'July'],
                datasets: [
                  {
                    label: 'My First dataset',
                    backgroundColor: 'transparent',
                    borderColor: 'rgba(255,255,255,.55)',
                    pointBackgroundColor: getStyle('--cui-primary'),
                    data: [1, 18, 9, 17, 34, 22, 11],
                  },
                ],
              }}
              options={{
                plugins: {
                  legend: { display: false },
                },
                maintainAspectRatio: false,
                scales: {
                  x: {
                    border: { display: false },
                    grid: { display: false, drawBorder: false },
                    ticks: { display: false },
                  },
                  y: {
                    display: false,
                    grid: { display: false },
                    ticks: { display: false },
                  },
                },
                elements: {
                  line: { borderWidth: 1, tension: 0.4 },
                  point: { radius: 4, hitRadius: 10, hoverRadius: 4 },
                },
              }}
            />
          }
        />
      </CCol>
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
                {games.length === 0 ? (
                  <CDropdownItem disabled>No Game is available</CDropdownItem>
                ) : (
                  games.map((gameItem) => (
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
                {games.length === 0 ? (
                  <CDropdownItem disabled>No Game is available</CDropdownItem>
                ) : (
                  games.map((gameItem) => (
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
          color="danger"
          value={
            payments !== null ? (
              <>
                <span className="fs-6 fw-normal">&#x20B9;</span> {payments}{' '}
                <CIcon icon={cilMoney} />
              </>
            ) : (
              'No data available'
            )
          }
          title="Payments"
          action={
            <CDropdown alignment="end">
              <CDropdownToggle color="transparent" caret={false} className="text-white p-0">
                <CIcon icon={cilOptions} />
              </CDropdownToggle>
              <CDropdownMenu>
                <CDropdownItem onClick={() => handlePaymentMethodSelect('Cash')}>
                  Cash
                </CDropdownItem>
                <CDropdownItem onClick={() => handlePaymentMethodSelect('Digital')}>
                  Digital
                </CDropdownItem>
              </CDropdownMenu>
            </CDropdown>
          }
          chart={
            <CChartBar
              className="mt-3 mx-3"
              style={{ height: '70px' }}
              data={{
                labels: [
                  'January',
                  'February',
                  'March',
                  'April',
                  'May',
                  'June',
                  'July',
                  'August',
                  'September',
                  'October',
                  'November',
                  'December',
                  'January',
                  'February',
                  'March',
                  'April',
                ],
                datasets: [
                  {
                    label: 'My First dataset',
                    backgroundColor: 'rgba(255,255,255,.2)',
                    borderColor: 'rgba(255,255,255,.55)',
                    data: [78, 81, 80, 45, 34, 12, 40, 85, 65, 23, 12, 98, 34, 84, 67, 82],
                    barPercentage: 0.6,
                  },
                ],
              }}
              options={{
                maintainAspectRatio: false,
                plugins: { legend: { display: false } },
                scales: {
                  x: { grid: { display: false, drawTicks: false }, ticks: { display: false } },
                  y: {
                    border: { display: false },
                    grid: { display: false, drawBorder: false, drawTicks: false },
                    ticks: { display: false },
                  },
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
          title={`${selectedType} - Customers`}
          action={
            <CDropdown alignment="end">
              <CDropdownToggle color="transparent" caret={false} className="text-white p-0">
                <CIcon icon={cilOptions} />
              </CDropdownToggle>
              <CDropdownMenu>
                <CDropdownItem onClick={() => handleMovieSelect('9D')}>9D</CDropdownItem>
                <CDropdownItem onClick={() => handleMovieSelect('Interactive VR')}>
                  Interactive VR
                </CDropdownItem>
                <CDropdownItem onClick={() => handleMovieSelect('360 VR')}>360 VR</CDropdownItem>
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
          color="secondary"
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
          title={`${selectedType}- Collections`}
          action={
            <CDropdown alignment="end">
              <CDropdownToggle color="transparent" caret={false} className="text-white p-0">
                <CIcon icon={cilOptions} />
              </CDropdownToggle>
              <CDropdownMenu>
                <CDropdownItem onClick={() => handleMovieSelect('9D')}>9D</CDropdownItem>
                <CDropdownItem onClick={() => handleMovieSelect('Interactive VR')}>
                  Interactive VR
                </CDropdownItem>
                <CDropdownItem onClick={() => handleMovieSelect('360 VR')}>360 VR</CDropdownItem>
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
    color="info"
    value={
      deletedTicketsCount !== null ? (  // Ensure the value is available
        <>
          {deletedTicketsCount}{' '}
          <span className="fs-6 fw-normal">
            <CIcon icon={cilTrash} />
          </span>
        </>
      ) : (
        'No data available'
      )
    }
    title={`Deleted Games`}
    chart={
      <CChartLine
        className="mt-3"
        style={{ height: '70px' }}
        data={{
          labels: ['January', 'February', 'March', 'April', 'May', 'June', 'July'],
          datasets: [
            {
              label: 'Deleted Tickets Trend',
              backgroundColor: 'rgba(255,255,255,.2)',
              borderColor: 'rgba(255,255,255,.55)',
              data: [78, 81, 80, 45, 34, 12, 40],  // Dummy data for the chart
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
          color="warning"
          value={
            deletedMovieTicketsCount !== null ? (  // Ensure the value is available
              <>
                {deletedMovieTicketsCount}{' '}
                <span className="fs-6 fw-normal">
                  <CIcon icon={cilTrash} />
                </span>
              </>
            ) : (
              'No data available'
            )
          }
          title={`Deleted Movies`}
         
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
