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
} from '@mui/material'
import { cilTrash } from '@coreui/icons'
import CIcon from '@coreui/icons-react'
import { fetchMainData } from '../typography/ApiView'
import { handleDeleteFunction } from '../typography/DeleteApi'

const OperatorList = () => {
  const [discounts, setDiscounts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    // Fetch data from the API
    fetchDiscountData()
  }, [])

  const fetchDiscountData = async () => {
    await fetchMainData(
      'https://futuresind.com/scary-house-ticket-management/public/api/discounts',
      setDiscounts,
      setLoading,
      setError,
    )
  }

  const handleDelete = async (id) => {
    await handleDeleteFunction(
      `https://futuresind.com/scary-house-ticket-management/public/api/discounts/${id}`,
      id,
      setDiscounts,
    )
  }

  if (loading) {
    return <div className="d-flex align-items-center justify-content-center">Loading...</div>
  }

  if (error) {
    return <div>Error: {error}</div>
  }

  return (
    <CContainer className="justify-content-center">
      <CCol>
        <h1 className="md-4" style={{ fontSize: '26px', textAlign: 'center' }}>
          <b>DISCOUNT TYPES LIST</b>
        </h1>
        <Container className="justify-content-center">
          <TableContainer component={Paper}>
            <Table sx={{ minWidth: 650 }} aria-label="simple table">
              <TableHead>
                <TableRow>
                  <TableCell align="center" style={{ fontWeight: 'bold' }}>
                    Id
                  </TableCell>
                  <TableCell align="center" style={{ fontWeight: 'bold' }}>
                    Discount Type
                  </TableCell>
                  <TableCell align="center" style={{ fontWeight: 'bold' }}>
                    Action
                  </TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {discounts.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={3} align="center">
                      No data available
                    </TableCell>
                  </TableRow>
                ) : (
                  discounts.map((discount, index) => (
                    <TableRow
                      key={index}
                      sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
                    >
                      <TableCell align="center">{index + 1}</TableCell>
                      <TableCell align="center">
                        {discount.discount_type.charAt(0).toUpperCase() +
                          discount.discount_type.slice(1)}
                      </TableCell>
                      <TableCell align="center">
                        <div
                          style={{ display: 'flex', justifyContent: 'center', paddingTop: '10px' }}
                        >
                          <CIcon
                            icon={cilTrash}
                            style={{ color: 'red', height: '22px', width: '22px' }}
                            onClick={() => handleDelete(discount.id)}
                          />
                        </div>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </TableContainer>
        </Container>
      </CCol>
    </CContainer>
  )
}

export default OperatorList
