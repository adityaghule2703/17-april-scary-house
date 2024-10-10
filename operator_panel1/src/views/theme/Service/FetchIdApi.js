export const fetchTicketId = async (setTicketId, setError, setLoading) => {
  try {
    const response = await fetch(
      'https://futuresind.com/scary-house-ticket-management/public/api/game-tickets?accept=app',
      {
        headers: {
          'Content-Type': 'application/json',
        },
      },
    )

    const responseData = await response.json()
    const ticketData = responseData && responseData.data

    if (!ticketData || ticketData.length === 0) {
      throw new Error('No ticket data received')
    }

    const mostRecentTicketId = ticketData[ticketData.length - 1].id
    setTicketId(mostRecentTicketId)
    setLoading(false)

    // Return the most recent ticket ID
    return mostRecentTicketId
  } catch (error) {
    console.error('Error fetching operator data:', error)

    setLoading(false)
    return null // Return null in case of error
  }
}
