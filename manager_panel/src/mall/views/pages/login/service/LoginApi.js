export const handleSubmit = async (endpoint, method, username, password, setError, navigate) => {
  try {
    const response = await fetch(endpoint, {
      method: method,
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ username, password }),
    })

    const data = await response.json()

    if (!response.ok || !data.status) {
      throw new Error(data.message || 'Authentication failed')
    }

    // Store token in local storage
    localStorage.setItem('token', data.token)

    // Redirect to dashboard
    navigate('/dashboard')
  } catch (error) {
    setError(error.message || 'Invalid username or password')
  }
}
