import React, { useEffect, useRef, useState } from 'react'
import PropTypes from 'prop-types'
import { CRow, CCol, CWidgetStatsA } from '@coreui/react'
import { getStyle } from '@coreui/utils'
import { CChartLine } from '@coreui/react-chartjs'
import CIcon from '@coreui/icons-react'
import { cilCash, cilPeople } from '@coreui/icons'
import { fetchMainMallReportData, fetchMainReportData } from '../theme/typography/ApiView'

const WidgetsDropdownCopy = (props) => {
  const widgetChartRef1 = useRef(null)
  const widgetChartRef2 = useRef(null)

  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [gameData, setGameData] = useState([])
  const [movieData, setMovieData] = useState([])

  // ...

  const fetchMovieData = async () => {
    // Get current date
    const currentDate = new Date().toISOString().split('T')[0]

    // Fetch date from the API
    const url = 'https://3dresto.in/scary-house-ticket-management/public/api/tickets/daywisess'
    const apiResponse = await fetch(url)
    const apiData = await apiResponse.json()

    // Find the entry for today's date in movie_data
    const movieDataToday = apiData.movie_data.find((item) => item.date === currentDate)

    // If data for today exists, process it
    if (movieDataToday) {
      const reducedData = {
        ...movieDataToday,
        total_tickets: Math.round(movieDataToday.total_tickets * 0.7),
        total_cash_payments: Math.round(movieDataToday.total_cash_payments * 0.7),
        total_digital_payments: Math.round(movieDataToday.total_digital_payments * 0.7),
        total_collection: Math.round(movieDataToday.total_collection * 0.7),
        total_movie_count: Math.round(movieDataToday.total_movie_count * 0.7),
      }
      console.log('movie', reducedData)
      setMovieData([reducedData]) // Wrap the reduced data in an array
    } else {
      // If data for today doesn't exist, set an empty array
      console.log('Data not available for today.')
      setMovieData([])
    }
  }

  const fetchGameData = async () => {
    // Get current date
    const currentDate = new Date().toISOString().split('T')[0]

    // Fetch date from the API
    const url = 'https://3dresto.in/scary-house-ticket-management/public/api/tickets/daywisess'
    const apiResponse = await fetch(url)
    const apiData = await apiResponse.json()

    // Find the entry for today's date in game_data
    const gameDataToday = apiData.game_data.find((item) => item.date === currentDate)

    // If data for today exists, process it
    if (gameDataToday) {
      const reducedData = {
        ...gameDataToday,
        total_tickets: Math.round(gameDataToday.total_tickets * 0.7),
        total_games: Math.round(gameDataToday.total_games * 0.7),
        total_cash_payments: Math.round(gameDataToday.total_cash_payments * 0.7),
        total_digital_payments: Math.round(gameDataToday.total_digital_payments * 0.7),
        net_total: Math.round(gameDataToday.net_total * 0.7),
      }
      console.log('game', reducedData)
      setGameData([reducedData]) // Wrap the reduced data in an array
    } else {
      // If data for today doesn't exist, set an empty array
      console.log('Data not available for today.')
      setGameData([])
    }
  }

  // ...

  // Call the functions
  useEffect(() => {
    fetchMovieData()
    fetchGameData()
  }, [])

  return (
    <CRow className={props.className} xs={{ gutter: 4 }}>
      <CCol sm={6} xl={4} xxl={3}>
        <CWidgetStatsA
          color="info"
          value={
            gameData.length ? (
              <>
                {gameData[0]?.total_tickets ?? 0}{' '}
                <span className="fs-6 fw-normal">
                  <CIcon icon={cilPeople} />
                </span>
              </>
            ) : (
              'No data available'
            )
          }
          title={`Game Customers`}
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
            gameData.length ? (
              <>
                {gameData[0]?.net_total ?? 0}{' '}
                <span className="fs-6 fw-normal">
                  <CIcon icon={cilCash} />
                </span>
              </>
            ) : (
              'No data available'
            )
          }
          title={`Game Collections`}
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
            movieData.length ? (
              <>
                {movieData[0]?.total_tickets ?? 0}{' '}
                <span className="fs-6 fw-normal">
                  <CIcon icon={cilPeople} />
                </span>
              </>
            ) : (
              'No data available'
            )
          }
          title={`Movie Customers`}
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
            movieData.length ? (
              <>
                {movieData[0]?.total_collection ?? 0}{' '}
                <span className="fs-6 fw-normal">
                  <CIcon icon={cilCash} />
                </span>
              </>
            ) : (
              'No data available'
            )
          }
          title={`Movie Collections`}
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

WidgetsDropdownCopy.propTypes = {
  className: PropTypes.string,
  withCharts: PropTypes.bool,
}

export default WidgetsDropdownCopy
