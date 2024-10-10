import React, { useState, useEffect } from 'react'
import { CContainer, CCol } from '@coreui/react'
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
import { fetchMainReportData } from '../typography/ApiView'
import * as XLSX from 'xlsx'

const FetchReports = () => {
  const [movieData, setMovieData] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [reportType, setReportType] = useState('day') // State for the report type

  useEffect(() => {
    fetchMovieData()
  }, [reportType]) // Refetch data when reportType changes

  const fetchMovieData = async () => {
    try {
      let url = ''
      if (reportType === 'day') {
        url = 'https://3dresto.in/scary-house-ticket-management/public/api/tickets/daywisess'
      } else if (reportType === 'month') {
        url = 'https://3dresto.in/scary-house-ticket-management/public/api/tickets/monthwisess'
      } else if (reportType === 'year') {
        url = 'https://3dresto.in/scary-house-ticket-management/public/api/tickets/yearwisess'
      }

      const data = await fetchMainReportData(url, setMovieData, setLoading, setError)

      // Reduce values by 30%
      const reducedData = data.movie_data.map((item) => ({
        ...item,
        total_tickets: Math.round(item.total_tickets * 0.7),
        total_cash_payments: Math.round(item.total_cash_payments * 0.7),
        total_digital_payments: Math.round(item.total_digital_payments * 0.7),
        total_collection: Math.round(item.total_collection * 0.7),
        total_movie_count: Math.round(item.total_movie_count * 0.7),
      }))

      setMovieData({ movie_data: reducedData })
      setLoading(false)
    } catch (error) {
      console.error('Error fetching movie data:', error)
      setError(error.message)
      setLoading(false)
    }
  }

  const downloadPDF = () => {
    const doc = new jsPDF()
    const title = `${reportType.charAt(0).toUpperCase() + reportType.slice(1)} Movie Report`
    doc.text(title, 20, 10)

    const tableColumn = [
      reportType === 'day' ? 'Date' : reportType === 'month' ? 'Month' : 'Year',
      'Total Tickets',
      'Total Collection',
      'Total Movie Count',
    ]
    const tableRows = []

    movieData.movie_data.forEach((data) => {
      const dataRow = [
        reportType === 'day' ? data.date : reportType === 'month' ? data.month : data.year,
        data.total_tickets,
        data.total_collection,
        data.total_movie_count,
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

    /* convert state to workbook */
    const worksheet = XLSX.utils.json_to_sheet(movieData.movie_data)
    const workbook = XLSX.utils.book_new()
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Sheet1')

    /* generate XLSX file and download */
    XLSX.writeFile(workbook, `${title}.xlsx`)
  }

  return (
    <CContainer className="justify-content-center">
      <CCol>
        <h1 className="md-4" style={{ fontSize: '26px', textAlign: 'center' }}>
          <b>Movie Report</b>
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
        <Container className="justify-content-center">
          {loading ? (
            <div className="d-flex align-items-center justify-content-center">Loading...</div>
          ) : error ? (
            <p>{error}</p>
          ) : (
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
                      Total Cash Collection
                    </TableCell>
                    <TableCell align="center" style={{ fontWeight: 'bold' }}>
                      Total Digital Collection
                    </TableCell>
                    <TableCell align="center" style={{ fontWeight: 'bold' }}>
                      Total Collection
                    </TableCell>
                    <TableCell align="center" style={{ fontWeight: 'bold' }}>
                      Total Movie Count
                    </TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {movieData.movie_data &&
                    movieData.movie_data.map((data, index) => (
                      <TableRow key={index}>
                        <TableCell align="center">
                          {reportType === 'day'
                            ? data.date
                            : reportType === 'month'
                              ? data.month
                              : data.year}
                        </TableCell>
                        <TableCell align="center">{data.total_tickets}</TableCell>
                        <TableCell align="center">{data.total_cash_payments}</TableCell>
                        <TableCell align="center">{data.total_digital_payments}</TableCell>
                        <TableCell align="center">{data.total_collection}</TableCell>
                        <TableCell align="center">{data.total_movie_count}</TableCell>
                      </TableRow>
                    ))}
                </TableBody>
              </Table>
            </TableContainer>
          )}
        </Container>
      </CCol>
    </CContainer>
  )
}

export default FetchReports
