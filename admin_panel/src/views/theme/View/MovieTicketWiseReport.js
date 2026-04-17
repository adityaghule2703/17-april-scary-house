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
    TablePagination,
} from '@mui/material'
import jsPDF from 'jspdf'
import 'jspdf-autotable'
import * as XLSX from 'xlsx'

const FetchReports = () => {
    const [ticketData, setTicketData] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)
    const [page, setPage] = useState(0)
    const [rowsPerPage, setRowsPerPage] = useState(10)


    useEffect(() => {
        fetchTicketData()
    }, [])

    const fetchTicketData = async () => {
        try {
            const response = await fetch('http://192.168.1.35/scary-house-ticket-management/public/api/permanent')
            const data = await response.json()
            setTicketData(data)
            setLoading(false)
        } catch (error) {
            setError('Error fetching ticket data')
            setLoading(false)
        }
    }

    const downloadExcel = () => {

        const headers = [
            ['Ticket Id', 'Movie Name', 'Ticket Date', 'Seats', 'Ticket Price', 'Total Price',
                'Discount Amount', 'Net Amount', 'Seat Numbers', 'Start Time', 'End Time'],
        ];

        const dataRows = ticketData.map((data) => [
            data.id,
            data.movie_name,
            data.ticket_date,
            data.no_seats,
            data.ticket_price,
            data.total_price,
            data.discount_amount,
            data.net_amount,
            data.seat_no,
            data.starttime,
            data.endtime,
        ]);


        const worksheetData = [...headers, ...dataRows];
        const worksheet = XLSX.utils.aoa_to_sheet(worksheetData);
        const workbook = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(workbook, worksheet, 'Ticket Data');
        XLSX.writeFile(workbook, 'Ticket_Report.xlsx');
    };

    const handleChangePage = (event, newPage) => {
        setPage(newPage)
    }

    const handleChangeRowsPerPage = (event) => {
        setRowsPerPage(parseInt(event.target.value, 10))
        setPage(0)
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
                                        <TableCell align="center" style={{ fontWeight: 'bold' }}>Movie Id</TableCell>
                                        <TableCell align="center" style={{ fontWeight: 'bold' }}>Movie Name</TableCell>
                                        <TableCell align="center" style={{ fontWeight: 'bold' }}>Ticket Date</TableCell>
                                        <TableCell align="center" style={{ fontWeight: 'bold' }}>Seats</TableCell>
                                        <TableCell align="center" style={{ fontWeight: 'bold' }}>Ticket Price</TableCell>
                                        <TableCell align="center" style={{ fontWeight: 'bold' }}>Total Price</TableCell>
                                        <TableCell align="center" style={{ fontWeight: 'bold' }}>Discount Amount</TableCell>
                                        <TableCell align="center" style={{ fontWeight: 'bold' }}>Net Amount</TableCell>
                                        <TableCell align="center" style={{ fontWeight: 'bold' }}>Seat Numbers</TableCell>
                                        <TableCell align="center" style={{ fontWeight: 'bold' }}>Start Time</TableCell>
                                        <TableCell align="center" style={{ fontWeight: 'bold' }}>End Time</TableCell>
                                    </TableRow>
                                </TableHead>
                                <TableBody>
                                    {ticketData.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage).map((data, index) => (
                                        <TableRow key={index}>
                                            <TableCell align="center">{data.id}</TableCell>
                                            <TableCell align="center">{data.movie_name}</TableCell>
                                            <TableCell align="center">{data.ticket_date}</TableCell>
                                            <TableCell align="center">{data.no_seats}</TableCell>
                                            <TableCell align="center">{data.ticket_price}</TableCell>
                                            <TableCell align="center">{data.total_price}</TableCell>
                                            <TableCell align="center">{data.discount_amount}</TableCell>
                                            <TableCell align="center">{data.net_amount}</TableCell>
                                            <TableCell align="center">{data.seat_no}</TableCell>
                                            <TableCell align="center">{data.starttime}</TableCell>
                                            <TableCell align="center">{data.endtime}</TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>

                            </Table>
                            <TablePagination
                                rowsPerPageOptions={[10, 25, 50]}
                                component="div"
                                count={ticketData.length}
                                rowsPerPage={rowsPerPage}
                                page={page}
                                onPageChange={handleChangePage}
                                onRowsPerPageChange={handleChangeRowsPerPage}
                            />
                        </TableContainer>
                    )}
                </Container>
            </CCol>
        </CContainer>
    )
}

export default FetchReports
