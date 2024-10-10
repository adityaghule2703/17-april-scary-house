export const handleGameSubmit = async (
  url,
  method,
  gameName,
  ticketPrice,
  gameType,
  gameImage,
  role,
  rules,
  setError,
  navigate,
  setGameName,
  setTicketPrice,
  setGameType,
  setGameImage,
  setRole,
  setSelectedRules,
) => {
  try {
    const formData = new FormData()
    formData.append('gameName', gameName)
    formData.append('ticketPrice', ticketPrice)
    formData.append('gameType', gameType)
    formData.append('gameImage', gameImage)
    formData.append('role', role)
    formData.append('rules', rules)

    const response = await fetch(url, {
      method: method,
      body: formData,
    })

    if (!response.ok) {
      throw new Error('Network response was not ok')
    }

    // Check if the response is JSON before parsing
    const contentType = response.headers.get('content-type')
    if (contentType && contentType.includes('application/json')) {
      const result = await response.json()

      setGameName('')
      setTicketPrice('')
      setGameType('single')
      setGameImage('')
      setRole('admin')
      setSelectedRules([])
      alert(result.message)
      navigate('/theme/addgame') // Navigate to a success page
    } else {
      // Log and handle non-JSON response
      const text = await response.text()
      setError('Unexpected response from server')
    }
  } catch (error) {
    setError(error.message)
  }
}
