export const FetchCustomers = async (setData) => {
  try {
    const response = await fetch(
      'https://3dresto.in/scary-house-ticket-management/public/api/game-tickets?accept=app',
      {
        headers: {
          'Content-Type': 'application/json',
          Authorization: 'Bearer 45|RmFjNKnAhNKqruhU3hNcyKEzq4kltmCPsCh0b3old9e726dd',
        },
      },
    )

    if (!response.ok) {
      throw new Error('Failed to fetch data')
    }

    const data = await response.json()
    console.log('Received data:', data)

    if (Array.isArray(data.data)) {
      const currentDate = new Date()
      const last24Hours = new Date(currentDate.getTime() - 24 * 60 * 60 * 1000) // Calculate date 24 hours ago
      let totalCustomers = 0

      data.data.forEach((ticket) => {
        const ticketDate = new Date(ticket.ticket_date)

        // Check if the ticket date is within the last 24 hours
        if (ticketDate >= last24Hours && ticketDate <= currentDate) {
          totalCustomers += ticket.total_tickets
        }
      })

      console.log('Customers in last 24 hours:', totalCustomers)
      setData(totalCustomers)
    } else {
      console.error('Data is not an array:', data)
    }
  } catch (error) {
    console.error('Error fetching data:', error)
  }
}

export const fetchCustomerGraph = async (endpoint, setData, setLoading, setError) => {
  try {
    const response = await fetch(endpoint, {
      headers: {
        'Content-Type': 'application/json',
        Authorization: 'Bearer 45|RmFjNKnAhNKqruhU3hNcyKEzq4kltmCPsCh0b3old9e726dd',
      },
    })

    if (!response.ok) {
      throw new Error('Failed to fetch data')
    }

    const data = await response.json()
    console.log('Received data:', data)
    setData(data && Array.isArray(data.data) ? data.data : [])
    console.log(data && Array.isArray(data.data) ? data.data : []), setLoading(false)
  } catch (error) {
    console.error('Error fetching  data:', error)
    setError('Failed to fetch data')
    setLoading(false)
  }
}

export const fetchPayments = async (endpoint, setData, setLoading, setError) => {
  try {
    const response = await fetch(endpoint, {
      headers: {
        'Content-Type': 'application/json',
        Authorization: 'Bearer 45|RmFjNKnAhNKqruhU3hNcyKEzq4kltmCPsCh0b3old9e726dd',
      },
    })

    if (!response.ok) {
      throw new Error(`Failed to fetch data: ${response.statusText}`)
    }

    const data = await response.json()
    // console.log('Received data:', data)
    setData(data && Array.isArray(data.data) ? data.data : [])
    // console.log(data && Array.isArray(data) ? data : [])
    setLoading(false)
    return data
  } catch (error) {
    console.error('Error fetching data:', error)
    setError('Failed to fetch data')
    setLoading(false)
  }
}

export const fetchGameName = async (endpoint) => {
  try {
    const response = await fetch(endpoint, {
      headers: {
        'Content-Type': 'application/json',
        Authorization: 'Bearer 45|RmFjNKnAhNKqruhU3hNcyKEzq4kltmCPsCh0b3old9e726dd',
      },
    })

    if (!response.ok) {
      throw new Error(`Failed to fetch data: ${response.statusText}`)
    }

    const data = await response.json()
    return data && Array.isArray(data) ? data : []
  } catch (error) {
    console.error('Error fetching data:', error)
    throw error // Rethrow the error to be caught in the calling function
  }
}
export const fetchGameData = async (endpoint, setData, setLoading, setError) => {
  try {
    const response = await fetch(endpoint, {
      headers: {
        'Content-Type': 'application/json',
        Authorization: 'Bearer 45|RmFjNKnAhNKqruhU3hNcyKEzq4kltmCPsCh0b3old9e726dd',
      },
    })

    if (!response.ok) {
      throw new Error(`Failed to fetch data: ${response.statusText}`)
    }

    const data = await response.json()
    console.log('Received data:', data)
    setData(data && Array.isArray(data.data) ? data.data : [])
    setLoading(false)
    return data
  } catch (error) {
    console.error('Error fetching data:', error)
    setError('Failed to fetch data')
    setLoading(false)
  }
}

export const fetchMovieName = async (endpoint, setData, setLoading, setError) => {
  try {
    const response = await fetch(endpoint, {
      headers: {
        'Content-Type': 'application/json',
        Authorization: 'Bearer 45|RmFjNKnAhNKqruhU3hNcyKEzq4kltmCPsCh0b3old9e726dd',
      },
    })

    if (!response.ok) {
      throw new Error(`Failed to fetch data: ${response.statusText}`)
    }

    const data = await response.json()
    // console.log('Received data:', data)
    setData(data && Array.isArray(data.data) ? data.data : [])
    // console.log(data && Array.isArray(data) ? data : [])
    setLoading(false)
    return data
  } catch (error) {
    console.error('Error fetching data:', error)
    setError('Failed to fetch data')
    setLoading(false)
  }
}

export const fetchMovieData = async (endpoint, setData, setLoading, setError) => {
  try {
    const response = await fetch(endpoint, {
      headers: {
        'Content-Type': 'application/json',
        Authorization: 'Bearer 45|RmFjNKnAhNKqruhU3hNcyKEzq4kltmCPsCh0b3old9e726dd',
      },
    })

    if (!response.ok) {
      throw new Error(`Failed to fetch data: ${response.statusText}`)
    }

    const data = await response.json()
    console.log('Received data:', data)
    setData(data && Array.isArray(data.data) ? data.data : [])
    setLoading(false)
    return data
  } catch (error) {
    console.error('Error fetching data:', error)
    setError('Failed to fetch data')
    setLoading(false)
  }
}
