import React, { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import { FiUser, FiMail, FiPhone, FiCalendar, FiMapPin, FiUsers, FiFileText, FiAlertCircle, FiHeart } from 'react-icons/fi';
import { AuthContext } from '../context/AuthContext';
import Layout from '../components/Layout';
import { toast } from 'react-toastify';

const RegisterContainer = styled.div`
  max-width: 800px;
  margin: 2rem auto;
  padding: 0 1rem;
`;

const RegisterCard = styled.div`
  background: white;
  border-radius: 15px;
  padding: 2.5rem;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
  border: 2px solid rgba(168, 85, 247, 0.1);
`;

const Title = styled.h1`
  text-align: center;
  margin-bottom: 0.5rem;
  color: #1e3a8a;
  font-size: 2.5rem;
  font-weight: 700;
`;

const Subtitle = styled.p`
  text-align: center;
  margin-bottom: 2rem;
  color: #64748b;
  font-size: 1.1rem;
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`;

const FormSection = styled.div`
  background: rgba(59, 130, 246, 0.05);
  padding: 1.5rem;
  border-radius: 12px;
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

const FormRow = styled.div`
  display: grid;
  grid-template-columns: ${props => props.columns || '1fr 1fr'};
  gap: 1rem;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const FormGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`;

const Label = styled.label`
  font-weight: 500;
  color: #374151;
  font-size: 0.95rem;
`;

const InputWrapper = styled.div`
  position: relative;
  display: flex;
  align-items: center;
`;

const Input = styled.input`
  width: 100%;
  padding: 0.875rem 1rem;
  padding-left: ${props => props.hasIcon ? '2.75rem' : '1rem'};
  border: 2px solid #e5e7eb;
  border-radius: 8px;
  font-size: 1rem;
  transition: all 0.3s ease;
  
  &:focus {
    outline: none;
    border-color: #3b82f6;
    box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
  }
  
  &:invalid {
    border-color: #ef4444;
  }
`;

const TextArea = styled.textarea`
  width: 100%;
  padding: 0.875rem 1rem;
  border: 2px solid #e5e7eb;
  border-radius: 8px;
  font-size: 1rem;
  resize: vertical;
  min-height: 100px;
  font-family: inherit;
  transition: all 0.3s ease;
  
  &:focus {
    outline: none;
    border-color: #3b82f6;
    box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
  }
`;

const Icon = styled.div`
  position: absolute;
  left: 0.875rem;
  color: #9ca3af;
  pointer-events: none;
`;

const Button = styled.button`
  background: linear-gradient(135deg, #3b82f6 0%, #1e3a8a 50%, #a855f7 100%);
  color: white;
  border: none;
  padding: 1rem 2rem;
  border-radius: 8px;
  font-size: 1.1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  margin-top: 1rem;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 5px 15px rgba(59, 130, 246, 0.4);
  }
  
  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
    transform: none;
  }
`;

const LoginLink = styled.div`
  text-align: center;
  margin-top: 1.5rem;
  color: #64748b;
  
  a {
    color: #3b82f6;
    text-decoration: none;
    font-weight: 500;
    
    &:hover {
      color: #1e3a8a;
    }
  }
`;

const ErrorText = styled.div`
  color: #ef4444;
  font-size: 0.875rem;
  margin-top: 0.25rem;
`;

const Register = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: '',
    phone: '',
    dateOfBirth: '',
    address: '',
    emergencyContact: '',
    medicalHistory: '',
    allergies: '',
    currentMedications: ''
  });
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  
  const { register } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.firstName.trim()) newErrors.firstName = 'First name is required';
    if (!formData.lastName.trim()) newErrors.lastName = 'Last name is required';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Email is invalid';
    if (!formData.password) newErrors.password = 'Password is required';
    if (formData.password.length < 6) newErrors.password = 'Password must be at least 6 characters';
    if (formData.password !== formData.confirmPassword) newErrors.confirmPassword = 'Passwords do not match';
    if (!formData.phone.trim()) newErrors.phone = 'Phone number is required';
    if (!formData.dateOfBirth) newErrors.dateOfBirth = 'Date of birth is required';
    if (!formData.address.trim()) newErrors.address = 'Address is required';
    if (!formData.emergencyContact.trim()) newErrors.emergencyContact = 'Emergency contact is required';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      toast.error('Please fill in all required fields correctly');
      return;
    }
    
    setLoading(true);
    
    try {
      const result = await register(formData);
      
      if (result.success) {
        toast.success('Registration successful! Welcome to HealthWise Clinic!');
        navigate('/dashboard');
      } else {
        toast.error(result.error || 'Registration failed');
      }
    } catch (error) {
      toast.error('Registration failed. Please try again.');
      console.error('Registration error:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout>
      <RegisterContainer>
        <RegisterCard>
          <Title>Join HealthWise Clinic</Title>
          <Subtitle>Create your patient account to book appointments and manage your health</Subtitle>
          
          <Form onSubmit={handleSubmit}>
            {/* Personal Information */}
            <FormSection>
              <SectionTitle>
                <FiUser />
                Personal Information
              </SectionTitle>
              
              <FormRow>
                <FormGroup>
                  <Label>First Name *</Label>
                  <InputWrapper>
                    <Icon><FiUser /></Icon>
                    <Input
                      type="text"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleChange}
                      hasIcon
                      required
                    />
                  </InputWrapper>
                  {errors.firstName && <ErrorText>{errors.firstName}</ErrorText>}
                </FormGroup>
                
                <FormGroup>
                  <Label>Last Name *</Label>
                  <InputWrapper>
                    <Icon><FiUser /></Icon>
                    <Input
                      type="text"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleChange}
                      hasIcon
                      required
                    />
                  </InputWrapper>
                  {errors.lastName && <ErrorText>{errors.lastName}</ErrorText>}
                </FormGroup>
              </FormRow>
              
              <FormRow>
                <FormGroup>
                  <Label>Date of Birth *</Label>
                  <InputWrapper>
                    <Icon><FiCalendar /></Icon>
                    <Input
                      type="date"
                      name="dateOfBirth"
                      value={formData.dateOfBirth}
                      onChange={handleChange}
                      hasIcon
                      required
                    />
                  </InputWrapper>
                  {errors.dateOfBirth && <ErrorText>{errors.dateOfBirth}</ErrorText>}
                </FormGroup>
                
                <FormGroup>
                  <Label>Phone Number *</Label>
                  <InputWrapper>
                    <Icon><FiPhone /></Icon>
                    <Input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+1 (555) 123-4567"
                      hasIcon
                      required
                    />
                  </InputWrapper>
                  {errors.phone && <ErrorText>{errors.phone}</ErrorText>}
                </FormGroup>
              </FormRow>
            </FormSection>

            {/* Contact Information */}
            <FormSection>
              <SectionTitle>
                <FiMail />
                Contact & Account Information
              </SectionTitle>
              
              <FormGroup>
                <Label>Email Address *</Label>
                <InputWrapper>
                  <Icon><FiMail /></Icon>
                  <Input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="your.email@example.com"
                    hasIcon
                    required
                  />
                </InputWrapper>
                {errors.email && <ErrorText>{errors.email}</ErrorText>}
              </FormGroup>
              
              <FormRow>
                <FormGroup>
                  <Label>Password *</Label>
                  <Input
                    type="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Minimum 6 characters"
                    required
                  />
                  {errors.password && <ErrorText>{errors.password}</ErrorText>}
                </FormGroup>
                
                <FormGroup>
                  <Label>Confirm Password *</Label>
                  <Input
                    type="password"
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    placeholder="Re-enter password"
                    required
                  />
                  {errors.confirmPassword && <ErrorText>{errors.confirmPassword}</ErrorText>}
                </FormGroup>
              </FormRow>
              
              <FormGroup>
                <Label>Address *</Label>
                <InputWrapper>
                  <Icon><FiMapPin /></Icon>
                  <Input
                    type="text"
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    placeholder="123 Main St, City, State, ZIP"
                    hasIcon
                    required
                  />
                </InputWrapper>
                {errors.address && <ErrorText>{errors.address}</ErrorText>}
              </FormGroup>
              
              <FormGroup>
                <Label>Emergency Contact *</Label>
                <InputWrapper>
                  <Icon><FiUsers /></Icon>
                  <Input
                    type="text"
                    name="emergencyContact"
                    value={formData.emergencyContact}
                    onChange={handleChange}
                    placeholder="Name and phone number"
                    hasIcon
                    required
                  />
                </InputWrapper>
                {errors.emergencyContact && <ErrorText>{errors.emergencyContact}</ErrorText>}
              </FormGroup>
            </FormSection>

            {/* Medical Information */}
            <FormSection>
              <SectionTitle>
                <FiFileText />
                Medical Information (Optional)
              </SectionTitle>
              
              <FormGroup>
                <Label>Medical History</Label>
                <TextArea
                  name="medicalHistory"
                  value={formData.medicalHistory}
                  onChange={handleChange}
                  placeholder="Previous surgeries, chronic conditions, major illnesses..."
                />
              </FormGroup>
              
              <FormGroup>
                <Label>Allergies</Label>
                <InputWrapper>
                  <Icon><FiAlertCircle /></Icon>
                  <Input
                    type="text"
                    name="allergies"
                    value={formData.allergies}
                    onChange={handleChange}
                    placeholder="Drug allergies, food allergies, environmental allergies..."
                    hasIcon
                  />
                </InputWrapper>
              </FormGroup>
              
              <FormGroup>
                <Label>Current Medications</Label>
                <InputWrapper>
                  <Icon><FiHeart /></Icon>
                  <Input
                    type="text"
                    name="currentMedications"
                    value={formData.currentMedications}
                    onChange={handleChange}
                    placeholder="List current medications and dosages..."
                    hasIcon
                  />
                </InputWrapper>
              </FormGroup>
            </FormSection>

            <Button type="submit" disabled={loading}>
              {loading ? 'Creating Account...' : 'Create Patient Account'}
            </Button>
          </Form>
          
          <LoginLink>
            Already have an account? <Link to="/login">Sign in here</Link>
          </LoginLink>
        </RegisterCard>
      </RegisterContainer>
    </Layout>
  );
};

export default Register;