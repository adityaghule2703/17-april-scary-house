export const handleExpenseCategorySubmit = async (
  endpoint,
  method,
  expenseCategory,
  description,
  setError,
  navigate,
  setExpenseCategory,
  setDescription,
) => {
  try {
    // Check if any required fields are empty
    if (!expenseCategory || !description) {
      throw new Error('Please fill in all fields')
    }

    const formData = new FormData()
    formData.append('expense_category', expenseCategory)
    formData.append('description', description)

    const response = await fetch(endpoint, {
      method: method,
      body: formData,
    })

    const responseData = await response.text() // Read response as text
   
    // Handle error status codes
    if (!response.ok) {
      throw new Error('Failed to submit expense category')
    }

    // Clear input fields after successful submission
    setExpenseCategory('')
    setDescription('')
    setError('')

    alert('Expense category Added Successfully')
    // Redirect to the appropriate page based on the response
    navigate('/theme/addexpensecategory')
  } catch (error) {
    setError(error.message || 'Failed to Add Expense category')
    console.error(error)
  }
}
