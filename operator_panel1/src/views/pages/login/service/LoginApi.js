export const handleSubmit = async (endpoint, method, username, password, setError) => {
  try {
    const response = await fetch(endpoint, {
      method: method,
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ username, password }),
    })

    const responseData = await response.json()

    if (!response.ok || !responseData.status) {
      throw new Error(responseData.message || 'Authentication failed')
    }

    const { data } = responseData // Destructure the data object from the response

    // Ensure that the required properties are present in the data object
    if (!data || !data.name || !data.username) {
      throw new Error('Name or username not found in response data')
    }

    // Store token, operator name, and username in local storage
    localStorage.setItem('token', responseData.token)
    localStorage.setItem('operatorName', data.name)
    localStorage.setItem('username', data.username)

    // Redirect to dashboard
    window.location.href = '/dashboard'
  } catch (error) {
    setError(error.message || 'Invalid username or password')
  }
}
