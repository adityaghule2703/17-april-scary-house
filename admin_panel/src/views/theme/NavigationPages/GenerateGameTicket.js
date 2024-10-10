import React, { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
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
import {
  cilCalendar,
  cilCash,
  cilClock,
  cilCreditCard,
  cilDollar,
  cilGroup,
  cilPlus,
  cilQrCode,
  cilUser,
} from '@coreui/icons'
import { handleGameTicketSubmit } from '../Service/GameTicketApi'
import { fetchTicketId } from '../Service/FetchIdApi' // Import the fetchTicketId function

const GameTicket = () => {
  const navigate = useNavigate()
  const { id } = useParams()
  const [gameName, setGameName] = useState('')
  const [ticketDate, setTicketDate] = useState('')
  const [ticketTime, setTicketTime] = useState('')
  const [ticketRate, setTicketRate] = useState('')
  const [discount, setDiscount] = useState('')
  const [discountType, setDiscountType] = useState('percentage')
  const [netTotal, setNetTotal] = useState('')
  const [error, setError] = useState('')
  const [totalTickets, setTotalTickets] = useState('')
  const [total, setTotal] = useState('')
  const [cardPayment, setCardPayment] = useState('')
  const [cashPayment, setCashPayment] = useState('')
  const [digitalPayment, setDigitalPayment] = useState('')
  const [gameNames, setGameNames] = useState([]) // State to store game names
  const [selectedGameName, setSelectedGameName] = useState('')
  const [discounts, setDiscounts] = useState([])
  const [selectedDiscounts, setSelectedDiscounts] = useState('')

  useEffect(() => {
    const currentDate = new Date().toISOString().slice(0, 10)
    const currentTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    setTicketDate(currentDate)
    setTicketTime(currentTime)
  }, [])

  useEffect(() => {
    const fetchDiscountData = async () => {
      try {
        const response = await fetch(
          'https://futuresind.com/scary-house-ticket-management/public/api/discounts',
          {
            headers: {
              'Content-Type': 'application/json',
            },
          },
        )

        if (!response.ok) {
          throw new Error('Failed to fetch data')
        }

        const data = await response.json()
        setDiscounts(data && Array.isArray(data.data) ? data.data : [])
      } catch (error) {
        console.error('Error fetching discount data:', error)
        setError('Failed to fetch data')
      }
    }
    fetchDiscountData()
  }, [])

  useEffect(() => {
    const fetchGamesData = async () => {
      try {
        const response = await fetch(
          `https://futuresind.com/scary-house-ticket-management/public/api/games/${id}`,
          {
            headers: {
              'Content-Type': 'application/json',
            },
          },
        )

        if (!response.ok) {
          throw new Error('Failed to fetch data')
        }

        const data = await response.json()

        // Check if data is not null and has the gameName property
        if (data && data.gameName && data.ticketPrice) {
          setGameName(data.gameName)
          setTicketRate(data.ticketPrice) // Set ticketRate state here
        } else {
          console.error('Game name or ticket rate not found in fetched data')
          setError('Failed to fetch game data')
        }
      } catch (error) {
        console.error('Error fetching games data:', error)
        setError('Failed to fetch data')
      }
    }

    fetchGamesData()
  }, [id])

  const handleSubmit = async (event) => {
    event.preventDefault()
    await handleGameTicketSubmit(
      'https://futuresind.com/scary-house-ticket-management/public/api/game-tickets',
      'POST',
      gameName,
      ticketDate,
      ticketTime,
      ticketRate,
      discountType,
      discount,
      netTotal,
      totalTickets,
      cardPayment || 0,
      cashPayment || 0,
      digitalPayment || 0,
      total,
      setError,
      navigate,
      setGameName,
      setTicketDate,
      setTicketTime,
      setTicketRate,
      setDiscountType,
      setDiscount,
      setNetTotal,
      setTotalTickets,
      setCardPayment,
      setCashPayment,
      setDigitalPayment,
      setTotal,
    )
  }

  // Function to calculate the total payment amount
  const calculateTotalPayment = () => {
    const calculatedTotal = parseFloat(ticketRate) * parseInt(totalTickets)
    setTotal(calculatedTotal.toFixed(2))
    calculateNetPayment(calculatedTotal)
  }

  const calculateNetPayment = (totalPayment) => {
    const netPayment = totalPayment - parseFloat(discount)
    setNetTotal(netPayment.toFixed(2))
  }

  // Inside handleDiscountSelection function
  const handleDiscountSelection = (discount) => {
    setSelectedDiscounts(discount.discount_Type) // Assuming the field name is discount_Type
  }

  // Update calculateTotalPayment function to calculate total on changes
  useEffect(() => {
    calculateTotalPayment()
  }, [ticketRate, totalTickets])

  // Update calculateNetPayment function to calculate net total on changes
  useEffect(() => {
    calculateNetPayment(total)
  }, [total, discount])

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
                      <b>GENERATE GAME TICKET</b>
                    </h1>
                    <CInputGroup className="mb-3">
                      <CInputGroupText>
                        <CIcon icon={cilUser} />
                      </CInputGroupText>
                      <CFormInput
                        placeholder="Game Name"
                        value={gameName}
                        readOnly // Make the field uneditable
                      />
                    </CInputGroup>
                    <CRow>
                      <CCol md={6}>
                        <CInputGroup className="mb-3">
                          <CInputGroupText>
                            <CIcon icon={cilCalendar} />
                          </CInputGroupText>
                          <CFormInput
                            type="date"
                            placeholder="Ticket Date"
                            value={ticketDate}
                            onChange={(e) => setTicketDate(e.target.value)}
                            readOnly // Make the field uneditable
                          />
                        </CInputGroup>
                      </CCol>
                      <CCol md={6}>
                        <CInputGroup className="mb-3">
                          <CInputGroupText>
                            <CIcon icon={cilClock} />
                          </CInputGroupText>
                          <CFormInput
                            type="text"
                            placeholder="Ticket Time"
                            value={ticketTime}
                            readOnly // Make the field uneditable
                          />
                        </CInputGroup>
                      </CCol>
                    </CRow>
                    <CInputGroup className="mb-3">
                      <CInputGroupText>
                        <CIcon icon={cilDollar} />
                      </CInputGroupText>
                      <CFormInput
                        placeholder="Ticket Rate"
                        type="number"
                        value={ticketRate}
                        readOnly
                      />
                    </CInputGroup>

                    <CInputGroup className="mb-3">
                      <CInputGroupText>
                        <CIcon icon={cilGroup} />
                      </CInputGroupText>
                      <CFormInput
                        placeholder="Total Tickets"
                        type="number"
                        value={totalTickets}
                        onChange={(e) => {
                          setTotalTickets(e.target.value)
                        }}
                      />
                    </CInputGroup>

                    <CInputGroup className="mb-3">
                      <CInputGroupText>
                        <CIcon icon={cilDollar} />
                      </CInputGroupText>
                      <CFormInput
                        placeholder="Total Payment"
                        type="number"
                        value={total}
                        readOnly // Make the field uneditable
                      />
                    </CInputGroup>
                    <CRow>
                      <CInputGroup className="mb-3">
                        <CInputGroupText>
                          <CIcon icon={cilCash} />
                        </CInputGroupText>
                        <CDropdown>
                          <CDropdownToggle caret>
                            {selectedDiscounts ? selectedDiscounts : 'Discount Type'}
                          </CDropdownToggle>
                          <CDropdownMenu>
                            {discounts.map((discount, index) => (
                              <CDropdownItem
                                key={index}
                                onClick={() => {
                                  handleDiscountSelection(discount)
                                  setSelectedDiscounts(discount.discount_type)
                                }}
                              >
                                {discount.discount_type}
                              </CDropdownItem>
                            ))}
                          </CDropdownMenu>
                        </CDropdown>
                      </CInputGroup>
                    </CRow>
                    <CRow>
                      <CCol>
                        <CInputGroup className="mb-3">
                          <CInputGroupText>
                            <CIcon icon={cilDollar} />
                          </CInputGroupText>
                          <CFormInput
                            placeholder="Discount"
                            type="number"
                            value={discount}
                            onChange={(e) => {
                              setDiscount(e.target.value)
                            }}
                          />
                        </CInputGroup>
                      </CCol>
                    </CRow>
                    <CInputGroup className="mb-3">
                      <CInputGroupText>
                        <CIcon icon={cilPlus} />
                      </CInputGroupText>
                      <CFormInput
                        placeholder="Net Total"
                        type="number"
                        value={netTotal}
                        onClick={() => {
                          calculateNetPayment(total)
                        }}
                        readOnly // Make the field uneditable
                      />
                    </CInputGroup>
                    <CRow>
                      <CCol md={6}>
                        <CInputGroup className="mb-3">
                          <CInputGroupText>
                            <CIcon icon={cilCreditCard} />
                          </CInputGroupText>
                          <CFormInput
                            placeholder="Card"
                            type="number"
                            value={cardPayment}
                            onChange={(e) => setCardPayment(e.target.value)}
                            onFocus={(e) => (e.target.placeholder = '')}
                            onBlur={(e) => (e.target.placeholder = 'Card')}
                          />
                        </CInputGroup>
                      </CCol>
                      <CCol md={6}>
                        <CInputGroup className="mb-3">
                          <CInputGroupText>
                            <CIcon icon={cilCash} />
                          </CInputGroupText>
                          <CFormInput
                            placeholder="Cash"
                            type="number"
                            value={cashPayment}
                            onChange={(e) => setCashPayment(e.target.value)}
                            onFocus={(e) => (e.target.placeholder = '')}
                            onBlur={(e) => (e.target.placeholder = 'Cash')}
                          />
                        </CInputGroup>
                      </CCol>
                      <CCol md={6}>
                        <CInputGroup className="mb-3">
                          <CInputGroupText>
                            <CIcon icon={cilQrCode} />
                          </CInputGroupText>
                          <CFormInput
                            placeholder="Digital"
                            type="number"
                            value={digitalPayment}
                            onChange={(e) => setDigitalPayment(e.target.value)}
                            onFocus={(e) => (e.target.placeholder = '')}
                            onBlur={(e) => (e.target.placeholder = 'Digital')}
                          />
                        </CInputGroup>
                      </CCol>
                    </CRow>

                    <div className="mb-4">
                      <CButton color="primary" type="submit">
                        Preview
                      </CButton>
                    </div>
                    {error && <div className="text-danger">{error}</div>}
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

export default GameTicket
