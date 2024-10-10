/* eslint-disable prettier/prettier */
import React, { useEffect, useState } from 'react';
import { CTable, CTableHead, CTableBody, CTableRow, CTableHeaderCell, CTableDataCell, CButton } from '@coreui/react';

const GameTickets = () => {
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchTickets = async () => {
      try {
        // Fetch the tickets data from the API
        const response = await fetch('https://futuresind.com/scary-house-ticket-management/public/api/game-tickets?accept=app');
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        const data = await response.json();
        setTickets(data.data); // Set the fetched data in the state
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchTickets();
  }, []);

  // Function to handle deleting a ticket
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this ticket?");
    if (!confirmDelete) return;

    try {
      const response = await fetch(`https://futuresind.com/scary-house-ticket-management/public/api/game-tickets/${id}`, {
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

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  // Get the last 3 tickets
  const lastThreeTickets = tickets.slice(-3);

  return (
    <CTable hover>
      <CTableHead>
        <CTableRow>
          <CTableHeaderCell>ID</CTableHeaderCell>
          <CTableHeaderCell>Game Name</CTableHeaderCell>
          <CTableHeaderCell>Ticket Date</CTableHeaderCell>
          <CTableHeaderCell>Ticket Time</CTableHeaderCell>
          <CTableHeaderCell>Ticket Rate</CTableHeaderCell>
          <CTableHeaderCell>Total Tickets</CTableHeaderCell>
          <CTableHeaderCell>Total</CTableHeaderCell>
          <CTableHeaderCell>Discount</CTableHeaderCell>
          <CTableHeaderCell>Net Total</CTableHeaderCell>
          <CTableHeaderCell>Action</CTableHeaderCell>
        </CTableRow>
      </CTableHead>
      <CTableBody>
        {lastThreeTickets.map(ticket => (
          <CTableRow key={ticket.id}>
            <CTableDataCell>{ticket.id}</CTableDataCell>
            <CTableDataCell>{ticket.game_name}</CTableDataCell>
            <CTableDataCell>{ticket.ticket_date}</CTableDataCell>
            <CTableDataCell>{ticket.ticket_time}</CTableDataCell>
            <CTableDataCell>{ticket.ticket_rate}</CTableDataCell>
            <CTableDataCell>{ticket.total_tickets}</CTableDataCell>
            <CTableDataCell>{ticket.total}</CTableDataCell>
            <CTableDataCell>{ticket.discount}</CTableDataCell>
            <CTableDataCell>{ticket.net_total}</CTableDataCell>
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

export default GameTickets;
