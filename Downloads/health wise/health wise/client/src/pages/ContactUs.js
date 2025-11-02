import React, { useState } from 'react';
import styled from 'styled-components';
import Layout from '../components/Layout';
import { toast } from 'react-toastify';

const ContactContainer = styled.div`
  min-height: 100vh;
  padding: 2rem;
  background: linear-gradient(135deg, #1e3c72 0%, #2a5298 100%);
  color: white;
`;

const ContactContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem;
`;

const ContactHeader = styled.div`
  text-align: center;
  margin-bottom: 3rem;
  
  h1 {
    font-size: 2.5rem;
    margin-bottom: 1rem;
    background: linear-gradient(135deg, #fff 0%, #a855f7 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
  }
`;

const ContactGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
  margin-bottom: 3rem;
`;

const ContactCard = styled.div`
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  padding: 2rem;
  border-radius: 15px;
  border: 1px solid rgba(255, 255, 255, 0.2);
  
  h3 {
    color: #a855f7;
    margin-bottom: 1rem;
    font-size: 1.3rem;
  }
  
  p {
    margin: 0.5rem 0;
    line-height: 1.6;
  }
`;

const ContactForm = styled.form`
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  padding: 2rem;
  border-radius: 15px;
  border: 1px solid rgba(255, 255, 255, 0.2);
  max-width: 600px;
  margin: 0 auto;
`;

const FormGroup = styled.div`
  margin-bottom: 1.5rem;
  
  label {
    display: block;
    margin-bottom: 0.5rem;
    color: #a855f7;
    font-weight: 500;
  }
  
  input, textarea {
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
  }
  
  textarea {
    min-height: 120px;
    resize: vertical;
  }
`;

const SubmitButton = styled.button`
  background: linear-gradient(135deg, #a855f7 0%, #3b82f6 100%);
  color: white;
  border: none;
  padding: 0.75rem 2rem;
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

const ContactUs = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
    preferredContact: 'email'
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.name || !formData.email || !formData.message) {
      toast.error('Please fill in all required fields');
      return;
    }
    
    setIsSubmitting(true);
    
    // Simulate form submission
    setTimeout(() => {
      toast.success('Thank you for contacting HealthWise Clinic! We will get back to you within 24 hours.');
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: '',
        preferredContact: 'email'
      });
      setIsSubmitting(false);
    }, 1000);
  };

  return (
    <Layout>
      <ContactContainer>
        <ContactContent>
          <ContactHeader>
            <h1>Contact Healthwise Clinic</h1>
            <p>Get in touch with us for any questions or to schedule an appointment</p>
          </ContactHeader>
          
          <ContactGrid>
            <ContactCard>
              <h3>📍 Our Location</h3>
              <p><strong>HealthWise Medical Center</strong></p>
              <p>1247 Wellness Boulevard</p>
              <p>Suite 300, Medical Plaza</p>
              <p>Health City, CA 90210</p>
              <p><strong>Parking:</strong> Free patient parking</p>
              <p><strong>Accessibility:</strong> Wheelchair accessible</p>
            </ContactCard>
            
            <ContactCard>
              <h3>📞 Contact Numbers</h3>
              <p><strong>Main Reception:</strong> (555) 123-4567</p>
              <p><strong>Appointments:</strong> (555) 123-BOOK</p>
              <p><strong>Emergency Line:</strong> (555) 911-CARE</p>
              <p><strong>Pharmacy:</strong> (555) 123-MEDS</p>
              <p><strong>Billing:</strong> (555) 123-BILL</p>
            </ContactCard>
            
            <ContactCard>
              <h3>📧 Email Services</h3>
              <p><strong>General:</strong> info@healthwise.clinic</p>
              <p><strong>Appointments:</strong> appointments@healthwise.clinic</p>
              <p><strong>Records:</strong> records@healthwise.clinic</p>
              <p><strong>Billing:</strong> billing@healthwise.clinic</p>
              <p><strong>Emergency:</strong> emergency@healthwise.clinic</p>
            </ContactCard>
            
            <ContactCard>
              <h3>🕒 Operating Hours</h3>
              <p><strong>Monday - Friday:</strong> 7:00 AM - 8:00 PM</p>
              <p><strong>Saturday:</strong> 8:00 AM - 4:00 PM</p>
              <p><strong>Sunday:</strong> 10:00 AM - 2:00 PM (Urgent Care)</p>
              <p><strong>Emergency:</strong> 24/7 Available</p>
            </ContactCard>
            
            <ContactCard>
              <h3>🏥 Departments</h3>
              <p>• General Medicine</p>
              <p>• Family Practice</p>
              <p>• Pediatrics</p>
              <p>• Cardiology</p>
              <p>• Orthopedics</p>
              <p>• Mental Health</p>
            </ContactCard>
            
            <ContactCard>
              <h3>💳 Insurance Accepted</h3>
              <p>• Blue Cross Blue Shield</p>
              <p>• Aetna & Cigna</p>
              <p>• Medicare & Medicaid</p>
              <p>• UnitedHealth</p>
              <p>• Payment Plans Available</p>
            </ContactCard>
          </ContactGrid>
          
          <ContactForm onSubmit={handleSubmit}>
            <h3 style={{ textAlign: 'center', marginBottom: '1.5rem', color: '#a855f7' }}>
              Send us a Message
            </h3>
            
            <FormGroup>
              <label>Full Name *</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter your full name"
                required
              />
            </FormGroup>
            
            <FormGroup>
              <label>Email Address *</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email address"
                required
              />
            </FormGroup>
            
            <FormGroup>
              <label>Phone Number</label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="Enter your phone number"
              />
            </FormGroup>
            
            <FormGroup>
              <label>Subject</label>
              <input
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                placeholder="What is this regarding?"
              />
            </FormGroup>
            
            <FormGroup>
              <label>Preferred Contact Method</label>
              <select
                name="preferredContact"
                value={formData.preferredContact}
                onChange={handleChange}
                style={{
                  width: '100%',
                  padding: '0.75rem',
                  border: '1px solid rgba(255, 255, 255, 0.3)',
                  borderRadius: '8px',
                  background: 'rgba(255, 255, 255, 0.1)',
                  color: 'white',
                  fontSize: '1rem'
                }}
              >
                <option value="email" style={{ background: '#1e3c72', color: 'white' }}>Email</option>
                <option value="phone" style={{ background: '#1e3c72', color: 'white' }}>Phone Call</option>
                <option value="text" style={{ background: '#1e3c72', color: 'white' }}>Text Message</option>
              </select>
            </FormGroup>
            
            <FormGroup>
              <label>Message *</label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Please describe your inquiry, symptoms, or reason for contacting us..."
                required
              ></textarea>
            </FormGroup>
            
            <SubmitButton type="submit" disabled={isSubmitting}>
              {isSubmitting ? 'Sending Message...' : 'Send Message'}
            </SubmitButton>
          </ContactForm>
        </ContactContent>
      </ContactContainer>
    </Layout>
  );
};

export default ContactUs;