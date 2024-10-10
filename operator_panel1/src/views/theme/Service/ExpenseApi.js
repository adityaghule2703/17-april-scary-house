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

    const responseData = await response.text()

    if (!response.ok) {
      throw new Error('Failed to submit expense')
    }

    setExpenseDate('')
    setExpenseCategory('')
    setAmount('')
    setDescription('')
    setError('')

    alert('Expense added successfully')

    navigate('/theme/addexpense')
  } catch (error) {
    setError(error.message || 'Failed to Add Expense category')
    console.error(error)
  }
}
