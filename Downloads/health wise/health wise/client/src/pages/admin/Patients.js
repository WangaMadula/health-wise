import React, { useState, useEffect } from 'react';
import styled from 'styled-components';

const PatientsContainer = styled.div`
  padding: 2rem;
  background: linear-gradient(135deg, #1e3c72 0%, #2a5298 100%);
  min-height: 100vh;
  color: white;
`;

const PatientsHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
  
  h1 {
    color: #a855f7;
    font-size: 2rem;
  }
`;

const SearchBox = styled.input`
  padding: 0.75rem;
  border: 1px solid rgba(255, 255, 255, 0.3);
  border-radius: 8px;
  background: rgba(255, 255, 255, 0.1);
  color: white;
  width: 300px;
  
  &::placeholder {
    color: rgba(255, 255, 255, 0.7);
  }
`;

const PatientsTable = styled.table`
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
  background: ${props => props.active ? '#10b981' : '#ef4444'};
  color: white;
`;

const Patients = () => {
  const [patients, setPatients] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');

  // Mock data for demonstration
  useEffect(() => {
    const mockPatients = [
      {
        id: 1,
        name: 'John Doe',
        email: 'john@example.com',
        phone: '+1 234 567 8900',
        appointments: 5,
        files: 3,
        isActive: true,
        joinDate: '2024-01-15'
      },
      {
        id: 2,
        name: 'Jane Smith',
        email: 'jane@example.com',
        phone: '+1 234 567 8901',
        appointments: 8,
        files: 5,
        isActive: true,
        joinDate: '2024-02-20'
      },
      {
        id: 3,
        name: 'Mike Johnson',
        email: 'mike@example.com',
        phone: '+1 234 567 8902',
        appointments: 2,
        files: 1,
        isActive: false,
        joinDate: '2024-03-10'
      }
    ];
    setPatients(mockPatients);
  }, []);

  const filteredPatients = patients.filter(patient =>
    patient.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    patient.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <PatientsContainer>
      <PatientsHeader>
        <h1>Patients Management</h1>
        <SearchBox
          type="text"
          placeholder="Search patients..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </PatientsHeader>
      
      <PatientsTable>
        <thead>
          <tr>
            <th>Patient Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Appointments</th>
            <th>Files</th>
            <th>Status</th>
            <th>Join Date</th>
          </tr>
        </thead>
        <tbody>
          {filteredPatients.map(patient => (
            <tr key={patient.id}>
              <td>{patient.name}</td>
              <td>{patient.email}</td>
              <td>{patient.phone}</td>
              <td>{patient.appointments}</td>
              <td>{patient.files}</td>
              <td>
                <StatusBadge active={patient.isActive}>
                  {patient.isActive ? 'Active' : 'Inactive'}
                </StatusBadge>
              </td>
              <td>{patient.joinDate}</td>
            </tr>
          ))}
        </tbody>
      </PatientsTable>
    </PatientsContainer>
  );
};

export default Patients;