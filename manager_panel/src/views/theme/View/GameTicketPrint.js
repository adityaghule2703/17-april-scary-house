import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { CContainer, CCol, CCard, CRow, CButton } from '@coreui/react'
import {
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from '@mui/material'
import { fetchTicketId } from '../Service/FetchIdApi'

const RestaurantBillPrint = () => {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [ticketIdLength, setTicketIdLength] = useState(0)
  const navigate = useNavigate()

  useEffect(() => {
    const fetchOrdersData = async () => {
      try {
        const ordersLength = await fetchTicketId(setTicketIdLength, setError, setLoading)

        const response = await fetch(
          `https://futuresind.com/scary-house-ticket-management/public/api/game-tickets/${ordersLength}`,
          {
            headers: {
              'Content-Type': 'application/json',
            },
          },
        )

        if (!response.ok) {
          throw new Error('Failed to fetch data')
        }

        const responseData = await response.json()
        const ordersData = responseData.data

        setOrders(ordersData ? [ordersData] : [])
        setLoading(false)
      } catch (error) {
        console.error('Error fetching order data:', error)
        setError('Failed to fetch data')
        setLoading(false)
      }
    }

    fetchOrdersData()
  }, [ticketIdLength])

  const handlePrint = () => {
    const content = document.getElementById('print-content').innerHTML
    const printWindow = window.open('', '', 'height=500, width=500')
    printWindow.document.write('<html><head><title>Print</title>')
    printWindow.document.write('</head><body>')
    printWindow.document.write(content)
    printWindow.document.write('</body></html>')
    printWindow.document.close()
    printWindow.print()
    setTimeout(() => {
      printWindow.close()
      navigate('/theme/gameviewticket')
    }, 500)
  }

  if (loading) {
    return <div className="d-flex align-items-center justify-content-center">Loading...</div>
  }

  if (error) {
    return <div>Error: {error}</div>
  }

  return (
    <CContainer
      className="d-flex justify-content-center align-items-center"
      style={{ minHeight: '70vh' }}
    >
      <CCol xs={6}>
        <CCard
          style={{
            width: '350px',
            alignItems: 'center',
            height: '550px',
            overflow: 'hidden',
            justifyContent: 'center',
            marginBottom: '15px',
            marginTop: '0px',
          }}
        >
          <div id="print-content">
            {orders.map((order, index) => (
              <TableContainer
                component={Paper}
                key={index}
                style={{ maxWidth: '100%', marginBottom: '20px' }}
              >
                <Table>
                  <TableHead>
                    <TableRow>
                      <TableCell colSpan={2}>
                        <div style={{ textAlign: 'center' }}>
                          <h1 style={{ fontSize: '28px', fontWeight: 'bold' }}>
                            {order.game_name}
                          </h1>
                          <p
                            style={{
                              fontSize: '12px',
                              fontWeight: 500,
                              marginBottom: '5px',
                            }}
                          >
                            third floor, City Center Mall, Untwadi, Nashik
                          </p>
                          <p
                            style={{
                              fontSize: '14px',
                              fontWeight: 'bold',
                              textAlign: 'center',
                              marginBottom: '5px',
                            }}
                          >
                            GST No: 27AADFI2209N1ZB
                          </p>
                          <div
                            style={{
                              textAlign: 'end',
                              fontSize: '14px',
                              fontWeight: 'bold',
                              marginBottom: '5px',
                            }}
                          >
                            Ticket Number: {order.id}
                          </div>
                        </div>
                      </TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    <TableRow>
                      <TableCell>Date</TableCell>
                      <TableCell>{order.ticket_date}</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell>Ticket Count</TableCell>
                      <TableCell>{order.total_tickets}</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell>Ticket Price</TableCell>
                      <TableCell>{order.ticket_rate} rupees</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell>Total Amount</TableCell>
                      <TableCell>{order.total}</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell colSpan={2}>
                        <div style={{ display: 'flex', justifyContent: 'flex-start' }}>
                          <ul style={{ listStyleType: 'disc', marginBottom: '3px' }}>
                            <li style={{ fontSize: '12px', fontWeight: 500 }}>
                              Entry age 4 years and above
                            </li>
                            <li style={{ fontSize: '12px', fontWeight: 500 }}>
                              Child below 8 years should be accompanied
                            </li>
                            <li style={{ fontSize: '12px', fontWeight: 500 }}>
                              Rate Inclusive of all Taxes
                            </li>
                            <li style={{ fontSize: '12px', fontWeight: 500 }}>
                              Ticket Once Sold can Not get cancelled
                            </li>
                            <li style={{ fontSize: '12px', fontWeight: 500 }}>rule1</li>
                          </ul>
                        </div>
                        <div style={{ textAlign: 'center' }}>Thanking You!</div>
                      </TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </TableContainer>
            ))}
          </div>
        </CCard>
        <CRow className="justify-content-center mt-3">
          <CButton
            type="submit"
            color="primary"
            className="px-4"
            style={{ width: '150px' }}
            onClick={handlePrint}
          >
            Print
          </CButton>
        </CRow>
      </CCol>
    </CContainer>
  )
}

export default RestaurantBillPrint
