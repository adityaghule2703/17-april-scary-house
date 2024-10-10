import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

const MovieTable = () => {
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const navigate = useNavigate()

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(
          'https://futuresind.com/scary-house-ticket-management/public/api/temporary',
        )
        const result = await response.json()

        // Combine duplicate movie entries and store seat numbers in an array
        const combinedData = result.reduce((acc, current) => {
          const existingEntry = acc.find(
            (item) =>
              item.movie_name === current.movie_name && item.start_time === current.start_time,
          )
          if (existingEntry) {
            // Add seat number to existing entry's seat_numbers array
            existingEntry.seat_numbers.push(current.seat_no) // Change 'seat_number' to 'seat_no'
            // Increment the total number of seats
            existingEntry.total_seats += current.no_seats
          } else {
            // Create a new entry with an array of seat numbers
            const newEntry = {
              ...current,
              seat_numbers: [current.seat_no],
              total_seats: current.no_seats,
            }
            acc.push(newEntry)
          }
          return acc
        }, [])

        setData(combinedData)
        console.log(combinedData)
      } catch (error) {
        console.error('Error fetching data:', error)
        setError(error.message)
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [])

  const getMovieIdByName = async (movieName) => {
    try {
      const response = await fetch(
        'https://futuresind.com/scary-house-ticket-management/public/api/movies',
      )

      if (!response.ok) {
        throw new Error('Network response was not ok')
      }

      const movies = await response.json()

      if (!Array.isArray(movies)) {
        throw new Error('Expected an array of movies')
      }

      // Check the structure of the first movie object
      if (movies.length > 0) {
        console.log('First movie object:', movies[0])
      }

      const movie = movies.find((movie) => movie.name.toLowerCase() === movieName.toLowerCase())

      return movie ? movie.id : null
    } catch (error) {
      console.error('Error fetching movie data:', error)
      return null
    }
  }

  const handleMovieNavigate = async (movieName) => {
    const movieId = await getMovieIdByName(movieName)
    if (movieId) {
      navigate(`/theme/movieticketprint/${movieId}`)
    } else {
      console.error('Movie ID not found for movie name:', movieName)
    }
  }

  if (loading) {
    return <div>Loading...</div>
  }

  if (data.length === 0) {
    return (
      <div
        style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '50vh' }}
      >
        <div
          style={{
            width: '300px',
            border: '1px solid #ccc',
            borderRadius: '8px',
            boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
            background: 'white',
          }}
        >
          <div style={{ padding: '20px', textAlign: 'center', fontWeight: 'bold' }}>
            No shows are available
          </div>
        </div>
      </div>
    )
  }

  return (
    <div>
      <h1
        style={{ fontSize: '22px', fontWeight: 'bold', textAlign: 'center', marginBottom: '15px' }}
      >
        Current Shows
      </h1>
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead style={{ background: 'white' }}>
          <tr>
            <th style={{ border: '1px solid #ddd', padding: '8px' }}>Movie Name</th>
            <th style={{ border: '1px solid #ddd', padding: '8px' }}>Ticket Date</th>

            <th style={{ border: '1px solid #ddd', padding: '8px' }}>Seat No</th>
            <th style={{ border: '1px solid #ddd', padding: '8px' }}>Start Time</th>
            <th style={{ border: '1px solid #ddd', padding: '8px' }}>End Time</th>
            <th style={{ border: '1px solid #ddd', padding: '8px' }}>Action</th>
          </tr>
        </thead>
        <tbody>
          {data.map((item) => (
            <tr key={item.id}>
              <td style={{ border: '1px solid #ddd', padding: '8px' }}>{item.movie_name}</td>
              <td style={{ border: '1px solid #ddd', padding: '8px' }}>{item.ticket_date}</td>

              <td style={{ border: '1px solid #ddd', padding: '8px' }}>
                {item.seat_numbers.join(', ')}
              </td>
              <td style={{ border: '1px solid #ddd', padding: '8px' }}>{item.starttime}</td>
              <td style={{ border: '1px solid #ddd', padding: '8px' }}>{item.endtime}</td>
              <td style={{ border: '1px solid #ddd', padding: '8px', textAlign: 'center' }}>
                <button
                  style={{
                    background: '#007cff',
                    borderRadius: '5px',
                    color: '#fff',
                    padding: '5px 20px',
                    border: 'none',
                    cursor: 'pointer',
                    boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
                    transition: 'background 0.3s, transform 0.2s',
                  }}
                  onClick={() => handleMovieNavigate(item.movie_name)}
                >
                  View
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default MovieTable
