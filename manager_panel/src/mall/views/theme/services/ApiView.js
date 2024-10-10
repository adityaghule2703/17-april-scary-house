export const fetchMainData = async (endpoint, setData, setLoading, setError) => {
  try {
    const response = await fetch(endpoint, {
      headers: {
        'Content-Type': 'application/json',
        Authorization: 'Bearer 9|t4oS4UOQNC8Lwu70C4hTSn3UftLQCzG9At2OqL1L99b795d7',
      },
    })

    // if (!response.ok) {
    //   throw new Error('Failed to fetch data')
    // }

    const data = await response.json()

    setData(data && Array.isArray(data.data) ? data.data : [])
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

export const fetchMainMallReportData = async (url, setLoading, setError) => {
  setLoading(true)
  setError(null)
  try {
    const response = await fetch(url)
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }
    const data = await response.json()
    return data
  } catch (error) {
    setError(error.message)
    console.error('Error fetching data:', error)
    return null
  } finally {
    setLoading(false)
  }
}
