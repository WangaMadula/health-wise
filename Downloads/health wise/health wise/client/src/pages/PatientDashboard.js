import React, { useState, useContext, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import { FiUser, FiMail, FiPhone, FiCalendar, FiMapPin, FiUsers, FiFileText, FiAlertCircle, FiHeart, FiEdit3, FiSave, FiX } from 'react-icons/fi';
import { AuthContext } from '../context/AuthContext';
import Layout from '../components/Layout';
import { toast } from 'react-toastify';

const DashboardContainer = styled.div`
  max-width: 1200px;
  margin: 2rem auto;
  padding: 0 1rem;
`;

const Header = styled.div`
  background: linear-gradient(135deg, #1e3a8a 0%, #3b82f6 50%, #a855f7 100%);
  color: white;
  padding: 2rem;
  border-radius: 15px 15px 0 0;
  text-align: center;
  
  h1 {
    margin: 0 0 0.5rem 0;
    font-size: 2.5rem;
    font-weight: 700;
  }
  
  p {
    margin: 0;
    font-size: 1.1rem;
    opacity: 0.9;
  }
`;

const DashboardGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2rem;
  
  @media (max-width: 968px) {
    grid-template-columns: 1fr;
  }
`;

const Card = styled.div`
  background: white;
  border-radius: 0 0 15px 15px;
  padding: 2rem;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
  border: 2px solid rgba(168, 85, 247, 0.1);
`;

const ProfileCard = styled(Card)`
  border-radius: 15px;
`;

const CardTitle = styled.h2`
  color: #1e3a8a;
  margin-bottom: 1.5rem;
  font-size: 1.5rem;
  font-weight: 600;
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

const EditButton = styled.button`
  background: ${props => props.variant === 'save' ? '#059669' : props.variant === 'cancel' ? '#dc2626' : '#3b82f6'};
  color: white;
  border: none;
  padding: 0.5rem 1rem;
  border-radius: 6px;
  cursor: pointer;
  font-size: 0.875rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  transition: all 0.3s ease;
  
  &:hover {
    transform: translateY(-1px);
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
  }
`;

const ProfileSection = styled.div`
  background: rgba(59, 130, 246, 0.05);
  padding: 1.5rem;
  border-radius: 12px;
  margin-bottom: 1.5rem;
  border-left: 4px solid #3b82f6;
`;

const SectionTitle = styled.h3`
  color: #1e3a8a;
  margin-bottom: 1rem;
  font-size: 1.2rem;
  font-weight: 600;
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const ProfileRow = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
  margin-bottom: 1rem;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const ProfileField = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`;

const Label = styled.label`
  font-weight: 500;
  color: #374151;
  font-size: 0.95rem;
`;

const Value = styled.div`
  padding: 0.75rem;
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 6px;
  color: #1f2937;
`;

const Input = styled.input`
  padding: 0.75rem;
  border: 2px solid #e5e7eb;
  border-radius: 6px;
  font-size: 1rem;
  transition: all 0.3s ease;
  
  &:focus {
    outline: none;
    border-color: #3b82f6;
    box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
  }
`;

const TextArea = styled.textarea`
  padding: 0.75rem;
  border: 2px solid #e5e7eb;
  border-radius: 6px;
  font-size: 1rem;
  resize: vertical;
  min-height: 80px;
  font-family: inherit;
  transition: all 0.3s ease;
  
  &:focus {
    outline: none;
    border-color: #3b82f6;
    box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
  }
`;

const QuickActions = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1rem;
  margin-bottom: 2rem;
`;

const ActionCard = styled.div`
  background: white;
  padding: 1.5rem;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  border: 2px solid ${props => props.color || '#e5e7eb'};
  text-align: center;
  cursor: pointer;
  transition: all 0.3s ease;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  }
  
  h3 {
    color: ${props => props.color || '#374151'};
    margin: 0.5rem 0;
    font-size: 1.1rem;
  }
  
  p {
    color: #6b7280;
    margin: 0;
    font-size: 0.9rem;
  }
`;

const WelcomeMessage = styled.div`
  background: linear-gradient(135deg, rgba(168, 85, 247, 0.1) 0%, rgba(59, 130, 246, 0.1) 100%);
  padding: 1.5rem;
  border-radius: 12px;
  border: 1px solid rgba(168, 85, 247, 0.2);
  margin-bottom: 2rem;
  text-align: center;
  
  h2 {
    color: #1e3a8a;
    margin: 0 0 0.5rem 0;
  }
  
  p {
    color: #64748b;
    margin: 0;
  }
`;

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1.5rem;
  margin-bottom: 2rem;
`;

const StatCard = styled.div`
  background: white;
  padding: 1.5rem;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  text-align: center;
  border-left: 4px solid ${props => props.color || '#3b82f6'};
  
  .stat-number {
    font-size: 2rem;
    font-weight: 700;
    color: ${props => props.color || '#3b82f6'};
    margin: 0;
  }
  
  .stat-label {
    color: #6b7280;
    font-size: 0.9rem;
    margin: 0.5rem 0 0 0;
  }
  
  .stat-change {
    font-size: 0.8rem;
    color: #059669;
    margin-top: 0.25rem;
  }
`;

const RecentActivity = styled.div`
  background: white;
  border-radius: 12px;
  padding: 1.5rem;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  margin-bottom: 2rem;
  
  h3 {
    color: #1e3a8a;
    margin-bottom: 1rem;
    font-size: 1.2rem;
  }
`;

const ActivityItem = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1rem;
  border-radius: 8px;
  background: rgba(59, 130, 246, 0.05);
  margin-bottom: 0.5rem;
  
  .activity-icon {
    width: 40px;
    height: 40px;
    border-radius: 50%;
    background: ${props => props.iconColor || '#3b82f6'};
    display: flex;
    align-items: center;
    justify-content: center;
    color: white;
  }
  
  .activity-content {
    flex: 1;
    
    .activity-title {
      font-weight: 500;
      color: #1f2937;
      margin: 0 0 0.25rem 0;
    }
    
    .activity-time {
      color: #6b7280;
      font-size: 0.8rem;
      margin: 0;
    }
  }
`;

const HealthTips = styled.div`
  background: linear-gradient(135deg, #059669 0%, #047857 100%);
  color: white;
  padding: 1.5rem;
  border-radius: 12px;
  margin-bottom: 2rem;
  
  h3 {
    margin: 0 0 1rem 0;
    font-size: 1.2rem;
  }
  
  .tip {
    background: rgba(255, 255, 255, 0.1);
    padding: 1rem;
    border-radius: 8px;
    margin-bottom: 0.5rem;
    
    &:last-child {
      margin-bottom: 0;
    }
  }
`;

const PatientDashboard = () => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const [editMode, setEditMode] = useState(false);
  const [profileData, setProfileData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    dateOfBirth: '',
    address: '',
    emergencyContact: '',
    medicalHistory: '',
    allergies: '',
    currentMedications: ''
  });

  useEffect(() => {
    if (user && user.profile) {
      setProfileData({
        firstName: user.profile.firstName || '',
        lastName: user.profile.lastName || '',
        email: user.email || '',
        phone: user.profile.phone || '',
        dateOfBirth: user.profile.dateOfBirth || '',
        address: user.profile.address || '',
        emergencyContact: user.profile.emergencyContact || '',
        medicalHistory: user.profile.medicalHistory || '',
        allergies: user.profile.allergies || '',
        currentMedications: user.profile.currentMedications || ''
      });
    }
  }, [user]);

  const handleEdit = () => {
    setEditMode(true);
  };

  const handleCancel = () => {
    setEditMode(false);
    // Reset to original data
    if (user && user.profile) {
      setProfileData({
        firstName: user.profile.firstName || '',
        lastName: user.profile.lastName || '',
        email: user.email || '',
        phone: user.profile.phone || '',
        dateOfBirth: user.profile.dateOfBirth || '',
        address: user.profile.address || '',
        emergencyContact: user.profile.emergencyContact || '',
        medicalHistory: user.profile.medicalHistory || '',
        allergies: user.profile.allergies || '',
        currentMedications: user.profile.currentMedications || ''
      });
    }
  };

  const handleSave = () => {
    // Update user profile in localStorage for demo
    const registeredClients = JSON.parse(localStorage.getItem('registeredClients') || '[]');
    const updatedClients = registeredClients.map(client => {
      if (client.user.id === user.id) {
        return {
          ...client,
          user: {
            ...client.user,
            profile: {
              ...client.user.profile,
              ...profileData
            }
          }
        };
      }
      return client;
    });
    
    localStorage.setItem('registeredClients', JSON.stringify(updatedClients));
    localStorage.setItem('demoUser', JSON.stringify({
      ...user,
      profile: {
        ...user.profile,
        ...profileData
      }
    }));
    
    setEditMode(false);
    toast.success('Profile updated successfully!');
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProfileData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  if (!user) {
    return (
      <Layout>
        <DashboardContainer>
          <WelcomeMessage>
            <h2>Please log in to access your dashboard</h2>
            <p>You need to be logged in to view your patient dashboard.</p>
          </WelcomeMessage>
        </DashboardContainer>
      </Layout>
    );
  }

  return (
    <Layout>
      <DashboardContainer>
        <Header>
          <h1>Welcome, {user.name || 'Patient'}!</h1>
          <p>Manage your health profile and appointments</p>
        </Header>

        <Card>
          <QuickActions>
            <ActionCard color="#3b82f6" onClick={() => navigate('/appointment')}>
              <FiCalendar size={32} color="#3b82f6" />
              <h3>Book Appointment</h3>
              <p>Schedule a new appointment</p>
            </ActionCard>
            
            <ActionCard color="#059669" onClick={() => navigate('/services')}>
              <FiFileText size={32} color="#059669" />
              <h3>Our Services</h3>
              <p>View available services</p>
            </ActionCard>
            
            <ActionCard color="#a855f7" onClick={() => navigate('/filing')}>
              <FiFileText size={32} color="#a855f7" />
              <h3>E-Filing</h3>
              <p>Upload documents</p>
            </ActionCard>
            
            <ActionCard color="#dc2626" onClick={() => navigate('/contact')}>
              <FiPhone size={32} color="#dc2626" />
              <h3>Contact Us</h3>
              <p>Get in touch</p>
            </ActionCard>
          </QuickActions>
        </Card>

        {/* Health Statistics */}
        <StatsGrid>
          <StatCard color="#3b82f6">
            <div className="stat-number">3</div>
            <div className="stat-label">Upcoming Appointments</div>
            <div className="stat-change">+1 this month</div>
          </StatCard>
          
          <StatCard color="#059669">
            <div className="stat-number">12</div>
            <div className="stat-label">Total Visits</div>
            <div className="stat-change">+2 this month</div>
          </StatCard>
          
          <StatCard color="#a855f7">
            <div className="stat-number">5</div>
            <div className="stat-label">Documents Filed</div>
            <div className="stat-change">+1 this week</div>
          </StatCard>
          
          <StatCard color="#dc2626">
            <div className="stat-number">98%</div>
            <div className="stat-label">Health Score</div>
            <div className="stat-change">Excellent</div>
          </StatCard>
        </StatsGrid>

        {/* Recent Activity */}
        <RecentActivity>
          <h3><FiFileText style={{ display: 'inline', marginRight: '0.5rem' }} />Recent Activity</h3>
          
          <ActivityItem iconColor="#3b82f6">
            <div className="activity-icon">
              <FiCalendar />
            </div>
            <div className="activity-content">
              <div className="activity-title">Appointment booked with Dr. Smith</div>
              <div className="activity-time">2 days ago</div>
            </div>
          </ActivityItem>
          
          <ActivityItem iconColor="#059669">
            <div className="activity-icon">
              <FiFileText />
            </div>
            <div className="activity-content">
              <div className="activity-title">Lab results uploaded</div>
              <div className="activity-time">5 days ago</div>
            </div>
          </ActivityItem>
          
          <ActivityItem iconColor="#a855f7">
            <div className="activity-icon">
              <FiUser />
            </div>
            <div className="activity-content">
              <div className="activity-title">Profile updated</div>
              <div className="activity-time">1 week ago</div>
            </div>
          </ActivityItem>
        </RecentActivity>

        {/* Health Tips */}
        <HealthTips>
          <h3>💡 Health Tips for You</h3>
          <div className="tip">
            <strong>Stay Hydrated:</strong> Drink at least 8 glasses of water daily to maintain optimal health.
          </div>
          <div className="tip">
            <strong>Regular Exercise:</strong> Aim for at least 30 minutes of moderate exercise 5 times per week.
          </div>
          <div className="tip">
            <strong>Preventive Care:</strong> Don't forget your annual check-up and recommended screenings.
          </div>
        </HealthTips>

        <DashboardGrid>
          <ProfileCard>
            <CardTitle>
              Your Profile
              <div>
                {!editMode ? (
                  <EditButton onClick={handleEdit}>
                    <FiEdit3 />
                    Edit Profile
                  </EditButton>
                ) : (
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <EditButton variant="save" onClick={handleSave}>
                      <FiSave />
                      Save
                    </EditButton>
                    <EditButton variant="cancel" onClick={handleCancel}>
                      <FiX />
                      Cancel
                    </EditButton>
                  </div>
                )}
              </div>
            </CardTitle>

            <ProfileSection>
              <SectionTitle>
                <FiUser />
                Personal Information
              </SectionTitle>
              
              <ProfileRow>
                <ProfileField>
                  <Label>First Name</Label>
                  {editMode ? (
                    <Input
                      type="text"
                      name="firstName"
                      value={profileData.firstName}
                      onChange={handleChange}
                    />
                  ) : (
                    <Value>{profileData.firstName || 'Not provided'}</Value>
                  )}
                </ProfileField>
                
                <ProfileField>
                  <Label>Last Name</Label>
                  {editMode ? (
                    <Input
                      type="text"
                      name="lastName"
                      value={profileData.lastName}
                      onChange={handleChange}
                    />
                  ) : (
                    <Value>{profileData.lastName || 'Not provided'}</Value>
                  )}
                </ProfileField>
              </ProfileRow>
              
              <ProfileRow>
                <ProfileField>
                  <Label>Date of Birth</Label>
                  {editMode ? (
                    <Input
                      type="date"
                      name="dateOfBirth"
                      value={profileData.dateOfBirth}
                      onChange={handleChange}
                    />
                  ) : (
                    <Value>{profileData.dateOfBirth || 'Not provided'}</Value>
                  )}
                </ProfileField>
                
                <ProfileField>
                  <Label>Phone Number</Label>
                  {editMode ? (
                    <Input
                      type="tel"
                      name="phone"
                      value={profileData.phone}
                      onChange={handleChange}
                    />
                  ) : (
                    <Value>{profileData.phone || 'Not provided'}</Value>
                  )}
                </ProfileField>
              </ProfileRow>
            </ProfileSection>

            <ProfileSection>
              <SectionTitle>
                <FiMail />
                Contact Information
              </SectionTitle>
              
              <ProfileField>
                <Label>Email Address</Label>
                <Value>{profileData.email || 'Not provided'}</Value>
              </ProfileField>
              
              <ProfileField style={{ marginTop: '1rem' }}>
                <Label>Address</Label>
                {editMode ? (
                  <Input
                    type="text"
                    name="address"
                    value={profileData.address}
                    onChange={handleChange}
                  />
                ) : (
                  <Value>{profileData.address || 'Not provided'}</Value>
                )}
              </ProfileField>
              
              <ProfileField style={{ marginTop: '1rem' }}>
                <Label>Emergency Contact</Label>
                {editMode ? (
                  <Input
                    type="text"
                    name="emergencyContact"
                    value={profileData.emergencyContact}
                    onChange={handleChange}
                  />
                ) : (
                  <Value>{profileData.emergencyContact || 'Not provided'}</Value>
                )}
              </ProfileField>
            </ProfileSection>
          </ProfileCard>

          <ProfileCard>
            <CardTitle>
              Medical Information
            </CardTitle>

            <ProfileSection>
              <SectionTitle>
                <FiFileText />
                Medical History
              </SectionTitle>
              
              <ProfileField>
                <Label>Medical History</Label>
                {editMode ? (
                  <TextArea
                    name="medicalHistory"
                    value={profileData.medicalHistory}
                    onChange={handleChange}
                    placeholder="Previous surgeries, chronic conditions, major illnesses..."
                  />
                ) : (
                  <Value>{profileData.medicalHistory || 'No medical history provided'}</Value>
                )}
              </ProfileField>
            </ProfileSection>

            <ProfileSection>
              <SectionTitle>
                <FiAlertCircle />
                Allergies & Medications
              </SectionTitle>
              
              <ProfileField>
                <Label>Allergies</Label>
                {editMode ? (
                  <Input
                    type="text"
                    name="allergies"
                    value={profileData.allergies}
                    onChange={handleChange}
                    placeholder="Drug allergies, food allergies..."
                  />
                ) : (
                  <Value>{profileData.allergies || 'No known allergies'}</Value>
                )}
              </ProfileField>
              
              <ProfileField style={{ marginTop: '1rem' }}>
                <Label>Current Medications</Label>
                {editMode ? (
                  <Input
                    type="text"
                    name="currentMedications"
                    value={profileData.currentMedications}
                    onChange={handleChange}
                    placeholder="List current medications..."
                  />
                ) : (
                  <Value>{profileData.currentMedications || 'No current medications'}</Value>
                )}
              </ProfileField>
            </ProfileSection>
          </ProfileCard>
        </DashboardGrid>
      </DashboardContainer>
    </Layout>
  );
};

export default PatientDashboard;