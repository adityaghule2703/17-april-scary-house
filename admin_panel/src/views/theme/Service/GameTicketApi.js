export const handleGameTicketSubmit = async (
  endpoint,
  method,
  game_name,
  ticket_date,
  ticket_time,
  ticket_rate,
  discount_type,
  discount,
  net_total,
  total_tickets,
  card_payment,
  cash_payment,
  digital_payment,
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
) => {
  try {
    // Check if any required fields are empty
    if (
      !game_name ||
      !ticket_date ||
      !ticket_time ||
      !ticket_rate ||
      !discount_type ||
      !discount ||
      !total_tickets ||
      !total ||
      !cash_payment ||
      !card_payment ||
      !digital_payment
    ) {
      throw new Error('Please fill in all required fields')
    }

    const formData = new FormData()
    formData.append('game_name', game_name)
    formData.append('ticket_date', ticket_date)
    formData.append('ticket_time', ticket_time)
    formData.append('ticket_rate', ticket_rate)
    formData.append('discount_type', discount_type)
    formData.append('discount', discount)
    formData.append('net_total', net_total)
    formData.append('total_tickets', total_tickets)
    formData.append('card_payment', card_payment)
    formData.append('cash_payment', cash_payment)
    formData.append('digital_payment', digital_payment)
    formData.append('total', total)

    const response = await fetch(endpoint, {
      method: method,
      body: formData,
    })

    if (!response.ok) {
      throw new Error('Network response was not ok')
    }

    // Assuming the response contains the generated id
    const responseData = await response.json()
    const id = responseData.id

    // Clear input fields after successful addition
    setGameName('')
    setTicketRate('')
    setDiscountType('')
    setDiscount('')
    setNetTotal('')
    setTotalTickets('')
    setCardPayment('')
    setCashPayment('')
    setDigitalPayment('')
    setTotal('')

    // Redirect to the desired page with the generated id
    navigate(`/theme/gameticketprint`)
  } catch (error) {
    setError(error.message || 'Failed to add Game')
  }
}
