// Example of fetchMainData function
export const fetchMainCombinedData = async (url, setGameData, setLoading, setError) => {
  try {
    setLoading(true)
    setError(null)
    const response = await fetch(url)
    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`)
    }
    const data = await response.json()
    setGameData(data.game_data || [])
    return data // Optionally return the entire data object if needed
  } catch (error) {
    console.error('Error fetching game data:', error)
    setError('Failed to fetch game data. Please try again.')
    return {} // Return an empty object or handle error as needed
  } finally {
    setLoading(false)
  }
}

// Example of fetchMainReportData function
export const fetchMainReportCombinedData = async (url, setMovieData, setLoading, setError) => {
  try {
    setLoading(true)
    setError(null)
    const response = await fetch(url)
    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`)
    }
    const data = await response.json()
    setMovieData(data.movie_data || [])
    return data // Optionally return the entire data object if needed
  } catch (error) {
    console.error('Error fetching movie data:', error)
    setError('Failed to fetch movie data. Please try again.')
    return {} // Return an empty object or handle error as needed
  } finally {
    setLoading(false)
  }
}

export const fetchMainData = async (endpoint, setData, setLoading, setError) => {
  try {
    const response = await fetch(endpoint, {
      headers: {
        'Content-Type': 'application/json',
        Authorization: 'Bearer 4|X4tebqCuDTTENAPSS3j6MHmE82ZY3hTpQHf5j11Jb4fe6f1c',
      },
    })

    // if (!response.ok) {
    //   throw new Error('Failed to fetch data')
    // }

    const data = await response.json()

    setData(data && Array.isArray(data.data) ? data.data : [])
    setLoading(false)
  } catch (error) {
    console.error('Error fetching  data:', error)
    setError('Failed to fetch data')
    setLoading(false)
  }
}

export const fetchMainReportData = async (url, setMovieData, setLoading, setError) => {
  setLoading(true)
  setError(null)
  try {
    const response = await fetch(url)
    if (!response.ok) {
      throw new Error('Network response was not ok')
    }
    const data = await response.json()
    setMovieData(data)
    setLoading(false)
    return data
  } catch (error) {
    setError(error.message)
    setLoading(false)
  }
}
