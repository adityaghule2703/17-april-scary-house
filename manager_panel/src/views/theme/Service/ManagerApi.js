export const handleManagerSubmit = async (
  endpoint,
  method,
  name,
  username,
  password,
  setError,
  navigate,
  setName,
  setUsername,
  setPassword,
) => {
  try {
    // Check if any required fields are empty
    if (!name || !username || !password) {
      throw setError('Please fill in all fields')
    }

    const response = await fetch(endpoint, {
      method: method,
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ name, username, password }),
    })

    const data = await response.json()

    if (!response.ok || !data.status) {
      // Check if user already exists
      if (response.status === 409) {
        throw setError('Username already exists')
      }
      throw new Error('Manager registration failed')
    }

    // Clear input fields after successful registration
    setName('')
    setUsername('')
    setPassword('')
    setError('')
    setError('')
    alert('Manager added successfully')
    if (data.status && data.message === 'Manager Registered Successfully') {
      // Redirect to the same page
      navigate('/theme/addmanager') // Redirect to the desired page
    } else {
      // Handle other cases if needed
      // For now, just log an error
      console.error('Unexpected response:', data)
    }
  } catch (error) {
    setError('Failed to register Manager')
  }
}
