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

    if (!response.ok) {
      throw new Error('Failed to fetch data')
    }

    const responseData = await response.json()
    const ticketData = responseData && responseData.data

    if (!ticketData || ticketData.length === 0) {
      throw new Error('No ticket data received')
    }

    // Assuming the most recent ticket is the one with the highest ID or the last one in the array
    const mostRecentTicketId = ticketData[ticketData.length - 1].id
    setTicketId(mostRecentTicketId)
    setLoading(false)

    // Return the most recent ticket ID
    return mostRecentTicketId
  } catch (error) {
    console.error('Error fetching operator data:', error)
    setError('Failed to fetch data')
    setLoading(false)
    return null // Return null in case of error
  }
}
