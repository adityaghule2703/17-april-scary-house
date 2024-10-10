import React, { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import CIcon from '@coreui/icons-react'
import styles from '../../../scss/Movie.module.scss'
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
import { cilCash, cilDollar, cilGroup, cilPlus, cilQrCode, cilUser } from '@coreui/icons'
import { handleGameTicketSubmit } from '../Service/GameTicketApi'
import { fetchTicketId } from '../Service/FetchIdApi'
import { FaTimes } from 'react-icons/fa'

const GameTicket = () => {
  const navigate = useNavigate()
  const { id } = useParams()
  const [gameName, setGameName] = useState('')
  const [ticketDate, setTicketDate] = useState('')
  const [ticketTime, setTicketTime] = useState('')
  const [ticketRate, setTicketRate] = useState(0)
  const [discount, setDiscount] = useState(0)
  const [discountType, setDiscountType] = useState('percentage')
  const [netTotal, setNetTotal] = useState(0)
  const [error, setError] = useState('')
  const [totalTickets, setTotalTickets] = useState(0)
  const [total, setTotal] = useState(0)
  const [cardPayment, setCardPayment] = useState(0)
  const [cashPayment, setCashPayment] = useState(0)
  const [digitalPayment, setDigitalPayment] = useState(0)
  const [discounts, setDiscounts] = useState([])
  const [operator, setOperator] = useState('')
  const [selectedDiscounts, setSelectedDiscounts] = useState('')
  const operatorName = localStorage.getItem('operatorName')
  const [showConfirmationPopup, setShowConfirmationPopup] = useState(false)
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [ticketIdLength, setTicketIdLength] = useState(0)
  const [rules, setRules] = useState([])
  const [ticketNumber, setTicketNumber] = useState(1)

  const fetchTotalTicketsForToday = async () => {
    try {
      const response = await fetch(
        'https://futuresind.com/scary-house-ticket-management/public/api/tickets/daywisess',
      )
      const data = await response.json()

      const movieData = data.game_data

      // Get today's date
      const today = new Date()
      const todayDate = today.toISOString().split('T')[0]

      // Filter movie data for today's date
      const movieDataForToday = movieData.find((item) => item.date === todayDate)

      // If movie data for today exists, return the total tickets, otherwise return 0
      const totalTicketsForToday = movieDataForToday ? movieDataForToday.total_tickets : 0

      const totalTickets = parseInt(totalTicketsForToday) + 1
      setTicketNumber(totalTickets.toString())
      return totalTicketsForToday
    } catch (error) {
      console.error('Error fetching total tickets for today:', error)
      return 0
    }
  }

  useEffect(() => {
    fetchTotalTicketsForToday()
  }, [ticketNumber])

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

  const handlePrintClick = () => {
    setShowConfirmationPopup(true)

    window.print()

    closePopup()
    setShowConfirmationPopup(false)

    navigate('/theme/viewticket')
  }

  const closePopup = () => {
    setShowConfirmationPopup(false)
  }

  useEffect(() => {
    const currentDate = new Date().toISOString().slice(0, 10)
    const currentTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    setTicketDate(currentDate)
    setTicketTime(currentTime)
    setOperator(operatorName)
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

        const data = await response.json()

        if (data && data.gameName && data.ticketPrice && data.rules) {
          setGameName(data.gameName)
          setTicketRate(data.ticketPrice)
          setRules(data.rules)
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

    if (!gameName) {
      setError('Game name is required')
      return
    }
    if (!totalTickets || totalTickets <= 0) {
      setError('Total tickets must be a positive number')
      return
    }
    if (!ticketRate || isNaN(ticketRate) || ticketRate <= 0) {
      setError('Ticket rate must be a positive number')
      return
    }
    if (isNaN(discount) || discount < 0) {
      setError('Discount must be a non-negative number')
      return
    }
    if (isNaN(digitalPayment) || digitalPayment < 0) {
      setError('Digital payment must be a non-negative number')
      return
    }

    setError('')

    try {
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
        operatorName,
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
        setOperator,
      )

      calculateTotalPayment()
      calculateNetPayment(total)
      setTotalTickets(totalTickets)

      setShowConfirmationPopup(true)

      handlePrintClick()
    } catch (error) {
      console.error('Error submitting game ticket:', error)
      setError('Failed to submit game ticket')
    }
  }

  const calculateTotalPayment = () => {
    const calculatedTotal = parseFloat(ticketRate) * parseInt(totalTickets)
    setTotal(calculatedTotal.toFixed(2))
  }

  const handleNavigate = () => {
    navigate(`/theme/viewticket`)
  }

  const calculateNetPayment = () => {
    if (!total || isNaN(total)) {
      return
    }

    // We check if discount is a valid number, allowing 0 as a valid discount value
    if (discount === null || discount === undefined || isNaN(discount)) {
      return
    }

    const totalPaymentFloat = parseFloat(total)
    const discountFloat = parseFloat(discount)

    let calculatedNetTotal = 0

    calculatedNetTotal = totalPaymentFloat - discountFloat

    setNetTotal(calculatedNetTotal.toFixed(2))
  }
  const calculateCashPayment = () => {
    const payment = netTotal - digitalPayment
    setCashPayment(payment.toFixed(2))
  }

  const handleDiscountSelection = (discount) => {
    setSelectedDiscounts(discount.discount_Type)
  }

  useEffect(() => {
    calculateTotalPayment()
  }, [ticketRate, totalTickets])

  useEffect(() => {
    calculateNetPayment(total)
  }, [total, discount])

  useEffect(() => {
    calculateCashPayment()
  }, [digitalPayment, netTotal])

  return (
    <div className="bg-body-tertiary d-flex align-items-center justify-content-center min-vh-85">
      {showConfirmationPopup && (
        <div className={styles.confirmation_popup}>
          <div className={styles.popup_content}>
            <div className={styles.tickets_containers}>
              <div className={styles.ticket_header}>
                <h1 className={styles.movie_name}>{gameName}</h1>
                <p className={styles.description}>third floor, City Center Mall, Untwadi, Nashik</p>
                <p className={styles.gst_no}>GST No: 27AADFI2209N1ZB</p>
                <div className={styles.row}>
                  <div className={styles.ticket_number}> Ticket Number: {ticketNumber}</div>
                </div>
              </div>
              <div className={styles.ticket_details}>
                <div className={styles.row}>
                  <div className={styles.key}>Date</div>
                  <div className={styles.value}>{ticketDate}</div>
                </div>
                <div className={styles.row}>
                  <div className={styles.key}>Ticket Count</div>
                  <div className={styles.value}>{totalTickets}</div>
                </div>
                <div className={styles.row}>
                  <div className={styles.key}>Ticket Price</div>
                  <div className={styles.value}>₹{ticketRate}</div>
                </div>
                <div className={styles.row}>
                  <div className={styles.key}>Total Amount</div>
                  <div className={styles.value}>₹{netTotal}</div>
                </div>
              </div>
              <div className={styles.ticket_rules}>
                <ul>
                  {rules.split(',').map((rule, idx) => (
                    <li key={idx} style={{ fontSize: '12px', fontWeight: 500 }}>
                      {rule.trim()}
                    </li>
                  ))}
                </ul>
              </div>
              <div className={styles['thank-you']}>Thanking You!</div>
            </div>
          </div>
        </div>
      )}

      <CContainer style={{ maxWidth: '700px' }} className="mt-4 mb-4">
        <FaTimes className={styles.close_icon} onClick={handleNavigate} />
        <CRow className="justify-content-center">
          <CCol md={12}>
            <CCardGroup>
              <CCard className="p-4">
                <FaTimes className={styles.close_icon} onClick={handleNavigate} />
                <CCardBody>
                  <h1 style={{ fontSize: '22px', fontWeight: 'bold' }}>GAME TICKET</h1>
                  <CForm onSubmit={handleSubmit}>
                    <CRow>
                      <CCol md={6}>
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
                      </CCol>
                      <CCol md={6}>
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
                      </CCol>
                    </CRow>

                    <CInputGroup className="mb-3">
                      <CInputGroupText>
                        <CIcon icon={cilGroup} />
                      </CInputGroupText>
                      <CFormInput
                        placeholder="Total Tickets"
                        type="number"
                        value={totalTickets || ''}
                        onChange={(e) => {
                          setTotalTickets(e.target.value)
                        }}
                      />
                    </CInputGroup>
                    <CRow>
                      <CCol md={6}>
                        <CInputGroup className="mb-3">
                          <CInputGroupText>
                            <CIcon icon={cilDollar} />
                          </CInputGroupText>
                          <CFormInput
                            placeholder="Total Payment"
                            type="number"
                            value={total || ''}
                            readOnly // Make the field uneditable
                          />
                        </CInputGroup>
                      </CCol>
                      <CCol md={6}>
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
                      </CCol>
                    </CRow>

                    <CRow>
                      <CCol md={6}>
                        <CInputGroup className="mb-3">
                          <CInputGroupText>
                            <CIcon icon={cilCash} />
                          </CInputGroupText>
                          <CFormInput
                            placeholder="Discount"
                            type="number"
                            value={discount || ''}
                            onChange={(e) => {
                              setDiscount(e.target.value)
                            }}
                          />
                        </CInputGroup>
                      </CCol>
                      <CCol md={6}>
                        <CInputGroup className="mb-3">
                          <CInputGroupText>
                            <CIcon icon={cilPlus} />
                          </CInputGroupText>
                          <CFormInput
                            placeholder="Net Total"
                            type="number"
                            value={netTotal || ''}
                            onClick={() => {
                              calculateNetPayment(total)
                            }}
                            readOnly // Make the field uneditable
                          />
                        </CInputGroup>
                      </CCol>
                    </CRow>

                    <CRow>
                      <CCol md={4}>
                        <CInputGroup className="mb-3">
                          <CInputGroupText>
                            <CIcon icon={cilCash} />
                          </CInputGroupText>
                          <CFormInput
                            placeholder="Cash"
                            type="number"
                            value={cashPayment || ''}
                            readOnly
                          />
                        </CInputGroup>
                      </CCol>

                      <CCol md={4}>
                        <CInputGroup className="mb-3">
                          <CInputGroupText>
                            <CIcon icon={cilQrCode} />
                          </CInputGroupText>
                          <CFormInput
                            placeholder="Digital"
                            type="number"
                            value={digitalPayment || ''}
                            onChange={(e) => setDigitalPayment(e.target.value)}
                          />
                        </CInputGroup>
                      </CCol>
                    </CRow>

                    <div className="mb-4">
                      <CButton color="primary" type="submit">
                        print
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
