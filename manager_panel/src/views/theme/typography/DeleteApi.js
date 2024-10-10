export const handleDeleteFunction = async (endpoint, id, setData) => {
  try {
    const response = await fetch(endpoint, {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
      },
    })

    if (!response.ok) {
      throw new Error('Failed to delete data')
    }

    // Update the discounts state after successful deletion
    setData((setData) => setData.filter((data) => data.id !== id))
  } catch (error) {
    console.error('Error deleting Data:', error)
    // Handle error state or display an error message
  }
}

export const handleOperatorDeleteFunction = async (endpoint, id, token, setData) => {
  try {
    const response = await fetch(endpoint, {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
    })

    if (!response.ok) {
      const errorMessage = await response.text()
      throw new Error(errorMessage)
    }

    setData((prevData) => prevData.filter((data) => data.id !== id))
  } catch (error) {
    console.error('Error deleting data:', error)
  }
}
