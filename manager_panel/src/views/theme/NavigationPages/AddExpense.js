import React, { useState, useEffect } from 'react'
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
  CDropdown,
  CDropdownToggle,
  CDropdownMenu,
  CDropdownItem,
} from '@coreui/react'
import { cilCalendar, cilCash, cilMoney, cilOpentype, cilUser } from '@coreui/icons'
import { handleExpenseSubmit } from '../Service/ExpenseApi'

const AddExpenseForm = () => {
  const navigate = useNavigate()
  const [expenseName, setExpenseName] = useState('')
  const [expenseDate, setExpenseDate] = useState('')
  const [expenseCategory, setExpenseCategory] = useState(null) // Initialize to null
  const [expenseCategories, setExpenseCategories] = useState([])
  const [amount, setAmount] = useState('')
  const [error, setError] = useState('')
  const [description, setDescription] = useState('')
  const [dropdownOpen, setDropdownOpen] = useState(false)

  const toggleDropdown = () => setDropdownOpen(!dropdownOpen)

  useEffect(() => {
    // Fetch expense categories from the API
    fetchExpenseCategories()
  }, [])

  const fetchExpenseCategories = async () => {
    try {
      const response = await fetch(
        'https://futuresind.com/scary-house-ticket-management/public/api/expense-categories',
        {
          headers: {
            'Content-Type': 'application/json',
            Authorization: 'Bearer 45|RmFjNKnAhNKqruhU3hNcyKEzq4kltmCPsCh0b3old9e726dd',
          },
        },
      )

      if (!response.ok) {
        throw new Error('Failed to fetch expense categories')
      }

      const data = await response.json()

      setExpenseCategories(data)
    } catch (error) {
      console.error('Error fetching expense categories:', error)
    }
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    await handleExpenseSubmit(
      'https://futuresind.com/scary-house-ticket-management/public/api/expenses',
      'POST',
      expenseName,
      expenseDate,
      expenseCategory,
      amount,
      description,
      setError,
      navigate,
      setExpenseName,
      setExpenseDate,
      setExpenseCategory,
      setDescription,
      setAmount,
    )
  }

  return (
    <div className="bg-body-tertiary d-flex align-items-center justify-content-center min-vh-87">
      <CContainer>
        <CRow className="justify-content-center">
          <CCol md={8}>
            <CCardGroup>
              <CCard className="p-4">
                <CCardBody>
                  <CForm onSubmit={handleSubmit}>
                    <h1 className="mt-4 mb-4" style={{ fontSize: '26px', textAlign: 'center' }}>
                      <b>ADD EXPENSE</b>
                    </h1>
                    <CInputGroup className="mb-3">
                      <CInputGroupText>
                        <CIcon icon={cilMoney} />
                      </CInputGroupText>
                      <CFormInput
                        placeholder="Expense for"
                        value={expenseName}
                        onChange={(e) => setExpenseName(e.target.value)}
                      />
                    </CInputGroup>
                    <CInputGroup className="mb-3">
                      <CInputGroupText>
                        <CIcon icon={cilCash} />
                      </CInputGroupText>
                      <CFormInput
                        placeholder="Amount"
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                      />
                    </CInputGroup>
                    <CCol md={6}>
                      <CInputGroup className="mb-3">
                        <CInputGroupText>
                          <CIcon icon={cilCalendar} />
                        </CInputGroupText>
                        <CFormInput
                          type="date"
                          placeholder="Expense Date"
                          value={expenseDate}
                          onChange={(e) => setExpenseDate(e.target.value)}
                        />
                      </CInputGroup>
                    </CCol>
                    <CInputGroup className="mb-3">
                      <CInputGroupText>
                        <CIcon icon={cilUser} />
                      </CInputGroupText>
                      <CDropdown isOpen={dropdownOpen} toggle={toggleDropdown}>
                        <CDropdownToggle caret>
                          {expenseCategory ? expenseCategory : 'Select Category'}
                        </CDropdownToggle>
                        <CDropdownMenu>
                          {expenseCategories.map((category) => (
                            <CDropdownItem
                              key={category.id}
                              onClick={() => setExpenseCategory(category.expense_category)}
                            >
                              {category.expense_category}
                            </CDropdownItem>
                          ))}
                        </CDropdownMenu>
                      </CDropdown>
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

export default AddExpenseForm
