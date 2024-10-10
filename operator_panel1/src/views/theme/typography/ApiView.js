export const fetchMainData = async (endpoint, setData, setLoading, setError) => {
  try {
    const response = await fetch(endpoint, {
      headers: {
        'Content-Type': 'application/json',
        Authorization: 'Bearer 45|RmFjNKnAhNKqruhU3hNcyKEzq4kltmCPsCh0b3old9e726dd',
      },
    })

    // if (!response.ok) {
    //   throw new Error('Failed to fetch data')
    // }

    const data = await response.json()

    setData(data && Array.isArray(data.data) ? data.data : []), setLoading(false)
  } catch (error) {
    console.error('Error fetching  data:', error)
    setError('Failed to fetch data')
    setLoading(false)
  }
}
