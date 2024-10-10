export const handleExpenseSubmit = async (
  endpoint,
  method,
  expenseName,
  expenseDate,
  expenseCategory,
  amount,
  description,
  setError,
  navigate,
  setExpenseName,
  setExpenseDate,
  setExpenseCategory,
  setDescription,
  setAmount,
) => {
  try {
    // Check if any required fields are empty
    if (!expenseName || !expenseDate || !expenseCategory || !amount || !description) {
      throw new Error('Please fill in all fields')
    }

    const formData = new FormData()
    formData.append('name', expenseName)
    formData.append('date', expenseDate)
    formData.append('type', expenseCategory)
    formData.append('amount', amount)
    formData.append('description', description)

    const response = await fetch(endpoint, {
      method: method,
      body: formData,
    })

    const responseData = await response.text() // Read response as text
   

    // Handle error status codes
    if (!response.ok) {
      throw new Error('Failed to submit expense')
    }

    // Clear input fields after successful submission
    setExpenseName('')
    setExpenseDate('')
    setExpenseCategory('')
    setAmount('')
    setDescription('')
    setError('')
    // Show success message
    alert('Expense added successfully')

    // Redirect to the appropriate page based on the response
    navigate('/theme/addexpense')
  } catch (error) {
    setError(error.message || 'Failed to Add Expense category')
    console.error(error)
  }
}
