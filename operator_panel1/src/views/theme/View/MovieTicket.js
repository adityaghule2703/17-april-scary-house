/* eslint-disable prettier/prettier */
import React, { useEffect, useState } from 'react';
import { CTable, CTableHead, CTableBody, CTableRow, CTableHeaderCell, CTableDataCell, CSpinner, CButton } from '@coreui/react';

const MovieTicketTable = () => {
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchTickets = async () => {
    try {
      const response = await fetch('https://futuresind.com/scary-house-ticket-management/public/api/permanent');
      if (!response.ok) {
        throw new Error('Network response was not ok');
      }
      const data = await response.json();
      setTickets(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this ticket?");
    if (!confirmDelete) return;

    try {
      const response = await fetch(`https://futuresind.com/scary-house-ticket-management/public/api/tickets/permanent/${id}`, {
        method: 'DELETE',
      });

      if (!response.ok) {
        throw new Error('Failed to delete the ticket');
      }

      // Remove the deleted ticket from the state
      setTickets(tickets.filter(ticket => ticket.id !== id));
      alert('Ticket deleted successfully');
    } catch (err) {
      alert('Error: ' + err.message);
    }
  };

  useEffect(() => {
    fetchTickets();
  }, []);

  if (loading) {
    return <CSpinner color="primary" />;
  }

  if (error) {
    return <div>Error: {error}</div>;
  }

  // Get the last 3 tickets
  const lastThreeTickets = tickets.slice(-3);

  return (
    <CTable striped hover>
      <CTableHead>
        <CTableRow>
          <CTableHeaderCell>ID</CTableHeaderCell>
          <CTableHeaderCell>Movie Name</CTableHeaderCell>
          <CTableHeaderCell>Ticket Date</CTableHeaderCell>
          <CTableHeaderCell>No. of Seats</CTableHeaderCell>
          <CTableHeaderCell>Ticket Price</CTableHeaderCell>
          <CTableHeaderCell>Total Price</CTableHeaderCell>  
          <CTableHeaderCell>Net Amount</CTableHeaderCell>
          <CTableHeaderCell>Seat No</CTableHeaderCell>
          <CTableHeaderCell>Action</CTableHeaderCell>
        </CTableRow>
      </CTableHead>
      <CTableBody>
        {lastThreeTickets.map((ticket) => (
          <CTableRow key={ticket.id}>
            <CTableDataCell>{ticket.id}</CTableDataCell>
            <CTableDataCell>{ticket.movie_name}</CTableDataCell>
            <CTableDataCell>{ticket.ticket_date}</CTableDataCell>
            <CTableDataCell>{ticket.no_seats}</CTableDataCell>
            <CTableDataCell>{ticket.ticket_price}</CTableDataCell>
            <CTableDataCell>{ticket.total_price}</CTableDataCell>
            <CTableDataCell>{ticket.net_amount}</CTableDataCell>
            <CTableDataCell>{ticket.seat_no}</CTableDataCell>
            <CTableDataCell>
              <CButton
                style={{
                  background: '#9f0e0e',
                  borderRadius: '5px',
                  color: '#fff',
                  padding: '5px 20px',
                  margin: '10px',
                  border: 'none',
                  cursor: 'pointer',
                  boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
                  transition: 'background 0.3s, transform 0.2s',
                  display: 'inline-block',
                }}
                onClick={() => handleDelete(ticket.id)}
              >
                Delete
              </CButton>
            </CTableDataCell>
          </CTableRow>
        ))}
      </CTableBody>
    </CTable>
  );
};

export default MovieTicketTable;
