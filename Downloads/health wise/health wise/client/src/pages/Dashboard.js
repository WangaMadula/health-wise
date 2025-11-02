import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import styled from 'styled-components';
import { FaUsers, FaCalendarAlt, FaChartBar, FaFileAlt } from 'react-icons/fa';

const DashboardContainer = styled.div`
  min-height: 100vh;
  padding: 2rem;
  background: linear-gradient(135deg, #1e3c72 0%, #2a5298 100%);
  color: white;
`;

const DashboardContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
`;

const DashboardHeader = styled.div`
  text-align: center;
  margin-bottom: 3rem;
  
  h1 {
    font-size: 2.5rem;
    margin-bottom: 1rem;
    background: linear-gradient(135deg, #fff 0%, #a855f7 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
  }
  
  p {
    font-size: 1.2rem;
    opacity: 0.9;
  }
`;

const QuickActions = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 2rem;
  margin-bottom: 3rem;
`;

const ActionCard = styled(Link)`
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  padding: 2rem;
  border-radius: 15px;
  border: 1px solid rgba(255, 255, 255, 0.2);
  text-decoration: none;
  color: white;
  transition: all 0.3s ease;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  
  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 10px 30px rgba(168, 85, 247, 0.3);
    background: rgba(255, 255, 255, 0.15);
  }
  
  svg {
    font-size: 3rem;
    color: #a855f7;
    margin-bottom: 1rem;
  }
  
  h3 {
    font-size: 1.5rem;
    margin-bottom: 0.5rem;
    color: #a855f7;
  }
  
  p {
    opacity: 0.9;
    line-height: 1.5;
  }
`;

const StatsOverview = styled.div`
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  padding: 2rem;
  border-radius: 15px;
  border: 1px solid rgba(255, 255, 255, 0.2);
  margin-bottom: 2rem;
`;

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 2rem;
  margin-top: 1rem;
`;

const StatCard = styled.div`
  text-align: center;
  
  .number {
    font-size: 2.5rem;
    font-weight: bold;
    color: #a855f7;
    display: block;
  }
  
  .label {
    font-size: 1rem;
    opacity: 0.9;
    margin-top: 0.5rem;
  }
`;

const Dashboard = () => {
  const { user } = useAuth();
  
  return (
    <DashboardContainer>
      <DashboardContent>
        <DashboardHeader>
          <h1>Admin Dashboard</h1>
          <p>Welcome back, Dr. {user?.name || 'Admin'}! Manage your clinic operations from here.</p>
        </DashboardHeader>

        <StatsOverview>
          <h2 style={{ color: '#a855f7', marginBottom: '1rem', textAlign: 'center' }}>
            Today's Overview
          </h2>
          <StatsGrid>
            <StatCard>
              <span className="number">24</span>
              <div className="label">Today's Appointments</div>
            </StatCard>
            <StatCard>
              <span className="number">156</span>
              <div className="label">Total Patients</div>
            </StatCard>
            <StatCard>
              <span className="number">12</span>
              <div className="label">Pending Files</div>
            </StatCard>
            <StatCard>
              <span className="number">R 12,500</span>
              <div className="label">Today's Revenue</div>
            </StatCard>
          </StatsGrid>
        </StatsOverview>

        <QuickActions>
          <ActionCard to="/admin/patients">
            <FaUsers />
            <h3>Patients</h3>
            <p>View and manage patient records, medical history, and personal information.</p>
          </ActionCard>

          <ActionCard to="/admin/bookings">
            <FaCalendarAlt />
            <h3>Bookings</h3>
            <p>Manage appointments, schedules, and booking confirmations.</p>
          </ActionCard>

          <ActionCard to="/admin/analytics">
            <FaChartBar />
            <h3>Analytics</h3>
            <p>View clinic performance, revenue reports, and statistical insights.</p>
          </ActionCard>

          <ActionCard to="/admin/files">
            <FaFileAlt />
            <h3>Documents</h3>
            <p>Review patient files, medical documents, and insurance claims.</p>
          </ActionCard>
        </QuickActions>

        <div style={{ textAlign: 'center', marginTop: '2rem' }}>
          <p style={{ opacity: 0.8, fontSize: '0.9rem' }}>
            * This is a demonstration admin panel with sample data for educational purposes.
          </p>
        </div>
      </DashboardContent>
    </DashboardContainer>
  );
};

export default Dashboard;