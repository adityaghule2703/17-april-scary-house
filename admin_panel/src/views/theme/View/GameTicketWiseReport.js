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
    Box,
    TablePagination,
    CircularProgress,
    Alert,
    AlertTitle,
} from '@mui/material'
import * as XLSX from 'xlsx'

const FetchReports = () => {
    const [gameData, setGameData] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)
    const [reportType, setReportType] = useState('Gamewise')
    const [page, setPage] = useState(0)
    const [rowsPerPage, setRowsPerPage] = useState(10)
    const [totalCount, setTotalCount] = useState(0)
    const [allDataForExport, setAllDataForExport] = useState([])

    // Fetch paginated data
    const fetchGameData = async (pageNum = 1, perPage = rowsPerPage) => {
        try {
            setLoading(true)
            setError(null)
            
            const url = `http://192.168.1.35/scary-house-ticket-management/public/api/game-tickets?accept=app&page=${pageNum}&per_page=${perPage}`
            console.log('Fetching from URL:', url)
            
            const response = await fetch(url, {
                method: 'GET',
                headers: {
                    'Accept': 'application/json',
                    'Content-Type': 'application/json',
                }
            })
            
            console.log('Response status:', response.status)
            
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`)
            }
            
            const result = await response.json()
            console.log('API Response:', result)
            
            // Handle paginated response structure
            const ticketsData = Array.isArray(result.data) ? result.data : []
            setGameData(ticketsData)
            
            // Set total count from pagination metadata
            if (result.meta && result.meta.total) {
                setTotalCount(result.meta.total)
            } else if (result.total) {
                setTotalCount(result.total)
            } else if (result.pagination && result.pagination.total) {
                setTotalCount(result.pagination.total)
            } else {
                setTotalCount(ticketsData.length)
            }
            
            setError(null)
            
        } catch (error) {
            console.error('Fetch error details:', error)
            let errorMessage = 'Error fetching game data: '
            if (error.message === 'Failed to fetch') {
                errorMessage += 'Cannot connect to the server. Please check if the server is running and CORS is enabled.'
            } else {
                errorMessage += error.message
            }
            setError(errorMessage)
            setGameData([])
            setTotalCount(0)
        } finally {
            setLoading(false)
        }
    }

    // Fetch all data for export
    const fetchAllDataForExport = async () => {
        try {
            const url = 'http://192.168.1.35/scary-house-ticket-management/public/api/game-tickets?accept=app'
            console.log('Fetching all data for export from:', url)
            
            const response = await fetch(url, {
                method: 'GET',
                headers: {
                    'Accept': 'application/json',
                    'Content-Type': 'application/json',
                }
            })
            
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`)
            }
            
            const result = await response.json()
            const allData = Array.isArray(result.data) ? result.data : []
            setAllDataForExport(allData)
            return allData
            
        } catch (error) {
            console.error('Error fetching all data for export:', error)
            throw error
        }
    }

    useEffect(() => {
        fetchGameData(page + 1, rowsPerPage)
    }, [page, rowsPerPage, reportType])

    const downloadExcel = async () => {
        try {
            setLoading(true)
            let exportData = allDataForExport
            
            // If we don't have all data cached, fetch it
            if (exportData.length === 0) {
                exportData = await fetchAllDataForExport()
            }
            
            if (!Array.isArray(exportData) || exportData.length === 0) {
                alert('No data available to download')
                return
            }

            const title = `${reportType.charAt(0).toUpperCase() + reportType.slice(1)} Report`

            const tableColumn = [
                'ID',
                'Game Name',
                'Ticket Date',
                'Ticket Time',
                'Ticket Rate',
                'Total Tickets',
                'Card Payment',
                'Cash Payment',
                'Digital Payment',
                'Total',
                'Discount',
                'Net Total',
            ]

            const tableRows = exportData.map((item) => [
                item.id || '',
                item.game_name || '',
                item.ticket_date || '',
                item.ticket_time || '',
                item.ticket_rate || '',
                item.total_tickets || '',
                item.card_payment || '',
                item.cash_payment || '',
                item.digital_payment || '',
                item.total || '',
                item.discount || '',
                item.net_total || '',
            ])

            const formattedData = [tableColumn, ...tableRows]
            const worksheet = XLSX.utils.aoa_to_sheet(formattedData)
            const workbook = XLSX.utils.book_new()
            XLSX.utils.book_append_sheet(workbook, worksheet, 'Report Data')
            XLSX.writeFile(workbook, `${title}.xlsx`)
            
        } catch (error) {
            console.error('Export error:', error)
            alert('Error exporting data. Please try again.')
        } finally {
            setLoading(false)
        }
    }

    const handleChangePage = (event, newPage) => {
        setPage(newPage)
    }

    const handleChangeRowsPerPage = (event) => {
        const newRowsPerPage = parseInt(event.target.value, 10)
        setRowsPerPage(newRowsPerPage)
        setPage(0)
    }

    if (loading && gameData.length === 0) {
        return (
            <CContainer className="justify-content-center">
                <CCol>
                    <Box display="flex" justifyContent="center" alignItems="center" minHeight="400px" flexDirection="column">
                        <CircularProgress />
                        <p style={{ marginTop: '20px' }}>Loading game data...</p>
                    </Box>
                </CCol>
            </CContainer>
        )
    }

    if (error) {
        return (
            <CContainer className="justify-content-center">
                <CCol>
                    <Alert severity="error" sx={{ mt: 2 }}>
                        <AlertTitle>Error</AlertTitle>
                        {error}
                    </Alert>
                    <Box display="flex" justifyContent="center" mt={2}>
                        <Button variant="contained" onClick={() => fetchGameData(page + 1, rowsPerPage)}>
                            Retry
                        </Button>
                    </Box>
                </CCol>
            </CContainer>
        )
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
                        justifyContent: 'end',
                        alignItems: 'center',
                        marginBottom: '20px',
                    }}
                >
                    <Button
                        variant="contained"
                        color="success"
                        style={{ marginLeft: '20px' }}
                        onClick={downloadExcel}
                        disabled={totalCount === 0}
                    >
                        Download Excel
                    </Button>
                </Box>
                <Container className="justify-content-center">
                    {!error && totalCount === 0 && (
                        <Alert severity="info" sx={{ mt: 2 }}>
                            No data available
                        </Alert>
                    )}
                    {!error && gameData.length > 0 && (
                        <>
                            <Alert severity="success" sx={{ mb: 2 }}>
                                Showing {gameData.length} of {totalCount} records
                            </Alert>
                            <TableContainer component={Paper}>
                                <Table sx={{ minWidth: 650 }} aria-label="game tickets table">
                                    <TableHead>
                                        <TableRow>
                                            <TableCell align="center" style={{ fontWeight: 'bold' }}>ID</TableCell>
                                            <TableCell align="center" style={{ fontWeight: 'bold' }}>Game Name</TableCell>
                                            <TableCell align="center" style={{ fontWeight: 'bold' }}>Ticket Date</TableCell>
                                            <TableCell align="center" style={{ fontWeight: 'bold' }}>Ticket Time</TableCell>
                                            <TableCell align="center" style={{ fontWeight: 'bold' }}>Ticket Rate</TableCell>
                                            <TableCell align="center" style={{ fontWeight: 'bold' }}>Total Tickets</TableCell>
                                            <TableCell align="center" style={{ fontWeight: 'bold' }}>Card Payment</TableCell>
                                            <TableCell align="center" style={{ fontWeight: 'bold' }}>Cash Payment</TableCell>
                                            <TableCell align="center" style={{ fontWeight: 'bold' }}>Digital Payment</TableCell>
                                            <TableCell align="center" style={{ fontWeight: 'bold' }}>Total</TableCell>
                                            <TableCell align="center" style={{ fontWeight: 'bold' }}>Discount</TableCell>
                                            <TableCell align="center" style={{ fontWeight: 'bold' }}>Net Total</TableCell>
                                        </TableRow>
                                    </TableHead>
                                    <TableBody>
                                        {gameData.map((data) => (
                                            <TableRow key={data.id}>
                                                <TableCell align="center">{data.id || '-'}</TableCell>
                                                <TableCell align="center">{data.game_name || '-'}</TableCell>
                                                <TableCell align="center">{data.ticket_date || '-'}</TableCell>
                                                <TableCell align="center">{data.ticket_time || '-'}</TableCell>
                                                <TableCell align="center">{data.ticket_rate || '-'}</TableCell>
                                                <TableCell align="center">{data.total_tickets || '-'}</TableCell>
                                                <TableCell align="center">{data.card_payment || '-'}</TableCell>
                                                <TableCell align="center">{data.cash_payment || '-'}</TableCell>
                                                <TableCell align="center">{data.digital_payment || '-'}</TableCell>
                                                <TableCell align="center">{data.total || '-'}</TableCell>
                                                <TableCell align="center">{data.discount || '-'}</TableCell>
                                                <TableCell align="center">{data.net_total || '-'}</TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                                <TablePagination
                                    rowsPerPageOptions={[10, 25, 50, 100]}
                                    component="div"
                                    count={totalCount}
                                    rowsPerPage={rowsPerPage}
                                    page={page}
                                    onPageChange={handleChangePage}
                                    onRowsPerPageChange={handleChangeRowsPerPage}
                                />
                            </TableContainer>
                        </>
                    )}
                </Container>
            </CCol>
        </CContainer>
    )
}

export default FetchReports