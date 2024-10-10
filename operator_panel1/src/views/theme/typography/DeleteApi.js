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

    console.log(`Data with ID ${id} has been deleted`)
  } catch (error) {
    console.error('Error deleting Data:', error)
    // Handle error state or display an error message
  }
}
