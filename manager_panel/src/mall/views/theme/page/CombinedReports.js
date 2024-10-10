import React, { useState, useEffect } from 'react'
import {
  Container,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Button,
  ButtonGroup,
  Box,
} from '@mui/material'
import jsPDF from 'jspdf'
import 'jspdf-autotable'
import { fetchMainReportData } from '../services/ApiView'
import * as XLSX from 'xlsx'

const FetchReports = () => {
  const [gameData, setGameData] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [movieData, setMovieData] = useState([])
  const [reportType, setReportType] = useState('day') // State for the report type

  useEffect(() => {
    fetchGameData()
    fetchMovieData() // Fetch movie data separately
  }, [reportType]) // Refetch data when reportType changes

  const fetchGameData = async () => {
    try {
      let url = ''
      if (reportType === 'day') {
        url = 'https://futuresind.com/scary-house-ticket-management/public/api/tickets/daywisess'
      } else if (reportType === 'month') {
        url = 'https://futuresind.com/scary-house-ticket-management/public/api/tickets/monthwisess'
      } else if (reportType === 'year') {
        url = 'https://futuresind.com/scary-house-ticket-management/public/api/tickets/yearwisess'
      }

      const data = await fetchMainReportData(url, setGameData, setLoading, setError)
      // Reduce values by 30%
      const reducedData = data.game_data.map((item) => ({
        ...item,
        total_tickets: item.total_tickets,
        total_games: item.total_games,
        total_cash_payments: item.total_cash_payments,
        total_digital_payments: item.total_digital_payments,
        net_total: item.net_total,
      }))

      setGameData(reducedData) // Directly set as array
      setLoading(false)
    } catch (error) {
      console.error('Error fetching game data:', error)
      setError(error.message)
      setLoading(false)
    }
  }

  const fetchMovieData = async () => {
    try {
      let url = ''
      if (reportType === 'day') {
        url = 'https://futuresind.com/scary-house-ticket-management/public/api/tickets/daywisess'
      } else if (reportType === 'month') {
        url = 'https://futuresind.com/scary-house-ticket-management/public/api/tickets/monthwisess'
      } else if (reportType === 'year') {
        url = 'https://futuresind.com/scary-house-ticket-management/public/api/tickets/yearwisess'
      }

      const data = await fetchMainReportData(url, setMovieData, setLoading, setError)
      // Reduce values by 30%
      const reducedData = data.movie_data.map((item) => ({
        ...item,
        total_tickets: item.total_tickets,
        total_cash_payments: item.total_cash_payments,
        total_digital_payments: item.total_digital_payments,
        total_collection: item.total_collection,
        total_movie_count: item.total_movie_count,
      }))

      setMovieData(reducedData) // Directly set as array
      setLoading(false)
    } catch (error) {
      console.error('Error fetching movie data:', error)
      setError(error.message)
      setLoading(false)
    }
  }

  const downloadPDF = () => {
    const doc = new jsPDF()
    const title = `${reportType.charAt(0).toUpperCase() + reportType.slice(1)} Report`
    doc.text(title, 20, 10)

    const tableColumn = [
      reportType === 'day' ? 'Date' : reportType === 'month' ? 'Month' : 'Year',
      'Total Tickets (Games + movies)',
      'Total Cash Payments (Games + movies)',
      'Total Digital Payments (Games + movies)',
      'Net Total (Games + movies)',
    ]
    const tableRows = []

    gameData.forEach((game) => {
      const movie = movieData.find((m) => m.date === game.date) || {}
      const dataRow = [
        reportType === 'day' ? game.date : game.month_name || game.year,
        `${parseInt(game.total_tickets) + parseInt(movie.total_tickets) || 0}`,
        `${parseInt(game.total_cash_payments) + parseInt(movie.total_cash_payments) || 0}`,
        `${parseInt(game.total_digital_payments) + parseInt(movie.total_digital_payments) || 0}`,
        `${parseInt(game.net_total) + parseInt(movie.total_collection) || 0}`,
      ]
      tableRows.push(dataRow)
    })

    doc.autoTable({
      head: [tableColumn],
      body: tableRows,
      startY: 20,
    })

    doc.save(`${title}.pdf`)
  }

  const downloadExcel = () => {
    const title = `${reportType.charAt(0).toUpperCase() + reportType.slice(1)} Report`
    const tableRows = gameData.map((game) => {
      const movie = movieData.find((m) => m.date === game.date) || {}
      return {
        [reportType === 'day' ? 'Date' : reportType === 'month' ? 'Month' : 'Year']:
          reportType === 'day' ? game.date : game.month_name || game.year,
        'Total Tickets (Games + movies)': `${parseInt(game.total_tickets) + parseInt(movie.total_tickets) || 0}`,
        'Total Cash Payments (Games + movies)': `${parseInt(game.total_cash_payments) + parseInt(movie.total_cash_payments) || 0}`,
        'Total Digital Payments (Games + movies)': `${parseInt(game.total_digital_payments) + parseInt(movie.total_digital_payments) || 0}`,
        'Net Total (Games + movies)': `${parseInt(game.net_total) + parseInt(movie.total_collection) || 0}`,
      }
    })

    const worksheet = XLSX.utils.json_to_sheet(tableRows)
    const workbook = XLSX.utils.book_new()
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Report Data')
    XLSX.writeFile(workbook, `${title}.xlsx`)
  }

  return (
    <Container className="justify-content-center">
      {loading ? (
        <div className="d-flex align-items-center justify-content-center">Loading...</div>
      ) : error ? (
        <p>{error}</p>
      ) : (
        <>
          <h1 className="md-4" style={{ fontSize: '26px', textAlign: 'center' }}>
            <b>Game and Movie Report</b>
          </h1>
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              marginBottom: '20px',
            }}
          >
            <ButtonGroup variant="contained" aria-label="outlined primary button group">
              <Button onClick={() => setReportType('day')}>Day</Button>
              <Button onClick={() => setReportType('month')}>Month</Button>
              <Button onClick={() => setReportType('year')}>Year</Button>
            </ButtonGroup>
            <Button
              variant="contained"
              color="primary"
              style={{ marginLeft: '20px' }}
              onClick={downloadPDF}
            >
              Download PDF
            </Button>
            <Button
              variant="contained"
              color="success"
              style={{ marginLeft: '20px' }}
              onClick={downloadExcel}
            >
              Download Excel
            </Button>
          </Box>
          <TableContainer component={Paper}>
            <Table sx={{ minWidth: 650 }} aria-label="simple table">
              <TableHead>
                <TableRow>
                  <TableCell align="center" style={{ fontWeight: 'bold' }}>
                    {reportType === 'day' ? 'Date' : reportType === 'month' ? 'Month' : 'Year'}
                  </TableCell>
                  <TableCell align="center" style={{ fontWeight: 'bold' }}>
                    Total Tickets
                  </TableCell>
                  <TableCell align="center" style={{ fontWeight: 'bold' }}>
                    Total Cash Payments
                  </TableCell>
                  <TableCell align="center" style={{ fontWeight: 'bold' }}>
                    Total Digital Payments
                  </TableCell>
                  <TableCell align="center" style={{ fontWeight: 'bold' }}>
                    Net Total
                  </TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {gameData.map((game) => {
                  const movie = movieData.find((m) => m.date === game.date) || {}
                  return (
                    <TableRow key={game.date}>
                      <TableCell align="center">
                        {reportType === 'day' ? game.date : game.month_name || game.year}
                      </TableCell>
                      <TableCell align="center">
                        {parseInt(game.total_tickets) + (parseInt(movie.total_tickets) || 0)}
                      </TableCell>
                      <TableCell align="center">
                        {parseInt(game.total_cash_payments) +
                          (parseInt(movie.total_cash_payments) || 0)}
                      </TableCell>
                      <TableCell align="center">
                        {parseInt(game.total_digital_payments) +
                          (parseInt(movie.total_digital_payments) || 0)}
                      </TableCell>
                      <TableCell align="center">
                        {parseInt(game.net_total) + (parseInt(movie.total_collection) || 0)}
                      </TableCell>
                    </TableRow>
                  )
                })}
              </TableBody>
            </Table>
          </TableContainer>
        </>
      )}
    </Container>
  )
}

export default FetchReports
