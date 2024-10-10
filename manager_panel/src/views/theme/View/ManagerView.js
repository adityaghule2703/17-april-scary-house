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
import { fetchMainData } from '../typography/ApiView'
import CIcon from '@coreui/icons-react'
import { cilTrash } from '@coreui/icons'
import { handleOperatorDeleteFunction } from '../typography/DeleteApi'

const OperatorList = () => {
  const [operators, setOperators] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetchOperatorData()
  }, [])

  const fetchOperatorData = async () => {
    await fetchMainData(
      'https://futuresind.com/scary-house-ticket-management/public/api/managers?acc',
      setOperators,
      setLoading,
      setError,
    )
  }

  const handleDelete = async (id) => {
    const token = 'Bearer 4|X4tebqCuDTTENAPSS3j6MHmE82ZY3hTpQHf5j11Jb4fe6f1c' // Use your token here
    try {
      await handleOperatorDeleteFunction(
        `https://futuresind.com/scary-house-ticket-management/public/api/admin/delete-manager/${id}`,
        id,
        token,
        setOperators,
      )
    } catch (error) {
      console.error('Failed to delete operator:', error)
    }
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
          <b>MANAGER LIST</b>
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
                    Action
                  </TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {operators.map((operator, index) => (
                  <TableRow
                    key={operator.id}
                    sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
                  >
                    <TableCell align="center">{index + 1}</TableCell>
                    <TableCell align="center">
                      {operator.name.charAt(0).toUpperCase() + operator.name.slice(1)}
                    </TableCell>
                    <TableCell align="center">{operator.username}</TableCell>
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
