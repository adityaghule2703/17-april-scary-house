export const handleDiscountSubmit = async (
  endpoint,
  method,
  discountType,
  setError,
  navigate,
  setDiscountType,
) => {
  try {
    // Check if any required fields are empty
    if (!discountType) {
      throw new Error('Discount type cannot be empty')
    }

    const formData = new FormData()
    formData.append('discount_type', discountType)

    const response = await fetch(endpoint, {
      method: method,
      body: formData,
    })

    if (!response.ok) {
      throw new Error('Network response was not ok')
    }

    // Clear input fields after successful addition
    setDiscountType('')

    // Redirect to the appropriate page based on the response
    const responseData = await response.json()
    if (responseData.status && responseData.message === 'Discount Type Added Successfully') {
      alert('Discount Added Successfully')
      // Redirect to the desired page
      // navigate('/theme/adddiscount')
    } else {
      // Handle other cases if needed
      alert('Discount Added Successfully')
      console.error('Unexpected response:', responseData)
    }
  } catch (error) {
    setError(error.message || 'Failed to add Discount Type')
  }
}
