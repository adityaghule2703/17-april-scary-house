import React, { useState, useEffect } from 'react'
import {
  CContainer,
  CCol,
  CTable,
  CTableHead,
  CTableBody,
  CTableRow,
  CTableDataCell,
} from '@coreui/react'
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
import { fetchMainData } from '../typography/ApiView'
import CIcon from '@coreui/icons-react'
import { cilTrash } from '@coreui/icons'
import { handleOperatorDeleteFunction } from '../typography/DeleteApi'

const OperatorList = () => {
  const [operators, setOperators] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    // Fetch data from the API
    fetchOperatorData()
  }, [])

  const fetchOperatorData = async () => {
    await fetchMainData(
      'https://futuresind.com/scary-house-ticket-management/public/api/operators',
      setOperators,
      setLoading,
      setError,
    )
  }

  const handleDelete = async (id) => {
    handleOperatorDeleteFunction(
      `https://futuresind.com/scary-house-ticket-management/public/api/admin/delete-operator/${id}`,
      id,
      'Bearer  1|HyZQQoTUHp4gItC6NqSffwZkqF8ylrUuFQv8l67Z84b8fad0',
      setOperators,
    )
  }

  if (loading) {
    return (
      <CContainer className="justify-content-center">
        <CCol>
          <h1 className="md-4" style={{ fontSize: '26px', textAlign: 'center' }}>
            <b>OPERATOR LIST</b>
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
                      Name
                    </TableCell>
                    <TableCell align="center" style={{ fontWeight: 'bold' }}>
                      Username
                    </TableCell>
                    <TableCell align="center" style={{ fontWeight: 'bold' }}>
                      Added By
                    </TableCell>
                  </TableRow>
                </TableHead>
              </Table>
            </TableContainer>
          </Container>
          <div className="d-flex align-items-center justify-content-center">Loading...</div>
        </CCol>
      </CContainer>
    )
  }

  if (error || operators.length === 0) {
    return (
      <CContainer className="justify-content-center">
        <CCol>
          <h1 className="md-4" style={{ fontSize: '26px', textAlign: 'center' }}>
            <b>OPERATOR LIST</b>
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
                      Name
                    </TableCell>
                    <TableCell align="center" style={{ fontWeight: 'bold' }}>
                      Username
                    </TableCell>
                    <TableCell align="center" style={{ fontWeight: 'bold' }}>
                      Added By
                    </TableCell>
                  </TableRow>
                </TableHead>
              </Table>
            </TableContainer>
          </Container>
          <div className="d-flex align-items-center justify-content-center">No data Available</div>
        </CCol>
      </CContainer>
    )
  }

  return (
    <CContainer className="justify-content-center">
      <CCol>
        <h1 className="md-4" style={{ fontSize: '26px', textAlign: 'center' }}>
          <b>OPERATOR LIST</b>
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
                    Name
                  </TableCell>
                  <TableCell align="center" style={{ fontWeight: 'bold' }}>
                    Username
                  </TableCell>
                  <TableCell align="center" style={{ fontWeight: 'bold' }}>
                    Added By
                  </TableCell>
                  <TableCell align="center" style={{ fontWeight: 'bold' }}>
                    Action
                  </TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {operators.map((operator, index) => (
                  <TableRow key={index} sx={{ '&:last-child td, &:last-child th': { border: 0 } }}>
                    <TableCell align="center">{index + 1}</TableCell>
                    <TableCell align="center">
                      {operator.name.charAt(0).toUpperCase() + operator.name.slice(1)}
                    </TableCell>
                    <TableCell align="center">{operator.username}</TableCell>
                    <TableCell align="center">{operator.role}</TableCell>
                    <TableCell align="center">
                      <div
                        style={{ display: 'flex', justifyContent: 'center', paddingTop: '10px' }}
                      >
                        <CIcon
                          icon={cilTrash}
                          style={{ color: 'red', height: '22px', width: '22px' }}
                          onClick={() => handleDelete(operator.id)}
                        />
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </Container>
      </CCol>
    </CContainer>
  )
}

export default OperatorList
