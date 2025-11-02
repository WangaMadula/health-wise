import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import Layout from '../components/Layout';
import SuperSaaSService from '../services/supersaas';
import { toast } from 'react-toastify';

const AppointmentContainer = styled.div`
  min-height: 100vh;
  padding: 2rem;
  background: linear-gradient(135deg, #1e3c72 0%, #2a5298 100%);
  color: white;
`;

const AppointmentContent = styled.div`
  max-width: 800px;
  margin: 0 auto;
  padding: 2rem;
`;

const AppointmentHeader = styled.div`
  text-align: center;
  margin-bottom: 2rem;
  
  h1 {
    font-size: 2.5rem;
    margin-bottom: 1rem;
    background: linear-gradient(135deg, #fff 0%, #a855f7 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
  }
`;

const AppointmentForm = styled.form`
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  padding: 2rem;
  border-radius: 15px;
  border: 1px solid rgba(255, 255, 255, 0.2);
`;

const FormGroup = styled.div`
  margin-bottom: 1.5rem;
  
  label {
    display: block;
    margin-bottom: 0.5rem;
    color: #a855f7;
    font-weight: 500;
  }
  
  input, select, textarea {
    width: 100%;
    padding: 0.75rem;
    border: 1px solid rgba(255, 255, 255, 0.3);
    border-radius: 8px;
    background: rgba(255, 255, 255, 0.1);
    color: white;
    font-size: 1rem;
    
    &::placeholder {
      color: rgba(255, 255, 255, 0.7);
    }
    
    &:focus {
      outline: none;
      border-color: #a855f7;
      box-shadow: 0 0 0 3px rgba(168, 85, 247, 0.1);
    }
    
    option {
      background: #1e3c72;
      color: white;
    }
  }
  
  textarea {
    min-height: 100px;
    resize: vertical;
  }
`;

const FormRow = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1rem;
`;

const ServiceCard = styled.div`
  background: rgba(255, 255, 255, 0.1);
  padding: 1rem;
  border-radius: 10px;
  margin-bottom: 1rem;
  cursor: pointer;
  border: 2px solid ${props => props.selected ? '#a855f7' : 'transparent'};
  transition: all 0.3s ease;
  
  &:hover {
    border-color: #a855f7;
    transform: translateY(-2px);
  }
  
  h4 {
    color: #a855f7;
    margin-bottom: 0.5rem;
  }
  
  p {
    font-size: 0.9rem;
    opacity: 0.9;
    margin: 0;
  }
  
  .price {
    font-weight: bold;
    color: #fff;
    margin-top: 0.5rem;
  }
`;

const PaymentSection = styled.div`
  background: rgba(168, 85, 247, 0.1);
  padding: 1.5rem;
  border-radius: 10px;
  margin-bottom: 1.5rem;
  
  h3 {
    color: #a855f7;
    margin-bottom: 1rem;
  }
`;

const SubmitButton = styled.button`
  background: linear-gradient(135deg, #a855f7 0%, #3b82f6 100%);
  color: white;
  border: none;
  padding: 1rem 2rem;
  border-radius: 8px;
  font-size: 1rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
  width: 100%;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 5px 15px rgba(168, 85, 247, 0.4);
  }
`;

const Appointment = () => {
  const [selectedService, setSelectedService] = useState('');
  const [formData, setFormData] = useState({
    doctorId: '',
    appointmentDate: '',
    appointmentTime: '',
    reason: '',
    paymentMethod: 'cash'
  });
  const [availableSlots, setAvailableSlots] = useState([]);
  const [loadingSlots, setLoadingSlots] = useState(false);

  const services = [
    {
      id: 'general',
      name: 'General Consultation',
      description: 'Regular check-up and consultation with a general practitioner',
      price: 250
    },
    {
      id: 'specialist',
      name: 'Specialist Consultation',
      description: 'Consultation with a medical specialist',
      price: 450
    },
    {
      id: 'checkup',
      name: 'Medical Check-up',
      description: 'Comprehensive health screening and medical examination',
      price: 350
    },
    {
      id: 'vaccination',
      name: 'Vaccination',
      description: 'Immunization and vaccination services',
      price: 150
    },
    {
      id: 'lab',
      name: 'Laboratory Tests',
      description: 'Blood tests, urine analysis, and other laboratory services',
      price: 200
    },
    {
      id: 'emergency',
      name: 'Emergency Care',
      description: 'Urgent medical care and emergency treatment',
      price: 500
    }
  ];

  const doctors = [
    { id: '1', name: 'Dr. Sarah Johnson', specialization: 'General Practitioner' },
    { id: '2', name: 'Dr. Michael Chen', specialization: 'Cardiologist' },
    { id: '3', name: 'Dr. Emily Davis', specialization: 'Pediatrician' },
    { id: '4', name: 'Dr. James Wilson', specialization: 'Orthopedic Surgeon' }
  ];

  const timeSlots = [
    '09:00', '09:30', '10:00', '10:30', '11:00', '11:30',
    '14:00', '14:30', '15:00', '15:30', '16:00', '16:30'
  ];

  // Load available slots when date or doctor changes
  useEffect(() => {
    const loadAvailableSlots = async () => {
      if (formData.appointmentDate && formData.doctorId) {
        setLoadingSlots(true);
        try {
          const result = await SuperSaaSService.getAvailableSlots(
            '1', // schedule ID
            formData.appointmentDate,
            formData.doctorId
          );
          
          if (result.success) {
            setAvailableSlots(result.data);
            toast.info(`Found ${result.data.length} available time slots via SuperSaaS`);
          } else {
            toast.error('Failed to load available slots');
            setAvailableSlots([]);
          }
        } catch (error) {
          console.error('Error loading slots:', error);
          setAvailableSlots([]);
        } finally {
          setLoadingSlots(false);
        }
      } else {
        setAvailableSlots([]);
      }
    };

    loadAvailableSlots();
  }, [formData.appointmentDate, formData.doctorId]);

  const handleServiceSelect = (service) => {
    setSelectedService(service);
  };

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!selectedService) {
      toast.error('Please select a service');
      return;
    }
    
    if (!formData.doctorId || !formData.appointmentDate || !formData.appointmentTime) {
      toast.error('Please fill in all required fields');
      return;
    }
    
    const selectedServiceInfo = services.find(s => s.id === selectedService);
    const selectedDoctor = doctors.find(d => d.id === formData.doctorId);
    
    try {
      // Prepare SuperSaaS appointment data
      const supersaasData = {
        userId: 'demo-patient',
        slotId: `${formData.appointmentDate}_${formData.appointmentTime}`,
        doctorId: formData.doctorId,
        patientName: 'Demo Patient', // In real app, get from user context
        service: selectedServiceInfo.name,
        paymentAmount: selectedServiceInfo.price,
        reason: formData.reason,
        phone: '+1234567890', // Demo phone
        email: 'patient@demo.com', // Demo email
        startTime: `${formData.appointmentDate}T${formData.appointmentTime}:00`,
        endTime: `${formData.appointmentDate}T${formData.appointmentTime}:30` // 30min slots
      };
      
      toast.info('Processing appointment booking...');
      
      // Create appointment via SuperSaaS
      const appointmentResult = await SuperSaaSService.createAppointment(supersaasData);
      
      if (appointmentResult.success) {
        // Process payment
        const paymentResult = await SuperSaaSService.processPayment({
          amount: selectedServiceInfo.price,
          method: formData.paymentMethod,
          appointment_id: appointmentResult.data.id
        });
        
        if (paymentResult.success) {
          toast.success('🎉 Appointment booked successfully via SuperSaaS!');
          toast.info(`📅 ${selectedServiceInfo.name} with ${selectedDoctor.name}`);
          toast.info(`💰 Payment processed: R${selectedServiceInfo.price}`);
          
          // Reset form
          setSelectedService('');
          setFormData({
            doctorId: '',
            appointmentDate: '',
            appointmentTime: '',
            reason: '',
            paymentMethod: 'cash'
          });
        } else {
          toast.error('Payment processing failed: ' + paymentResult.error);
        }
      } else {
        toast.error('Appointment booking failed: ' + appointmentResult.error);
      }
    } catch (error) {
      console.error('Appointment booking error:', error);
      toast.error('An error occurred while booking the appointment');
    }
  };

  const selectedServiceInfo = services.find(s => s.id === selectedService);

  return (
    <Layout>
      <AppointmentContainer>
        <AppointmentContent>
          <AppointmentHeader>
            <h1>Book an Appointment</h1>
            <p>Schedule your visit with our medical professionals</p>
          </AppointmentHeader>
          
          <AppointmentForm onSubmit={handleSubmit}>
            <FormGroup>
              <label>Select Service *</label>
              <div>
                {services.map(service => (
                  <ServiceCard
                    key={service.id}
                    selected={selectedService === service.id}
                    onClick={() => handleServiceSelect(service.id)}
                  >
                    <h4>{service.name}</h4>
                    <p>{service.description}</p>
                    <div className="price">R {service.price}</div>
                  </ServiceCard>
                ))}
              </div>
            </FormGroup>

            <FormGroup>
              <label>Select Doctor *</label>
              <select
                name="doctorId"
                value={formData.doctorId}
                onChange={handleInputChange}
                required
              >
                <option value="">Choose a doctor</option>
                {doctors.map(doctor => (
                  <option key={doctor.id} value={doctor.id}>
                    {doctor.name} - {doctor.specialization}
                  </option>
                ))}
              </select>
            </FormGroup>

            <FormRow>
              <FormGroup>
                <label>Appointment Date *</label>
                <input
                  type="date"
                  name="appointmentDate"
                  value={formData.appointmentDate}
                  onChange={handleInputChange}
                  min={new Date().toISOString().split('T')[0]}
                  required
                />
              </FormGroup>
              <FormGroup>
                <label>
                  Appointment Time * 
                  {loadingSlots && <span style={{ fontSize: '12px', color: '#666' }}>(Loading via SuperSaaS...)</span>}
                </label>
                <select
                  name="appointmentTime"
                  value={formData.appointmentTime}
                  onChange={handleInputChange}
                  required
                  disabled={loadingSlots}
                >
                  <option value="">
                    {loadingSlots ? 'Loading available times...' : 'Select time'}
                  </option>
                  {(availableSlots.length > 0 ? availableSlots : timeSlots).map(time => (
                    <option key={time} value={time}>{time}</option>
                  ))}
                </select>
                {!loadingSlots && availableSlots.length > 0 && (
                  <div style={{ fontSize: '12px', color: '#28a745', marginTop: '5px' }}>
                    ✓ Showing {availableSlots.length} available slots via SuperSaaS API
                  </div>
                )}
              </FormGroup>
            </FormRow>

            <FormGroup>
              <label>Reason for Visit</label>
              <textarea
                name="reason"
                value={formData.reason}
                onChange={handleInputChange}
                placeholder="Briefly describe the reason for your visit..."
              />
            </FormGroup>

            {selectedServiceInfo && (
              <PaymentSection>
                <h3>Payment Information</h3>
                <p><strong>Service:</strong> {selectedServiceInfo.name}</p>
                <p><strong>Amount:</strong> R {selectedServiceInfo.price}</p>
                
                <FormGroup>
                  <label>Payment Method *</label>
                  <select
                    name="paymentMethod"
                    value={formData.paymentMethod}
                    onChange={handleInputChange}
                    required
                  >
                    <option value="cash">Cash</option>
                    <option value="card">Credit/Debit Card</option>
                    <option value="medical_aid">Medical Aid</option>
                    <option value="online">Online Payment</option>
                  </select>
                </FormGroup>
                
                <p style={{ fontSize: '0.9rem', opacity: 0.8, marginTop: '1rem' }}>
                  * This is a demonstration. No actual payment will be processed.
                </p>
              </PaymentSection>
            )}
            
            <SubmitButton type="submit">
              Book Appointment
            </SubmitButton>
          </AppointmentForm>
        </AppointmentContent>
      </AppointmentContainer>
    </Layout>
  );
};

export default Appointment;