import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import CIcon from '@coreui/icons-react'
import {
  CButton,
  CCard,
  CCardBody,
  CCardGroup,
  CCol,
  CContainer,
  CForm,
  CFormInput,
  CInputGroup,
  CInputGroupText,
  CRow,
} from '@coreui/react'
import { cilMoney, cilOpentype } from '@coreui/icons'
import { handleExpenseCategorySubmit } from '../Service/ExpenseCategoryApi'

const ExpenseCategory = () => {
  const navigate = useNavigate()
  const [expenseCategory, setExpenseCategory] = useState('')
  const [description, setDescription] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = async (event) => {
    event.preventDefault()
    await handleExpenseCategorySubmit(
      'https://futuresind.com/scary-house-ticket-management/public/api/expense-categories',
      'POST',
      expenseCategory,
      description,
      setError,
      navigate,
      setExpenseCategory,
      setDescription,
    )
  }

  return (
    <div className="bg-body-tertiary d-flex align-items-center justify-content-center min-vh-85">
      <CContainer style={{ maxWidth: '700px' }} className="mt-4 mb-4">
        <CRow className="justify-content-center">
          <CCol md={8}>
            <CCardGroup>
              <CCard className="p-4">
                <CCardBody>
                  <CForm onSubmit={handleSubmit}>
                    <h1 className="mt-4 mb-4" style={{ fontSize: '26px' }}>
                      <b>ADD EXPENSE CATEGORY</b>
                    </h1>
                    <CInputGroup className="mb-3">
                      <CInputGroupText>
                        <CIcon icon={cilMoney} />
                      </CInputGroupText>
                      <CFormInput
                        placeholder="Expense Category"
                        value={expenseCategory}
                        onChange={(e) => setExpenseCategory(e.target.value)}
                      />
                    </CInputGroup>
                    <CInputGroup className="mb-3">
                      <CInputGroupText>
                        <CIcon icon={cilOpentype} />
                      </CInputGroupText>
                      <CFormInput
                        placeholder="Description"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                      />
                    </CInputGroup>
                    {error && <div className="text-danger">{error}</div>}
                    <CRow className="gx-2">
                      {' '}
                      {/* Add the class "gx-2" to reduce horizontal gap */}
                      <CCol xs={6}>
                        <CButton type="submit" color="primary" className="px-4">
                          ADD
                        </CButton>
                      </CCol>
                    </CRow>
                  </CForm>
                </CCardBody>
              </CCard>
            </CCardGroup>
          </CCol>
        </CRow>
      </CContainer>
    </div>
  )
}

export default ExpenseCategory
