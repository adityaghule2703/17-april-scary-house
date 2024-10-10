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

const FetchOperatorReports = () => {
  const [gameData, setGameData] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [reportType, setReportType] = useState('day')
  const [operators, setOperators] = useState([])
  const [selectedOperator, setSelectedOperator] = useState('')

  useEffect(() => {
    fetchGameData()
    fetchOperators()
  }, [reportType, selectedOperator])

  const fetchGameData = async () => {
    try {
      let url = ''
      if (reportType === 'day') {
        url = `https://futuresind.com/scary-house-ticket-management/public/api/daily?operator=${selectedOperator}`
      } else if (reportType === 'month') {
        url = `https://futuresind.com/scary-house-ticket-management/public/api/monthly?operator=${selectedOperator}`
      } else if (reportType === 'year') {
        url = `https://futuresind.com/scary-house-ticket-management/public/api/yearly?operator=${selectedOperator}`
      }

      const data = await fetchMainReportData(url, setGameData, setLoading, setError)

      if (data && data.game_data) {
        // Filter game data based on the selected operator
        setGameData(data.game_data.filter((item) => item.operator === selectedOperator))
      } else {
        setGameData([])
      }

      setLoading(false)
      setError(null)
    } catch (error) {
      console.error('Error fetching game data:', error)
      setError('Error fetching game data')
    }
  }

  const fetchOperators = async () => {
    await fetchMainData(
      'https://futuresind.com/scary-house-ticket-management/public/api/operators',
      setOperators,
      setLoading,
      setError,
    )
  }

  const downloadPDF = () => {
    const doc = new jsPDF()
    const title = `${selectedOperator} Game ${reportType.charAt(0).toUpperCase() + reportType.slice(1)} Report`
    doc.text(title, 20, 10)

    const tableColumn = [
      reportType === 'day' ? 'Date' : reportType === 'month' ? 'Month' : 'Year',
      'Total Tickets',
      'Total Cash Payments',
      'Total Digital Payments',
      'Net Total',
    ]
    const tableRows = []

    gameData.forEach((data) => {
      const dataRow = [
        reportType === 'day' ? data.date : reportType === 'month' ? data.month : data.year,
        data.total_tickets,
        data.total_cash_payments,
        data.total_digital_payments,
        data.net_total,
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
    const title = `${selectedOperator} Game ${reportType.charAt(0).toUpperCase() + reportType.slice(1)} Report`
    const worksheet = XLSX.utils.json_to_sheet(gameData)
    const workbook = XLSX.utils.book_new()
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Report Data')
    XLSX.writeFile(workbook, `${title}.xlsx`)
  }

  const renderTableFields = () => {
    if (reportType === 'day') {
      return (
        <>
          <TableCell align="center" style={{ fontWeight: 'bold' }}>
            Game Name
          </TableCell>
          <TableCell align="center" style={{ fontWeight: 'bold' }}>
            Date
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
        </>
      )
    } else if (reportType === 'month') {
      return (
        <>
          <TableCell align="center" style={{ fontWeight: 'bold' }}>
            Game Name
          </TableCell>
          <TableCell align="center" style={{ fontWeight: 'bold' }}>
            Month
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
        </>
      )
    } else if (reportType === 'year') {
      return (
        <>
          <TableCell align="center" style={{ fontWeight: 'bold' }}>
            Game Name
          </TableCell>
          <TableCell align="center" style={{ fontWeight: 'bold' }}>
            Year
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
        </>
      )
    }
  }

  return (
    <CContainer className="justify-content-center">
      <CCol>
        <h1 className="md-4" style={{ fontSize: '26px', textAlign: 'center' }}>
          <b>Game Report</b>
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

          <Select
            value={selectedOperator}
            onChange={(e) => setSelectedOperator(e.target.value)}
            displayEmpty
            inputProps={{ 'aria-label': 'Without label' }}
            style={{ marginLeft: '10px', marginRight: '10px' }}
          >
            <MenuItem value="">Select Operator</MenuItem>
            {operators.map((operator) => (
              <MenuItem key={operator.id} value={operator.name}>
                {operator.name}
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
                  <TableRow>{renderTableFields()}</TableRow>
                </TableHead>
                <TableBody>
                  {gameData.map((data, index) => (
                    <TableRow key={index}>
                      {reportType === 'day' && (
                        <>
                          <TableCell align="center">{data.game_name}</TableCell>
                          <TableCell align="center">{data.date}</TableCell>
                          <TableCell align="center">{data.total_tickets}</TableCell>
                          <TableCell align="center">{data.total_cash_payments}</TableCell>
                          <TableCell align="center">{data.total_digital_payments}</TableCell>
                          <TableCell align="center">{data.net_total}</TableCell>
                        </>
                      )}
                      {reportType === 'month' && (
                        <>
                          <TableCell align="center">{data.game_name}</TableCell>
                          <TableCell align="center">{data.month}</TableCell>
                          <TableCell align="center">{data.total_tickets}</TableCell>
                          <TableCell align="center">{data.total_cash_payments}</TableCell>
                          <TableCell align="center">{data.total_digital_payments}</TableCell>
                          <TableCell align="center">{data.net_total}</TableCell>
                        </>
                      )}
                      {reportType === 'year' && (
                        <>
                          <TableCell align="center">{data.game_name}</TableCell>
                          <TableCell align="center">{data.year}</TableCell>
                          <TableCell align="center">{data.total_tickets}</TableCell>
                          <TableCell align="center">{data.total_cash_payments}</TableCell>
                          <TableCell align="center">{data.total_digital_payments}</TableCell>
                          <TableCell align="center">{data.net_total}</TableCell>
                        </>
                      )}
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

export default FetchOperatorReports
