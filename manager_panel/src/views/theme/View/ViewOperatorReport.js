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
  Select,
  MenuItem,
} from '@mui/material'
import jsPDF from 'jspdf'
import 'jspdf-autotable'
import * as XLSX from 'xlsx'
import { fetchMainData, fetchMainReportData } from '../typography/ApiView'

const FetchReports = () => {
  const [movieData, setMovieData] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [reportType, setReportType] = useState('day') // State for the report type
  const [operator, setOperators] = useState([]) // State for movie names dropdown
  const [selectedOperator, setSelectedOperator] = useState('') // State for selected movie name

  useEffect(() => {
    fetchMovieData()
    fetchOperatorData()
  }, [reportType, selectedOperator]) // Refetch data when reportType or selectedOperator changes

  const fetchMovieData = async () => {
    try {
      let url = ''
      let responseData = []

      if (reportType === 'day') {
        url =
          'https://futuresind.com/scary-house-ticket-management/public/api/tickets/permanent/daily'
      } else if (reportType === 'month') {
        url =
          'https://futuresind.com/scary-house-ticket-management/public/api/tickets/permanent/monthly'
      } else if (reportType === 'year') {
        url =
          'https://futuresind.com/scary-house-ticket-management/public/api/tickets/permanent/yearly'
      }

      const data = await fetchMainReportData(url, setMovieData, setLoading, setError)

      if (reportType === 'day' && data && data.tickets_per_day) {
        responseData = data.tickets_per_day.filter((item) => item.movie_name === selectedOperator)
      } else if (reportType === 'month' && data && data.tickets_per_month) {
        responseData = data.tickets_per_month.filter((item) => item.movie_name === selectedOperator)
      } else if (reportType === 'year' && data && data.tickets_per_year) {
        responseData = data.tickets_per_year.filter((item) => item.movie_name === selectedOperator)
      }

      setMovieData(responseData) // Ensure movieData is always set, even if it's an empty array
      setLoading(false)
      setError(null)
    } catch (error) {
      console.error('Error fetching movie data:', error)
      setError('Error fetching movie data')
    }
  }

  const fetchOperatorData = async () => {
    await fetchMainData(
      'https://futuresind.com/scary-house-ticket-management/public/api/operators',
      setOperators,
      setLoading,
      setError,
    )
  }
  const downloadPDF = () => {
    const doc = new jsPDF()
    const title = `${selectedOperator} ${reportType.charAt(0).toUpperCase() + reportType.slice(1)} Report`
    doc.text(title, 20, 10)

    const filteredData = movieData.filter((data) => data.movie_name === selectedOperator)

    const tableColumn = [
      reportType === 'day' ? 'Date' : reportType === 'month' ? 'Month' : 'Year',
      'Total Tickets',
      'Total Collection',
      'Total Movie Count',
    ]
    const tableRows = []

    filteredData.forEach((data) => {
      const dataRow = [
        reportType === 'day' ? data.date : reportType === 'month' ? data.month : data.year,
        data.total_tickets,
        data.total_collection,
        data.total_movie_count,
        data.cash,
        data.digital,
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
    const title = `${selectedOperator} ${reportType.charAt(0).toUpperCase() + reportType.slice(1)} Report`
    const filteredData = movieData.filter((data) => data.movie_name === selectedOperator)
    const worksheet = XLSX.utils.json_to_sheet(filteredData)
    const workbook = XLSX.utils.book_new()
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Report Data')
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

          {/* Add margin-right to create a gap between the select dropdown and the buttons */}
          <Select
            value={selectedOperator}
            onChange={(e) => setSelectedOperator(e.target.value)}
            displayEmpty
            inputProps={{ 'aria-label': 'Without label' }}
            style={{ marginLeft: '10px', marginRight: '10px' }} // Adjust the margin here
          >
            <MenuItem value="" disabled>
              Select Operator
            </MenuItem>
            {operator.map((operate) => (
              <MenuItem key={operate.id} value={operate.name}>
                {operate.name}
              </MenuItem>
            ))}
          </Select>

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
                      Total Collection
                    </TableCell>
                    <TableCell align="center" style={{ fontWeight: 'bold' }}>
                      Cash Collection
                    </TableCell>
                    <TableCell align="center" style={{ fontWeight: 'bold' }}>
                      Digital Collection
                    </TableCell>
                    <TableCell align="center" style={{ fontWeight: 'bold' }}>
                      Total Movie Count
                    </TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {movieData.map((data, index) => (
                    <TableRow key={index}>
                      <TableCell align="center">
                        {reportType === 'day'
                          ? data.date
                          : reportType === 'month'
                            ? data.month
                            : data.year}
                      </TableCell>
                      <TableCell align="center">{data.total_tickets}</TableCell>
                      <TableCell align="center">{data.total_collection}</TableCell>
                      <TableCell align="center">{data.total_cash}</TableCell>
                      <TableCell align="center">{data.total_digital}</TableCell>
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
