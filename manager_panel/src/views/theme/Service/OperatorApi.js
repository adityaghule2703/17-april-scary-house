export const handleOperatorSubmit = async (
  endpoint,
  method,
  name,
  username,
  password,
  role,
  setError,
  navigate,
  setName,
  setUsername,
  setPassword,
  setRole,
) => {
  try {
    const response = await fetch(endpoint, {
      method: method,
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ name, username, password, role }),
    })

    const data = await response.json()

    if (!response.ok || !data.status) {
      throw new Error(data.message || 'Operator registration failed')
    }

    // Clear input fields after successful registration
    setName('')
    setUsername('')
    setPassword('')
    setRole('')
    setError('')
    alert('Operator added successfully')

    // Redirect to the appropriate page based on the response
    // if (data.status && data.message === 'Operator Registered Successfully') {
    //   // Redirect to the same page
    //   navigate('/theme/addoperator') // Redirect to the desired page
    // } else {
    //   // Handle other cases if needed
    //   // For now, just log an error
    //   console.error('Unexpected response:', data)
    // }
  } catch (error) {
    setError('Failed to register operator')
  }
}
