// MovieApi.js

export const handleMovieSubmit = async (
  url,
  movieName,
  ticketPrice,
  movieType,
  movieImage,
  role,
  movieDuration,
  selectedRules,
  setError,
  navigate,
  setMovieName,
  setTicketPrice,
  setMovieType,
  setMovieImage,
  setRole,
  setMovieDuration,
  setSelectedRules,
) => {
  try {
    // Basic field validations
    if (
      !movieName ||
      !ticketPrice ||
      !movieType ||
      !movieImage ||
      !movieDuration ||
      !selectedRules
    ) {
      setError('Please fill in all the fields.')
      return
    }

    // More specific validations can be added here

    const formData = new FormData()
    formData.append('name', movieName)
    formData.append('ticket_price', ticketPrice)
    formData.append('type', movieType)
    formData.append('image', movieImage)
    formData.append('role', role)
    formData.append('movie_duration', movieDuration)
    formData.append('rules', selectedRules)

    const response = await fetch(url, {
      method: 'POST',
      body: formData,
    })

    if (!response.ok) {
      const errorData = await response.json()
      throw new Error(errorData.message || 'Network response was not ok')
    }

    const data = await response.json()

    // Reset form fields
    setMovieName('')
    setTicketPrice('')
    setMovieType('')
    setMovieImage('')
    setRole('admin')
    setMovieDuration('')
    setSelectedRules([])
    navigate('/theme/addmovie')

    alert(data.message)
  } catch (error) {
    console.error('Error submitting movie:', error)
    setError('Failed to submit movie. Please try again.')
  }
}
