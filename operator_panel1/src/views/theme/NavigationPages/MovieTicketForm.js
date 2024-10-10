import React, { useState, useEffect } from 'react'
import axios from 'axios'
import styles from '../../../scss/Movie.module.scss'
import { FaTimes } from 'react-icons/fa'
import { fetchMainData } from '../typography/ApiView'
import { useNavigate, useParams } from 'react-router-dom'
import { fetchMovieData } from '../typography/fetchCustomers'

const MovieTicketForm = () => {
  const [movies, setMovies] = useState([])
  const [discounts, setDiscounts] = useState([])
  const [selectedMovie, setSelectedMovie] = useState('')
  const [error, setError] = useState('')
  const [selectedSeats, setSelectedSeats] = useState([])
  const { id } = useParams()
  const [formData, setFormData] = useState({
    movie_name: '',
    ticket_date: '',
    no_seats: 0,
    discount_amount: 0,
    cash: '',
    digital: '',
    amount: '',
    seat_no: [],
    totalTickets: 0,
    totalAmount: 0,
    selectedDiscount: 'none',
    start_time: '',
    end_time: '',
  })

  const [allocatedSeats, setAllocatedSeats] = useState([])
  const [showConfirmationPopup, setShowConfirmationPopup] = useState(false)
  const [loading, setLoading] = useState(true)
  const [initiallySelectedSeats, setInitiallySelectedSeats] = useState([])
  const navigate = useNavigate()
  const [operator, setOperator] = useState('')
  const operatorName = localStorage.getItem('operatorName')
  const [movieDuration, setMovieDuration] = useState('')
  const [movie, setMovie] = useState([])
  const [starttime, setStartTime] = useState([])
  const [endtime, setEndTime] = useState([])
  const [ticketNumber, setTicketNumber] = useState(0)
  const [movieType, setMovieType] = useState('')

  const fetchTotalTicketsForToday = async () => {
    try {
      const response = await fetch(
        'https://futuresind.com/scary-house-ticket-management/public/api/tickets/daywisess',
      )
      const data = await response.json()

      const movieData = data.movie_data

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
    const fetchMovies = async () => {
      try {
        const response = await fetch(
          'https://futuresind.com/scary-house-ticket-management/public/api/movies',
        )
        const moviesData = await response.json()

        const moviesDataWithDuration = moviesData.map((movie) => ({
          ...movie,
          movie_duration: movie.movie_duration,
        }))

        setMovies(moviesDataWithDuration)
      } catch (error) {
        console.error('Error fetching movies:', error)
      }
    }

    fetchMovies()
  }, [])

  useEffect(() => {
    const fetchMovieType = async (movieName) => {
      try {
        const response = await fetch(
          'https://futuresind.com/scary-house-ticket-management/public/api/movies',
        )
        const moviesData = await response.json()

        // Find the movie object with the provided name
        const movie = moviesData.find((movie) => movie.name === movieName)

        if (movie) {
          // Extract and set the movie type
          setMovieType(movie.type)
        } else {
          console.error('Movie not found')
        }
      } catch (error) {
        console.error('Error fetching movie type:', error)
      }
    }

    if (selectedMovie) {
      fetchMovieType(selectedMovie.name)
    }
  }, [selectedMovie])

  useEffect(() => {
    fetchMoviesData()
  }, [])

  const fetchMoviesData = async () => {
    await fetchMovieData(
      `https://futuresind.com/scary-house-ticket-management/public/api/movies/${id}`,
      setSelectedMovie,
      setLoading,
      setError,
    )

  }

  useEffect(() => {
    const fetchMovieDuration = async (selectedMovie) => {
      try {
        const response = await fetch(
          'https://futuresind.com/scary-house-ticket-management/public/api/movies',
        )
        const moviesData = await response.json()

        const movie = moviesData.find((movie) => movie.name === selectedMovie.name)
        if (movie) {
          setMovieDuration(movie.movie_duration)
        } else {
          console.log(`Movie with name "${selectedMovie.name}" not found.`)
        }
      } catch (error) {
        console.error('Error fetching movies:', error)
      }
    }

    if (selectedMovie) {
      fetchMovieDuration(selectedMovie.name)
      const { startTimes, endTimes } = fetchMainMovieData(selectedMovie.name)
    }
  }, [selectedMovie])

  const fetchMainMovieData = async (movieName) => {
    try {
      const response = await fetch(
        'https://futuresind.com/scary-house-ticket-management/public/api/temporary',
      )
      const data = await response.json()
      const currentTime = new Date().toLocaleTimeString('en-US', {
        hour12: false,
        hour: '2-digit',
        minute: '2-digit',
      })
      const currentDate = new Date().toLocaleDateString('en-US', {
        timeZone: 'UTC',
      })

      const filteredData = data.filter((item) => item.movie_name === movieName)

      const movies = []
      const startTimes = []
      const endTimes = []
      const dates = []

      let selectedStartTime = null
      let selectedEndTime = null

      await Promise.all(
        filteredData.map(async (item) => {
          const { movie_name, starttime, endtime, ticket_date } = item

          // Push data into arrays
          movies.push(movie_name)
          startTimes.push(starttime)
          endTimes.push(endtime)
          dates.push(ticket_date)

          const ticketDateTime = new Date(`${ticket_date} ${endtime}`)
          const currentDateTime = new Date()

          if (ticketDateTime < currentDateTime) {
            await deleteDataForMovie(movie_name, endtime)
          }

          if (currentTime < endtime && (!selectedEndTime || endtime < selectedEndTime)) {
            selectedStartTime = starttime
            selectedEndTime = endtime
          }
        }),
      )

      setStartTime(selectedStartTime ? [selectedStartTime] : [])
      setEndTime(selectedEndTime ? [selectedEndTime] : [])
      setMovie(movies)

      return { startTime: selectedStartTime, endTime: selectedEndTime }
    } catch (error) {
      console.error('Error fetching data:', error)
    }
  }

  const handleCompleteSubmit = () => {
    if (!window.confirm('Are you sure you want to book these tickets?')) {
      return
    } else {
      deleteDataForMovie(selectedMovie.name, formData.end_time)
      navigate(`/theme/runningshow`)
      console.log('data deleted successfully')
    }
  }

  const deleteDataForMovie = async (movie, endTime) => {
    try {
      const deleteUrl = `https://futuresind.com/scary-house-ticket-management/public/api/delete-temporary/${movie}/${endTime}`

      const response = await fetch(deleteUrl, {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
        },
      })

      if (response.ok) {
        setFormData({
          movie_name: '',
          ticket_date: '',
          no_seats: 0,
          discount_amount: 0,
          cash: '',
          digital: '',
          amount: '',
          seat_no: [],
          totalTickets: 0,
          totalAmount: 0,
          selectedDiscount: 'none',
          start_time: '',
          end_time: '',
        })

        console.log(`Successfully deleted data for movie ${movie} at end time ${endTime}`)
      } else {
        const errorMessage = await response.text()
        console.error(
          `Failed to delete data for movie ${movie} at end time ${endTime}. Status: ${response.status}, Message: ${errorMessage}`,
        )
      }
    } catch (error) {
      console.error('Error deleting data:', error)
    }
  }

  const fetchData = async (movieName) => {
    try {
      const response = await axios.get(
        'https://futuresind.com/scary-house-ticket-management/public/api/temporary',
      )

      const allocatedSeatsByMovie = {}

      response.data.forEach((item) => {
        if (item.seat_no && item.movie_name) {
          if (!allocatedSeatsByMovie[item.movie_name]) {
            allocatedSeatsByMovie[item.movie_name] = []
          }
          allocatedSeatsByMovie[item.movie_name].push(...item.seat_no.split(', '))
        }
      })

      setAllocatedSeats(allocatedSeatsByMovie)

      const allocatedSeatsForSelectedMovie = allocatedSeatsByMovie[movieName] || []
      const initiallySelectedSeats = formData.seat_no.slice()
      const updatedFormData = {
        ...formData,
        seat_no: initiallySelectedSeats.map((seat) => {
          if (allocatedSeatsForSelectedMovie.includes(seat)) {
            return seat
          }
          return ''
        }),
      }
      fetchMainMovieData()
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

      const getSeatsForMovie = (movieName) => {
        return movieSeatsMap[movieName] || 0
      }

      return { getSeatsForMovie }
    } catch (error) {
      console.error('Error fetching movie seats:', error)
    }
  }
  useEffect(() => {
    if (movies.length > 0) {
      const movie = movies.find((m) => m.id === parseInt(id))
      if (movie) {
        openPopup(movie)
      }
    }
  }, [movies])

  const openPopup = async (movie) => {
    setOperator(operatorName)
    setInitiallySelectedSeats([...formData.seat_no])

    try {
      const [movieSeatsGetter, startTimeForToday] = await Promise.all([
        fetchMovieSeats(),
        fetchTodayMovies(),
      ])

      const currentTime = new Date().toLocaleTimeString('en-US', {
        hour12: false,
        hour: '2-digit',
        minute: '2-digit',
      })

      if (!movieSeatsGetter) {
        throw new Error('Error: movieSeatsGetter is undefined')
      }

      const movieData = await fetchData(movie.name)

      const { startTime, endTime } = await fetchMainMovieData(movie.name)

      const endTiime = calculateEndTime(startTimeForToday, movie.movie_duration)
      if (currentTime < endTime) {
        setFormData((prevState) => ({
          ...prevState,
          start_time: startTime,
          end_time: endTime,
        }))
      } else if (currentTime == endtime) {
        const endTime = calculateEndTime(currentTime, movie.movie_duration)
        setFormData((prevState) => ({
          ...prevState,
          start_time: currentTime,
          end_time: endTime,
        }))
      } else {
        setFormData((prevState) => ({
          ...prevState,
          start_time: startTimeForToday,
          end_time: endTiime,
        }))
      }
    } catch (error) {
      console.error('Error fetching data:', error)
    }
  }

  const calculateNetAmount = () => {
    if (!selectedMovie) return 0
    const discountAmount = formData.discount_amount || 0
    const totalAmount = formData.seat_no.length * selectedMovie.ticket_price
    const netAmount = totalAmount - discountAmount
    return netAmount
  }

  const calculateCashAmount = () => {
    if (!selectedMovie) return 0
    const discountAmount = formData.discount_amount || 0
    const totalAmount = formData.seat_no.length * selectedMovie.ticket_price
    const netAmount = totalAmount - discountAmount
    const cashPayment = netAmount - parseFloat(formData.digital || 0)
    return cashPayment >= 0 ? cashPayment : 0
  }

  const calculateEndTime = (startTime, duration) => {
    const [startHour, startMinute] = startTime.split(':').map(Number)
    const totalStartMinutes = startHour * 60 + startMinute
    const totalDurationMinutes = parseInt(duration)
    const totalEndMinutes = totalStartMinutes + totalDurationMinutes

    let endHour = Math.floor(totalEndMinutes / 60)
    let endMinute = totalEndMinutes % 60

    endHour %= 24

    const formattedEndHour = String(endHour).padStart(2, '0')
    const formattedEndMinute = String(endMinute).padStart(2, '0')

    return `${formattedEndHour}:${formattedEndMinute}`
  }

  fetchMainData(
    'https://futuresind.com/scary-house-ticket-management/public/api/discounts',
    setDiscounts,
    setLoading,
    setError,
  )

  const fetchLatestEndTime = async () => {
    try {
      const response = await axios.get(
        'https://futuresind.com/scary-house-ticket-management/public/api/temporary',
      )
      const data = response.data

      const moviesWithDuration = data.filter(
        (movie) => movie.starttime !== '00:00:00' && movie.endtime !== '00:00:00',
      )

      moviesWithDuration.sort((a, b) => {
        const dateComparison = new Date(b.ticket_date) - new Date(a.ticket_date)
        if (dateComparison !== 0) {
          return dateComparison
        }
        return new Date(`1970-01-01T${b.endtime}`) - new Date(`1970-01-01T${a.endtime}`)
      })

      const latestMovie = moviesWithDuration[0]
      const latestEndTime = latestMovie ? latestMovie.endtime : null

      if (latestEndTime) {
        const now = new Date()
        const latestEndDateTime = new Date(`${latestMovie.ticket_date}T${latestEndTime}`)

        if (latestEndDateTime < now) {
          return now.toLocaleTimeString([], {
            hour: '2-digit',
            minute: '2-digit',
            hour12: false,
          })
        } else {
          return latestEndTime
        }
      } else {
        return new Date().toLocaleTimeString([], {
          hour: '2-digit',
          minute: '2-digit',
          hour12: false,
        })
      }
    } catch (error) {
      console.error('Error fetching latest end time:', error)
      return null
    }
  }

  const fetchTodayMovies = async () => {
    try {
      const response = await axios.get(
        'https://futuresind.com/scary-house-ticket-management/public/api/temporary',
      )
      const data = response.data

      const today = new Date().toISOString().split('T')[0]

      const todayMovies = data.filter((movie) => movie.ticket_date === today)

      const hasStarted = todayMovies.some((movie) => movie.starttime !== '00:00:00')

      if (!hasStarted) {
        const currentTime = new Date().toLocaleTimeString([], {
          hour: '2-digit',
          minute: '2-digit',
          hour12: false,
        })
        return currentTime
      }

      const latestEndTime = await fetchLatestEndTime()

      return latestEndTime
    } catch (error) {
      console.error("Error fetching today's movies:", error)
      return null
    }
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
      selectedDiscount: 'none',
      start_time: '',
      end_time: '',
      cash: '',
      digital: '',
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
      selectedDiscount: 'none',
      start_time: '',
      end_time: '',
      cash: '',
      digital: '',
    })
    setShowConfirmationPopup(false)
  }

  useEffect(() => {
    setFormData((prevState) => ({
      ...prevState,
      cash: calculateCashAmount().toString(),
    }))
  }, [formData.seat_no, formData.discount_amount, formData.digital, selectedMovie])

  const handleInputChange = (e) => {
    const { name, value, type } = e.target

    if (type === 'checkbox') {
      if (e.target.checked) {
        setFormData((prevState) => ({
          ...prevState,
          seat_no: [...prevState.seat_no, name],
        }))
      } else {
        setFormData((prevState) => ({
          ...prevState,
          seat_no: prevState.seat_no.filter((seat) => seat !== name),
        }))
      }
    } else {
      setFormData({
        ...formData,
        [name]: value,
      })
    }
  }

  const handleDiscountChange = (e) => {
    const selectedDiscountType = e.target.value // Get the selected discount type value
    let discountAmount = parseFloat(e.target.value)

    if (isNaN(discountAmount)) {
      discountAmount = 0
    }

    setFormData((prevState) => ({
      ...prevState,
      selectedDiscount: selectedDiscountType,
      discount_amount: discountAmount,
    }))
  }

  const getTodaysDate = () => {
    const today = new Date()
    const year = today.getFullYear()
    const month = String(today.getMonth() + 1).padStart(2, '0')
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
      type: selectedMovie.type,
      ticket_date: today,
      no_seats: formData.seat_no.length,
      ticket_price: selectedMovie.ticket_price,
      total_price: total_price,
      discount_amount: formData.discount_amount,
      discount_type: formData.selectedDiscount || '',
      net_amount: net_amount,
      operator: operator,
      cash: formData.cash || '0',
      digital: formData.digital || '0',
      seat_no: formData.seat_no.join(', '),
      starttime: formData.start_time || '00:00:00',
      endtime: formData.end_time || '00:00:00',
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

      if (!response.ok) {
        const errorText = await response.text()
        throw new Error(errorText)
      }

      const responseData = await response.json()

      handlePrintClick()

      fetchData()
    } catch (error) {
      console.error('Error booking tickets:', error)
      alert('An error occurred while booking the tickets. Please try again.')
    }
  }

  const handlePrintClick = () => {
    setShowConfirmationPopup(true)

    window.print()

    closePopup()
    setShowConfirmationPopup(false)

    navigate('/theme/runningshow')
  }

  if (loading) {
    return <div className="d-flex align-items-center justify-content-center">Loading...</div>
  }

  const handleNavigate = () => {
    navigate(`/theme/runningshow`)
  }

  return (
    <>
      {showConfirmationPopup && (
        <div className={styles.confirmation_popup}>
          <div className={styles.popup_content}>
            <div className={styles.tickets_containers}>
              <div className={styles.ticket_header}>
                <h1 className={styles.movie_name}>{movieType}</h1>
                <p className={styles.description}>third floor, City Center Mall, Untwadi, Nashik</p>
                <p className={styles.gst_no}>GST No: 27AADFI2209N1ZB</p>
                <div className={styles.row}>
                  <div className={styles.ticket_number}>{formData.payment_method}</div>
                  <div className={styles.ticket_number}>Ticket Number: {ticketNumber}</div>
                </div>
              </div>
              <div className={styles.ticket_details}>
                <div className={styles.row}>
                  <div className={styles.key}>Movie</div>
                  <div className={styles.value}>{selectedMovie?.name}</div>
                </div>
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
                  <div className={styles.value}>₹{formData.discount_amount}</div>
                </div>
                <div className={styles.row}>
                  <div className={styles.key}>Total Amount</div>
                  <div className={styles.value}>₹{calculateNetAmount()}</div>
                </div>
              </div>
              <div className={styles.ticket_rules}>
                <ul>
                  {selectedMovie.rules.split(',').map((rule, idx) => (
                    <li key={idx}>{rule.trim()}</li>
                  ))}
                </ul>
              </div>
              <div className={styles['thank-you']}>Thanking You!</div>
            </div>
          </div>
        </div>
      )}
      <div className={styles.popup}>
        <FaTimes className={styles.close_icon} onClick={handleNavigate} />
        <div className={styles.popup_content}>
          <h2 style={{ color: 'black', fontWeight: 'bold', fontSize: '22px' }}>
            {selectedMovie.name}
          </h2>
          <div className={styles.total}>
            <span style={{ color: 'black', fontWeight: 'bold' }}>
              Tickets:{' '}
              <span className={styles.count} style={{ color: 'black' }}>
                {formData.seat_no.length}
              </span>
            </span>
            <div className={styles.amount} style={{ color: 'black', fontWeight: 'bold' }}>
              Amount: ₹{formData.seat_no.length * selectedMovie.ticket_price}
            </div>
          </div>
          <div className={styles.tickets}>
            <div className={styles.ticket_container}>
              <div className={styles.ticket_selector}>
                <div className={styles.all_seats}>
                  {[...Array(4)].map((_, rowIndex) => (
                    <div key={rowIndex} className={styles.seat_row}>
                      {[...Array(3)].map((_, colIndex) => {
                        const seatNumber = rowIndex * 4 + colIndex + 1
                        const seatId = `seat_${seatNumber}`
                        const isSeatAllocated = allocatedSeats[selectedMovie.name]?.includes(seatId)
                        const isChecked = formData.seat_no.includes(seatId)
                        const isInitiallySelected = initiallySelectedSeats.includes(seatId)
                        const isSeatBooked = isSeatAllocated || selectedSeats.includes(seatId)
                        const isDisabled =
                          isSeatBooked || (isInitiallySelected && formData.seat_no.length !== 12)

                        return (
                          <React.Fragment key={colIndex}>
                            <input
                              type="checkbox"
                              name={seatId}
                              id={seatId}
                              onChange={handleInputChange}
                              checked={isChecked}
                              disabled={isDisabled}
                            />
                            <label
                              htmlFor={seatId}
                              className={`seat ${isInitiallySelected ? 'initially-selected' : ''} ${
                                isSeatAllocated ? 'booked' : ''
                              }`}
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
              <div className={styles.time_Row}>
                <div className={styles.time_slots}>
                  <label>
                    Start:
                    <input
                      type="time"
                      name="start_time"
                      value={formData.start_time}
                      onChange={handleInputChange}
                    />
                  </label>
                  <label>
                    End:
                    <input
                      type="time"
                      name="end_time"
                      value={formData.end_time}
                      onChange={handleInputChange}
                      disabled
                    />
                  </label>
                </div>
              </div>
              <div className={styles.discount_options} style={{ marginLeft: '5px' }}>
                <select
                  onChange={handleDiscountChange}
                  className={styles.fields}
                  style={{ marginTop: '5px', marginBottom: '5px' }}
                >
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
                  placeholder={formData.discount_amount === '' ? 'Discount' : 0}
                  name="discount_amount"
                  value={formData.discount_amount}
                  onChange={handleDiscountChange}
                  style={{ marginTop: '5px', marginBottom: '5px' }}
                />
                <input
                  name="amount"
                  placeholder="Enter Amount"
                  value={calculateNetAmount() === 0 ? '' : calculateNetAmount()}
                  onChange={handleSelect}
                />
                <input
                  type="number"
                  name="digital"
                  placeholder="Digital"
                  value={formData.digital}
                  onChange={handleInputChange}
                />
                <input
                  type="number"
                  name="cash"
                  placeholder="cash"
                  value={calculateCashAmount() === 0 ? '' : calculateCashAmount()}
                  onChange={handleSelect}
                />
              </div>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'space-between' }}>
            <div>
              <button
                type="button"
                onClick={() => handleCompleteSubmit()}
                style={{
                  width: '150px',
                  marginBottom: '20px',
                  marginRight: '10px',
                  background: 'green',
                }}
              >
                Complete
              </button>
            </div>
            <div>
              <button
                type="button"
                onClick={handleBookClick}
                style={{ width: '150px', marginBottom: '20px', marginRight: '10px' }}
              >
                Book
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default MovieTicketForm
