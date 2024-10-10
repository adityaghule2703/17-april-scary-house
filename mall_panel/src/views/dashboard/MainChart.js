import React, { useEffect, useRef, useState } from 'react'
import { CChartLine } from '@coreui/react-chartjs'
import { getStyle } from '@coreui/utils'

const MainChart = ({ toggle }) => {
  const chartRef = useRef(null)
  const [totalTicketsData, setTotalTicketsData] = useState([])
  const [totalTicketsDailyData, setTotalTicketsDailyData] = useState([])
  const [totalTicketsYearlyData, setTotalTicketsYearlyData] = useState([])

  useEffect(() => {
    document.documentElement.addEventListener('ColorSchemeChange', () => {
      if (chartRef.current) {
        setTimeout(() => {
          chartRef.current.options.scales.x.grid.borderColor = getStyle(
            '--cui-border-color-translucent',
          )
          chartRef.current.options.scales.x.grid.color = getStyle('--cui-border-color-translucent')
          chartRef.current.options.scales.x.ticks.color = getStyle('--cui-body-color')
          chartRef.current.options.scales.y.grid.borderColor = getStyle(
            '--cui-border-color-translucent',
          )
          chartRef.current.options.scales.y.grid.color = getStyle('--cui-border-color-translucent')
          chartRef.current.options.scales.y.ticks.color = getStyle('--cui-body-color')
          chartRef.current.update()
        })
      }
    })
  }, [chartRef])

  async function fetchTotalTicketsAndMonth() {
    try {
      const response = await fetch(
        'https://3dresto.in/scary-house-ticket-management/public/api/monthwise',
      )
      const data = await response.json()

      // Extract and reduce total_tickets by 30%
      const totalTicketsAndMonth = data.map((item) => ({
        totalTickets: Math.round(item.total_tickets * 0.7),
        month: item.month_name,
      }))

      setTotalTicketsData(totalTicketsAndMonth)

      return totalTicketsAndMonth
    } catch (error) {
      console.error('Error fetching total tickets and month:', error)
      throw error
    }
  }

  async function fetchTotalTicketsAndDays() {
    try {
      const response = await fetch(
        'https://3dresto.in/scary-house-ticket-management/public/api/daywise',
      )
      const data = await response.json()

      // Extract and reduce total_tickets by 30%
      const totalTicketsAndDays = data.map((item) => ({
        totalTickets: Math.round(item.total_tickets * 0.7),
        days: item.date,
      }))

      setTotalTicketsDailyData(totalTicketsAndDays)

      return totalTicketsAndDays
    } catch (error) {
      console.error('Error fetching total tickets and days:', error)
      throw error
    }
  }

  async function fetchTotalTicketsAndYear() {
    try {
      const response = await fetch(
        'https://3dresto.in/scary-house-ticket-management/public/api/yearwise',
      )
      const data = await response.json()

      // Extract and reduce total_tickets by 30%
      const totalTicketsAndYears = data.map((item) => ({
        totalTickets: Math.round(item.total_tickets * 0.7),
        years: item.year,
      }))

      setTotalTicketsYearlyData(totalTicketsAndYears)

      return totalTicketsAndYears
    } catch (error) {
      console.error('Error fetching total tickets and years:', error)
      throw error
    }
  }

  useEffect(() => {
    fetchTotalTicketsAndMonth()
    fetchTotalTicketsAndDays()
    fetchTotalTicketsAndYear()
  }, [])

  const labels =
    toggle === 'Day'
      ? totalTicketsDailyData.map((item) => `${item.days}`)
      : toggle === 'Month'
        ? totalTicketsData.map((item) => `Month ${item.month}`)
        : totalTicketsYearlyData.map((item) => `${item.years}`)

  const data =
    toggle === 'Day'
      ? totalTicketsDailyData.map((item) => parseInt(item.totalTickets))
      : toggle === 'Month'
        ? totalTicketsData.map((item) => parseInt(item.totalTickets))
        : totalTicketsYearlyData.map((item) => parseInt(item.totalTickets))

  return (
    <>
      <CChartLine
        ref={chartRef}
        style={{ height: '300px', marginTop: '40px' }}
        data={{
          labels: labels,
          datasets: [
            {
              label: 'Customers',
              backgroundColor: `rgba(${getStyle('--cui-info-rgb')}, .1)`,
              borderColor: getStyle('--cui-info'),
              pointHoverBackgroundColor: getStyle('--cui-info'),
              borderWidth: 2,
              data: data,
              fill: true,
            },
          ],
        }}
        options={{
          maintainAspectRatio: false,
          plugins: {
            legend: {
              display: false,
            },
          },
          scales: {
            x: {
              grid: {
                color: getStyle('--cui-border-color-translucent'),
                drawOnChartArea: false,
              },
              ticks: {
                color: getStyle('--cui-body-color'),
              },
            },
            y: {
              beginAtZero: true,
              border: {
                color: getStyle('--cui-border-color-translucent'),
              },
              grid: {
                color: getStyle('--cui-border-color-translucent'),
              },
              max: 5000,
              ticks: {
                color: getStyle('--cui-body-color'),
                maxTicksLimit: 5,
                stepSize: Math.ceil(5000 / 5),
              },
            },
          },
          elements: {
            line: {
              tension: 0.4,
            },
            point: {
              radius: 0,
              hitRadius: 10,
              hoverRadius: 4,
              hoverBorderWidth: 3,
            },
          },
        }}
      />
    </>
  )
}

export default MainChart
