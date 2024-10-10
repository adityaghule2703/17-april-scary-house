import React, { useState, useEffect, useRef } from 'react'
import axios from 'axios'
import styles from '../../../scss/Movie.module.scss'
import { FaTimes } from 'react-icons/fa'
import { fetchMainData } from '../typography/ApiView'
import { useNavigate } from 'react-router-dom'
import {
  CContainer,
  CRow,
  CCol,
  CCard,
  CCardBody,
  CCardTitle,
  CCardImage,
  CCardText,
} from '@coreui/react'

const MovieTicketBooking = () => {
  const [movies, setMovies] = useState([])
  const [discounts, setDiscounts] = useState([])
  const [selectedMovie, setSelectedMovie] = useState('')
  const [error, setError] = useState('')
  const [selectedSeats, setSelectedSeats] = useState([])
  const [formData, setFormData] = useState({
    movie_name: '',
    ticket_date: '',
    no_seats: 0,
    discount_amount: 0,
    payment_method: '',
    amount: 0,
    seat_no: [],
    totalTickets: 0,
    totalAmount: 0,
    selectedDiscount: null,
  })
  const [allocatedSeats, setAllocatedSeats] = useState([])
  const [showConfirmationPopup, setShowConfirmationPopup] = useState(false)
  const [loading, setLoading] = useState(true)
  const [initiallySelectedSeats, setInitiallySelectedSeats] = useState([])
  const navigate = useNavigate()
  const [movieSeats, setMovieSeats] = useState([])
  const [totalSeats, setTotalSeats] = useState(0)

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        const response = await axios.get(
          'https://futuresind.com/scary-house-ticket-management/public/api/movies',
        )
        setMovies(response.data)
      } catch (error) {
        console.error('Error fetching movies:', error)
      }
    }

    fetchMovies()
  }, [])

  fetchMainData(
    'https://futuresind.com/scary-house-ticket-management/public/api/discounts',
    setDiscounts,
    setLoading,
    setError,
  )

  const openPopup = async (movie) => {
    setSelectedMovie(movie)
    // Save initially selected seats when popup is opened
    setInitiallySelectedSeats([...formData.seat_no])
    const movieSeatsGetter = await fetchMovieSeats()
    const length = movieSeatsGetter.getSeatsForMovie(movie.name)

    if (length >= 12) {
      deleteDataForMovie(movie.name)
    }
    fetchData()
  }

  const handleSelect = (e) => {
    const { name, value } = e.target
    setFormData({
      ...formData,
      [name]: value,
    })
  }

  const closePopup = () => {
    setSelectedMovie(null)
    setFormData({
      ticket_date: '',
      no_seats: 0,
      discount_amount: 0,
      payment_method: '',
      seat_no: [],
      totalTickets: 0,
      totalAmount: 0,
      selectedDiscount: null,
    })
    setInitiallySelectedSeats([])
  }

  const closePrintPopup = () => {
    setSelectedMovie(null)
    setFormData({
      ticket_date: '',
      no_seats: 0,
      discount_amount: 0,
      payment_method: '',
      seat_no: [],
      totalTickets: 0,
      totalAmount: 0,
      selectedDiscount: null,
    })
    setShowConfirmationPopup(false)
  }

  const calculateNetAmount = () => {
    const discountAmount = formData.discount_amount || 0
    const totalAmount = formData.seat_no.length * selectedMovie.ticket_price
    const netAmount = totalAmount - discountAmount
    return netAmount
  }

  const handleInputChange = (e) => {
    const { name, checked } = e.target

    if (checked) {
      // Add the selected seat to formData and mark it as unavailable
      setFormData((prevState) => ({
        ...prevState,
        seat_no: [...prevState.seat_no, name],
      }))
    } else {
      // Remove the deselected seat from formData and mark it as available
      setFormData((prevState) => ({
        ...prevState,
        seat_no: prevState.seat_no.filter((seat) => seat !== name),
      }))
    }
  }

  const handleDiscountChange = (e) => {
    const selectedDiscountType = e.target.value // Get the selected discount type value
    let discountAmount = parseFloat(e.target.value)

    // Check if the selected discount type is not a number
    if (isNaN(discountAmount)) {
      // If not a number, set it to zero
      discountAmount = 0
    }

    setFormData((prevState) => ({
      ...prevState,
      selectedDiscount: selectedDiscountType, // Update selectedDiscount in formData state
      discount_amount: discountAmount, // Update discount_amount in formData state
    }))
  }

  const getTodaysDate = () => {
    const today = new Date()
    const year = today.getFullYear()
    const month = String(today.getMonth() + 1).padStart(2, '0') // Adding 1 because months are zero-based
    const day = String(today.getDate()).padStart(2, '0')
    const todaysDate = `${year}-${month}-${day}`
    return todaysDate
  }

  const today = getTodaysDate()
  const handleBookClick = async () => {
    const total_price = formData.seat_no.length * selectedMovie.ticket_price
    const net_amount = calculateNetAmount()

    const data = {
      movie_name: selectedMovie.name,
      ticket_date: today,
      no_seats: formData.seat_no.length,
      ticket_price: selectedMovie.ticket_price,
      total_price: total_price,
      discount_amount: formData.discount_amount,
      discount_type: formData.selectedDiscount || '',
      net_amount: net_amount,
      payment_method: formData.payment_method,
      seat_no: formData.seat_no.join(', '),
    }

    try {
      const response = await fetch(
        'https://futuresind.com/scary-house-ticket-management/public/api/tickets/store',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(data),
        },
      )

      const responseData = await response.text()

      const jsonData = JSON.parse(responseData)

      fetchData()
      setShowConfirmationPopup(true)
    } catch (error) {
      console.error('Error booking tickets:', error)
    }
  }

  const handleNav = () => {
    navigate('/theme/gameviewticket')
  }

  const handlePrintClick = () => {
    window.print()
    setShowConfirmationPopup(false) // Close the confirmation popup
    closePopup() // Close the movie selection popup
    navigate('/theme/movieticket') // Navigate back to the movie ticket booking page
  }

  if (loading) {
    return <div className="d-flex align-items-center justify-content-center">Loading...</div>
  }

  const fetchData = async () => {
    try {
      const response = await axios.get(
        'https://futuresind.com/scary-house-ticket-management/public/api/temporary',
      )

      const allocatedSeatsByMovie = {}

      // Group allocated seats by movie
      response.data.forEach((item) => {
        if (item.seat_no && item.movie_name) {
          if (!allocatedSeatsByMovie[item.movie_name]) {
            allocatedSeatsByMovie[item.movie_name] = []
          }
          allocatedSeatsByMovie[item.movie_name].push(...item.seat_no.split(', '))
        }
      })

      // Update the component state to maintain seat selection status for each movie
      setAllocatedSeats(allocatedSeatsByMovie)

      // Check the checkboxes for seats stored in the database
      const allocatedSeatsForSelectedMovie = allocatedSeatsByMovie[selectedMovie.name] || []
      const initiallySelectedSeats = formData.seat_no.slice() // Copy initially selected seats

      // Update the formData to mark seats stored in the database as checked
      const updatedFormData = {
        ...formData,
        seat_no: initiallySelectedSeats.map((seat) => {
          if (allocatedSeatsForSelectedMovie.includes(seat)) {
            return seat // Seat stored in the database, keep it checked
          }
          return ''
        }),
      }

      setFormData(updatedFormData)
      setLoading(false)
      return allocatedSeatsForSelectedMovie
    } catch (error) {
      console.error('Error fetching data:', error)
      setLoading(false)
      return []
    }
  }

  const fetchMovieSeats = async () => {
    try {
      const response = await fetch(
        'https://futuresind.com/scary-house-ticket-management/public/api/temporary',
      )
      const data = await response.json()

      const movieSeatsMap = data.reduce((acc, ticket) => {
        const { movie_name, no_seats } = ticket
        if (!acc[movie_name]) {
          acc[movie_name] = 0
        }
        acc[movie_name] += no_seats
        return acc
      }, {})

      // Function to get the number of seats for a specific movie
      const getSeatsForMovie = (movieName) => {
        return movieSeatsMap[movieName] || 0 // Return 0 if movie is not found
      }

      // Return object containing getSeatsForMovie function
      return { getSeatsForMovie }
    } catch (error) {
      console.error('Error fetching movie seats:', error)
    }
  }

  const deleteDataForMovie = async (movieName) => {
    try {
      const response = await fetch(
        'https://futuresind.com/scary-house-ticket-management/public/api/temporary?movie_name=' +
          encodeURIComponent(movieName),
      )
      const movieData = await response.json()

      for (const movie of movieData) {
        if (movie.movie_name === movieName) {
          await fetch(
            'https://futuresind.com/scary-house-ticket-management/public/api/temporary', // Assuming there's an ID property in the movie data
            {
              method: 'DELETE',
            },
          )
        }
      }
    } catch (error) {
      console.error('Error deleting data:', error)
    }
  }

  return (
    <div className={styles.admin_container}>
      {movies.length === 0 ? (
        <CContainer style={{ width: '800px' }}>
          <CCard>
            <CCardBody style={{ textAlign: 'center' }}>
              <CCardTitle>No Movie is available</CCardTitle>
            </CCardBody>
          </CCard>
        </CContainer>
      ) : (
        <div className={styles.container}>
          {movies.map((movie) => (
            <div key={movie.id} className={styles.card} onClick={() => openPopup(movie)}>
              <div className={styles.img}>
                <img src={movie.image_url} alt={movie.name} />
              </div>
              <h3 style={{ fontSize: '1.45rem', fontWeight: 'bold' }}>{movie.name}</h3>
            </div>
          ))}
        </div>
      )}
      {selectedMovie && (
        <div className={styles.popup}>
          <div className={styles.popup_content}>
            <h2 style={{ color: 'black', fontWeight: 'bold', fontSize: '22px' }}>
              {selectedMovie.name}
            </h2>
            <div className={styles.center}>
              <div className={styles.tickets}>
                <div className={styles.ticket_selector}>
                  <div className={styles.seats}>
                    <div className={styles.all_seats}>
                      {[...Array(3)].map((_, rowIndex) => (
                        <div key={rowIndex} className={styles.seat_row}>
                          {[...Array(4)].map((_, colIndex) => {
                            const seatNumber = rowIndex * 4 + colIndex + 1
                            const seatId = `seat_${seatNumber}`
                            const isSeatAllocated =
                              allocatedSeats[selectedMovie.name]?.includes(seatId)
                            const isChecked = formData.seat_no.includes(seatId)
                            const isInitiallySelected = initiallySelectedSeats.includes(seatId)
                            const isSeatBooked = isSeatAllocated || selectedSeats.includes(seatId)
                            const isDisabled =
                              isSeatBooked ||
                              (isInitiallySelected && formData.seat_no.length !== 12)

                            return (
                              <React.Fragment key={colIndex}>
                                <input
                                  type="checkbox"
                                  name={seatId}
                                  id={seatId}
                                  onChange={handleInputChange}
                                  checked={isChecked}
                                  disabled={isDisabled}
                                  style={{
                                    width: '30px',
                                    height: '30px',
                                    backgroundColor: 'green',
                                  }}
                                />
                                <label
                                  htmlFor={seatId}
                                  className={`seat ${isInitiallySelected ? 'initially-selected' : ''} ${isSeatAllocated ? 'booked' : ''}`}
                                ></label>
                              </React.Fragment>
                            )
                          })}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
                <div className={styles.price}>
                  <div className={styles.total}>
                    <span style={{ color: 'black' }}>
                      <span className={styles.count} style={{ color: 'black' }}>
                        {formData.seat_no.length}
                      </span>{' '}
                      Tickets
                    </span>
                    <div className={styles.amount} style={{ color: 'black' }}>
                      ₹{formData.seat_no.length * selectedMovie.ticket_price}
                    </div>
                  </div>
                  <button type="button" onClick={handleBookClick} style={{ width: '150px' }}>
                    Book
                  </button>
                  <div className={styles.discount_options}>
                    <select onChange={handleDiscountChange}>
                      <option value="">Select Discount</option>
                      {discounts &&
                        Array.isArray(discounts) &&
                        discounts.length > 0 &&
                        discounts.map((discount) => (
                          <option key={discount.id} value={discount.discount_type}>
                            {discount.discount_type}
                          </option>
                        ))}
                    </select>
                    <input
                      className={styles.discount}
                      placeholder="Discount"
                      name="discount_amount"
                      value={formData.discount_amount}
                      onChange={handleDiscountChange}
                    />
                    <div>
                      <select
                        name="payment_method"
                        id={styles.payment_method}
                        value={formData.payment_method}
                        onChange={handleSelect}
                      >
                        <option value="">Select Payment Method</option>
                        <option value="cash">Cash</option>
                        <option value="online">Online</option>
                        <option value="card">Card</option>
                      </select>
                      {(formData.payment_method === 'cash' ||
                        formData.payment_method === 'card' ||
                        formData.payment_method === 'online') && (
                        <input
                          type="number"
                          name="amount"
                          placeholder="Enter Amount"
                          value={calculateNetAmount()}
                          onChange={handleSelect}
                        />
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <button className={styles.close_btn} onClick={closePopup}>
              Close
            </button>
          </div>
        </div>
      )}

      {showConfirmationPopup && (
        <div className={styles.confirmation_popup}>
          <FaTimes className={styles.close_icon} onClick={closePrintPopup} />
          <div className={styles.popup_content}>
            <div className={styles.ticket_container}>
              <div className={styles.ticket_header}>
                <h1 className="styles.movie-name">{selectedMovie?.name}</h1>
                <p className={styles.description}>third floor, City Center Mall, Untwadi, Nashik</p>
                <p className={styles.gst_no}>GST No: 27AADFI2209N1ZB</p>
                <div className={styles.row}>
                  <div className={styles.ticket_number}>{formData.payment_method}</div>
                  <div className={styles.ticket_number}>Ticket Number: 73</div>
                </div>
              </div>
              <div className={styles.ticket_details}>
                <div className={styles.row}>
                  <div className={styles.key}>Date</div>
                  <div className={styles.value}>{today}</div>
                </div>
                <div className={styles.row}>
                  <div className={styles.key}>Ticket Count</div>
                  <div className={styles.value}>{formData.seat_no.length}</div>
                </div>
                <div className={styles.row}>
                  <div className={styles.key}>Ticket Price</div>
                  <div className={styles.value}>₹{selectedMovie.ticket_price}</div>
                </div>
                <div className={styles.row}>
                  <div className={styles.key}>Discount</div>
                  <div className={styles.value}>₹{formData.discount_amount} </div>
                </div>
                <div className={styles.row}>
                  <div className={styles.key}>Total Amount</div>
                  <div className={styles.value}>₹{calculateNetAmount()}</div>
                </div>
              </div>
              <div className="styles.ticket-rules">
                <ul>
                  <li>Entry age 4 years and above</li>
                  <li>Child below 8 years should be accompanied</li>
                  <li>Rate Inclusive of all Taxes</li>
                  <li>Ticket Once Sold can Not get cancelled</li>
                  <li>rule1</li>
                </ul>
              </div>
              <div className="styles.thank-you">Thanking You!</div>
            </div>
            <button onClick={handlePrintClick}>Print</button>
          </div>
        </div>
      )}
    </div>
  )
}

export default MovieTicketBooking
