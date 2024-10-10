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
import CIcon from '@coreui/icons-react'
import { cilTrash } from '@coreui/icons'
import { handleDeleteFunction } from '../typography/DeleteApi'
import { fetchData } from '../typography/ViewApi'

const ExpenseCategoryView = () => {
  const [expenseCategory, setCategoryExpenses] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    // Fetch data from the API
    fetchExpenseCategoryData()
  }, [])

  const fetchExpenseCategoryData = async () => {
    await fetchData(
      'https://futuresind.com/scary-house-ticket-management/public/api/expense-categories',
      setCategoryExpenses,
      setLoading,
      setError,
    )
  }

  const handleDelete = async (id) => {
    handleDeleteFunction(
      `https://futuresind.com/scary-house-ticket-management/public/api/expense-categories/${id}`,
      id,
      setCategoryExpenses,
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
          <b>CATEGORY LIST</b>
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
                    Category
                  </TableCell>
                  <TableCell align="center" style={{ fontWeight: 'bold' }}>
                    Description
                  </TableCell>
                  <TableCell align="center" style={{ fontWeight: 'bold' }}>
                    Action
                  </TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {expenseCategory.map((expenseCategory, index) => (
                  <TableRow key={index} sx={{ '&:last-child td, &:last-child th': { border: 0 } }}>
                    <TableCell align="center">{index + 1}</TableCell>
                    <TableCell align="center">{expenseCategory.expense_category}</TableCell>
                    <TableCell align="center">{expenseCategory.description}</TableCell>
                    <div style={{ display: 'flex', justifyContent: 'center', paddingTop: '10px' }}>
                      <CIcon
                        icon={cilTrash}
                        style={{ color: 'red', height: '22px', width: '22px' }}
                        onClick={() => handleDelete(expenseCategory.id)}
                      />
                    </div>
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

export default ExpenseCategoryView
