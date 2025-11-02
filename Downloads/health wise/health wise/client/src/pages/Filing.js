import React, { useState, useContext } from 'react';
import styled from 'styled-components';
import { FiUpload, FiFile, FiX, FiCheck, FiUser, FiCalendar, FiPhone, FiMail } from 'react-icons/fi';
import Layout from '../components/Layout';
import { AuthContext } from '../context/AuthContext';
import { toast } from 'react-toastify';

const FilingContainer = styled.div`
  min-height: 100vh;
  padding: 2rem;
  background: linear-gradient(135deg, #1e3c72 0%, #2a5298 100%);
  color: white;
`;

const FilingContent = styled.div`
  max-width: 800px;
  margin: 0 auto;
  padding: 2rem;
`;

const FilingHeader = styled.div`
  text-align: center;
  margin-bottom: 2rem;
  
  h1 {
    font-size: 2.5rem;
    margin-bottom: 1rem;
    background: linear-gradient(135deg, #fff 0%, #a855f7 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
  }
  
  p {
    font-size: 1.1rem;
    opacity: 0.9;
    line-height: 1.6;
  }
`;

const FilingForm = styled.form`
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  padding: 2rem;
  border-radius: 15px;
  border: 1px solid rgba(255, 255, 255, 0.2);
`;

const FormSection = styled.div`
  margin-bottom: 2rem;
  
  h3 {
    color: #a855f7;
    margin-bottom: 1rem;
    font-size: 1.3rem;
    border-bottom: 2px solid rgba(168, 85, 247, 0.3);
    padding-bottom: 0.5rem;
  }
`;

const FormGroup = styled.div`
  margin-bottom: 1.5rem;
  
  label {
    display: block;
    margin-bottom: 0.5rem;
    color: #a855f7;
    font-weight: 500;
  }
  
  input, select {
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
`;

const FormRow = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1rem;
`;

const FileUploadSection = styled.div`
  border: 2px dashed rgba(168, 85, 247, 0.5);
  padding: 2rem;
  border-radius: 10px;
  text-align: center;
  margin-bottom: 1.5rem;
  transition: all 0.3s ease;
  
  &:hover {
    border-color: #a855f7;
    background: rgba(168, 85, 247, 0.05);
  }
  
  input[type="file"] {
    display: none;
  }
  
  label {
    cursor: pointer;
    color: #a855f7;
    font-weight: 500;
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
  
  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
    transform: none;
  }
`;

const Filing = () => {
  const { user } = useContext(AuthContext);
  const [formData, setFormData] = useState({
    firstName: user?.profile?.firstName || '',
    lastName: user?.profile?.lastName || '',
    idNumber: '',
    dateOfBirth: user?.profile?.dateOfBirth || '',
    email: user?.email || '',
    phone: user?.profile?.phone || '',
    address: user?.profile?.address || '',
    medicalAidName: '',
    medicalAidNumber: '',
    emergencyContactName: user?.profile?.emergencyContact?.split(' - ')[0] || '',
    emergencyContactPhone: user?.profile?.emergencyContact?.split(' - ')[1] || '',
    emergencyContactRelation: '',
    fileType: '',
    description: ''
  });
  
  const [files, setFiles] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleFileChange = (e) => {
    const newFiles = Array.from(e.target.files);
    const validFiles = newFiles.filter(file => {
      const validTypes = ['application/pdf', 'image/jpeg', 'image/png', 'image/jpg'];
      const maxSize = 10 * 1024 * 1024; // 10MB
      
      if (!validTypes.includes(file.type)) {
        toast.error(`${file.name} is not a valid file type. Please upload PDF, JPEG, or PNG files.`);
        return false;
      }
      
      if (file.size > maxSize) {
        toast.error(`${file.name} is too large. Maximum size is 10MB.`);
        return false;
      }
      
      return true;
    });
    
    setFiles([...files, ...validFiles]);
    
    if (validFiles.length > 0) {
      toast.success(`${validFiles.length} file(s) added successfully`);
    }
  };

  const removeFile = (index) => {
    const newFiles = files.filter((_, i) => i !== index);
    setFiles(newFiles);
    toast.info('File removed');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (files.length === 0) {
      toast.error('Please upload at least one file');
      return;
    }
    
    setIsSubmitting(true);
    setUploadProgress(0);
    
    // Simulate file upload progress
    const progressInterval = setInterval(() => {
      setUploadProgress(prev => {
        if (prev >= 90) {
          clearInterval(progressInterval);
          return prev;
        }
        return prev + 10;
      });
    }, 200);
    
    // Simulate API call
    setTimeout(() => {
      setUploadProgress(100);
      setTimeout(() => {
        // Store filed documents in localStorage for demo
        const filedDocuments = JSON.parse(localStorage.getItem('filedDocuments') || '[]');
        const newFiling = {
          id: Date.now(),
          userId: user?.id || 'demo-user',
          ...formData,
          files: files.map(file => ({
            name: file.name,
            size: file.size,
            type: file.type,
            uploadDate: new Date().toISOString()
          })),
          submissionDate: new Date().toISOString(),
          status: 'pending'
        };
        
        filedDocuments.push(newFiling);
        localStorage.setItem('filedDocuments', JSON.stringify(filedDocuments));
        
        toast.success('Documents filed successfully! Reference #' + newFiling.id);
        
        // Reset form
        setFormData({
          firstName: user?.profile?.firstName || '',
          lastName: user?.profile?.lastName || '',
          idNumber: '',
          dateOfBirth: user?.profile?.dateOfBirth || '',
          email: user?.email || '',
          phone: user?.profile?.phone || '',
          address: user?.profile?.address || '',
          medicalAidName: '',
          medicalAidNumber: '',
          emergencyContactName: user?.profile?.emergencyContact?.split(' - ')[0] || '',
          emergencyContactPhone: user?.profile?.emergencyContact?.split(' - ')[1] || '',
          emergencyContactRelation: '',
          fileType: '',
          description: ''
        });
        setFiles([]);
        setIsSubmitting(false);
        setUploadProgress(0);
      }, 500);
    }, 2000);
    alert('Filing submitted successfully! We will review your information and contact you soon.');
  };

  return (
    <Layout>
      <FilingContainer>
        <FilingContent>
          <FilingHeader>
            <h1>Patient Filing System</h1>
            <p>Please provide your personal and medical information to complete your patient registration with Healthwise Clinic.</p>
          </FilingHeader>
          
          <FilingForm onSubmit={handleSubmit}>
            <FormSection>
              <h3>Personal Information</h3>
              <FormRow>
                <FormGroup>
                  <label>First Name *</label>
                  <input
                    type="text"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleInputChange}
                    placeholder="Enter your first name"
                    required
                  />
                </FormGroup>
                <FormGroup>
                  <label>Last Name *</label>
                  <input
                    type="text"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleInputChange}
                    placeholder="Enter your last name"
                    required
                  />
                </FormGroup>
              </FormRow>
              
              <FormRow>
                <FormGroup>
                  <label>ID Number *</label>
                  <input
                    type="text"
                    name="idNumber"
                    value={formData.idNumber}
                    onChange={handleInputChange}
                    placeholder="Enter your ID number"
                    required
                  />
                </FormGroup>
                <FormGroup>
                  <label>Date of Birth *</label>
                  <input
                    type="date"
                    name="dateOfBirth"
                    value={formData.dateOfBirth}
                    onChange={handleInputChange}
                    required
                  />
                </FormGroup>
              </FormRow>
              
              <FormGroup>
                <label>Email Address *</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="Enter your email address"
                  required
                />
              </FormGroup>
              
              <FormGroup>
                <label>Phone Number *</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  placeholder="Enter your phone number"
                  required
                />
              </FormGroup>
              
              <FormGroup>
                <label>Address</label>
                <input
                  type="text"
                  name="address"
                  value={formData.address}
                  onChange={handleInputChange}
                  placeholder="Enter your full address"
                />
              </FormGroup>
            </FormSection>

            <FormSection>
              <h3>Medical Aid Information</h3>
              <FormRow>
                <FormGroup>
                  <label>Medical Aid Scheme</label>
                  <input
                    type="text"
                    name="medicalAidName"
                    value={formData.medicalAidName}
                    onChange={handleInputChange}
                    placeholder="Enter medical aid name (if applicable)"
                  />
                </FormGroup>
                <FormGroup>
                  <label>Member Number</label>
                  <input
                    type="text"
                    name="medicalAidNumber"
                    value={formData.medicalAidNumber}
                    onChange={handleInputChange}
                    placeholder="Enter member number"
                  />
                </FormGroup>
              </FormRow>
            </FormSection>

            <FormSection>
              <h3>Emergency Contact</h3>
              <FormGroup>
                <label>Emergency Contact Name *</label>
                <input
                  type="text"
                  name="emergencyContactName"
                  value={formData.emergencyContactName}
                  onChange={handleInputChange}
                  placeholder="Enter emergency contact name"
                  required
                />
              </FormGroup>
              
              <FormRow>
                <FormGroup>
                  <label>Emergency Contact Phone *</label>
                  <input
                    type="tel"
                    name="emergencyContactPhone"
                    value={formData.emergencyContactPhone}
                    onChange={handleInputChange}
                    placeholder="Enter emergency contact phone"
                    required
                  />
                </FormGroup>
                <FormGroup>
                  <label>Relationship *</label>
                  <select
                    name="emergencyContactRelation"
                    value={formData.emergencyContactRelation}
                    onChange={handleInputChange}
                    required
                  >
                    <option value="">Select relationship</option>
                    <option value="spouse">Spouse</option>
                    <option value="parent">Parent</option>
                    <option value="child">Child</option>
                    <option value="sibling">Sibling</option>
                    <option value="friend">Friend</option>
                    <option value="other">Other</option>
                  </select>
                </FormGroup>
              </FormRow>
            </FormSection>

            <FormSection>
              <h3>Document Upload</h3>
              <FileUploadSection>
                <input
                  type="file"
                  id="documents"
                  multiple
                  accept=".pdf,.jpg,.jpeg,.png,.doc,.docx"
                  onChange={handleFileChange}
                />
                <label htmlFor="documents">
                  📎 Click to upload documents<br />
                  <small>(ID document, medical aid card, etc.)</small>
                </label>
                {files.length > 0 && (
                  <div style={{ marginTop: '1rem' }}>
                    <p>Selected files:</p>
                    {files.map((file, index) => (
                      <div key={index}>{file.name}</div>
                    ))}
                  </div>
                )}
              </FileUploadSection>
            </FormSection>
            
            <SubmitButton type="submit">
              Submit Patient Filing
            </SubmitButton>
          </FilingForm>
        </FilingContent>
      </FilingContainer>
    </Layout>
  );
};

export default Filing;