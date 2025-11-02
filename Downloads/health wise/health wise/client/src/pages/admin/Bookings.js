import React, { useState, useEffect } from 'react';
import styled from 'styled-components';

const BookingsContainer = styled.div`
  padding: 2rem;
  background: linear-gradient(135deg, #1e3c72 0%, #2a5298 100%);
  min-height: 100vh;
  color: white;
`;

const BookingsHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
  
  h1 {
    color: #a855f7;
    font-size: 2rem;
  }
`;

const FilterContainer = styled.div`
  display: flex;
  gap: 1rem;
  align-items: center;
`;

const FilterSelect = styled.select`
  padding: 0.5rem;
  border: 1px solid rgba(255, 255, 255, 0.3);
  border-radius: 8px;
  background: rgba(255, 255, 255, 0.1);
  color: white;
  
  option {
    background: #1e3c72;
  }
`;

const BookingsTable = styled.table`
  width: 100%;
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  border-radius: 15px;
  border-collapse: collapse;
  overflow: hidden;
  
  th, td {
    padding: 1rem;
    text-align: left;
    border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  }
  
  th {
    background: rgba(168, 85, 247, 0.3);
    color: #a855f7;
    font-weight: 600;
  }
  
  tr:hover {
    background: rgba(255, 255, 255, 0.05);
  }
`;

const StatusBadge = styled.span`
  padding: 0.25rem 0.75rem;
  border-radius: 20px;
  font-size: 0.8rem;
  font-weight: 500;
  background: ${props => {
    switch (props.status) {
      case 'scheduled': return '#3b82f6';
      case 'confirmed': return '#10b981';
      case 'completed': return '#6b7280';
      case 'cancelled': return '#ef4444';
      default: return '#6b7280';
    }
  }};
  color: white;
`;

const ActionButton = styled.button`
  padding: 0.25rem 0.75rem;
  margin: 0 0.25rem;
  border: none;
  border-radius: 5px;
  background: #a855f7;
  color: white;
  cursor: pointer;
  font-size: 0.8rem;
  
  &:hover {
    background: #9333ea;
  }
`;

const StatsCards = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1rem;
  margin-bottom: 2rem;
`;

const StatsCard = styled.div`
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  padding: 1.5rem;
  border-radius: 10px;
  text-align: center;
  
  h3 {
    color: #a855f7;
    font-size: 2rem;
    margin: 0;
  }
  
  p {
    margin: 0.5rem 0 0 0;
    opacity: 0.9;
  }
`;

const Bookings = () => {
  const [bookings, setBookings] = useState([]);
  const [filter, setFilter] = useState('all');
  const [stats, setStats] = useState({
    total: 0,
    today: 0,
    pending: 0,
    completed: 0
  });

  // Mock data for demonstration
  useEffect(() => {
    const mockBookings = [
      {
        id: 1,
        patientName: 'John Doe',
        doctorName: 'Dr. Sarah Johnson',
        service: 'General Consultation',
        date: '2024-10-15',
        time: '09:00',
        status: 'scheduled',
        amount: 250
      },
      {
        id: 2,
        patientName: 'Jane Smith',
        doctorName: 'Dr. Michael Chen',
        service: 'Specialist Consultation',
        date: '2024-10-15',
        time: '10:30',
        status: 'confirmed',
        amount: 450
      },
      {
        id: 3,
        patientName: 'Mike Johnson',
        doctorName: 'Dr. Emily Davis',
        service: 'Medical Check-up',
        date: '2024-10-14',
        time: '14:00',
        status: 'completed',
        amount: 350
      },
      {
        id: 4,
        patientName: 'Sarah Williams',
        doctorName: 'Dr. James Wilson',
        service: 'Vaccination',
        date: '2024-10-16',
        time: '11:00',
        status: 'scheduled',
        amount: 150
      }
    ];
    
    setBookings(mockBookings);
    
    // Calculate stats
    const today = new Date().toISOString().split('T')[0];
    setStats({
      total: mockBookings.length,
      today: mockBookings.filter(b => b.date === today).length,
      pending: mockBookings.filter(b => b.status === 'scheduled' || b.status === 'confirmed').length,
      completed: mockBookings.filter(b => b.status === 'completed').length
    });
  }, []);

  const filteredBookings = bookings.filter(booking => {
    if (filter === 'all') return true;
    return booking.status === filter;
  });

  const handleStatusChange = (bookingId, newStatus) => {
    setBookings(bookings.map(booking => 
      booking.id === bookingId 
        ? { ...booking, status: newStatus }
        : booking
    ));
  };

  return (
    <BookingsContainer>
      <BookingsHeader>
        <h1>Bookings Management</h1>
        <FilterContainer>
          <span>Filter by status:</span>
          <FilterSelect value={filter} onChange={(e) => setFilter(e.target.value)}>
            <option value="all">All Bookings</option>
            <option value="scheduled">Scheduled</option>
            <option value="confirmed">Confirmed</option>
            <option value="completed">Completed</option>
            <option value="cancelled">Cancelled</option>
          </FilterSelect>
        </FilterContainer>
      </BookingsHeader>
      
      <StatsCards>
        <StatsCard>
          <h3>{stats.total}</h3>
          <p>Total Bookings</p>
        </StatsCard>
        <StatsCard>
          <h3>{stats.today}</h3>
          <p>Today's Appointments</p>
        </StatsCard>
        <StatsCard>
          <h3>{stats.pending}</h3>
          <p>Pending Appointments</p>
        </StatsCard>
        <StatsCard>
          <h3>{stats.completed}</h3>
          <p>Completed</p>
        </StatsCard>
      </StatsCards>
      
      <BookingsTable>
        <thead>
          <tr>
            <th>Patient</th>
            <th>Doctor</th>
            <th>Service</th>
            <th>Date</th>
            <th>Time</th>
            <th>Amount</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredBookings.map(booking => (
            <tr key={booking.id}>
              <td>{booking.patientName}</td>
              <td>{booking.doctorName}</td>
              <td>{booking.service}</td>
              <td>{booking.date}</td>
              <td>{booking.time}</td>
              <td>R {booking.amount}</td>
              <td>
                <StatusBadge status={booking.status}>
                  {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                </StatusBadge>
              </td>
              <td>
                {booking.status === 'scheduled' && (
                  <>
                    <ActionButton onClick={() => handleStatusChange(booking.id, 'confirmed')}>
                      Confirm
                    </ActionButton>
                    <ActionButton onClick={() => handleStatusChange(booking.id, 'cancelled')}>
                      Cancel
                    </ActionButton>
                  </>
                )}
                {booking.status === 'confirmed' && (
                  <ActionButton onClick={() => handleStatusChange(booking.id, 'completed')}>
                    Complete
                  </ActionButton>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </BookingsTable>
    </BookingsContainer>
  );
};

export default Bookings;