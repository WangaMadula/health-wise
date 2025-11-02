import React from 'react';
import { theme } from '../styles/theme';
import Logo from './Logo';

const Footer = () => {
  return (
    <footer style={styles.footer}>
      <div className="container" style={styles.container}>
        <div style={styles.content}>
          <div style={styles.logoSection}>
            <Logo size="small" />
            <p style={styles.description}>
              Your trusted healthcare partner, providing quality medical services
              with compassion and excellence.
            </p>
          </div>
          
          <div style={styles.linksSection}>
            <div style={styles.linkGroup}>
              <h4 style={styles.linkTitle}>Quick Links</h4>
              <a href="/" style={styles.link}>Home</a>
              <a href="/services" style={styles.link}>Our Services</a>
              <a href="/appointment" style={styles.link}>Book Appointment</a>
              <a href="/contact" style={styles.link}>Contact Us</a>
            </div>
            
            <div style={styles.linkGroup}>
              <h4 style={styles.linkTitle}>Services</h4>
              <a href="/services" style={styles.link}>General Consultation</a>
              <a href="/services" style={styles.link}>Specialist Care</a>
              <a href="/services" style={styles.link}>Emergency Care</a>
              <a href="/services" style={styles.link}>Laboratory Tests</a>
            </div>
            
            <div style={styles.linkGroup}>
              <h4 style={styles.linkTitle}>Contact Info</h4>
              <p style={styles.contactInfo}>📧 info@healthwise.clinic</p>
              <p style={styles.contactInfo}>📞 +1 (555) 123-4567</p>
              <p style={styles.contactInfo}>📍 123 Health St, Medical City</p>
              <p style={styles.contactInfo}>⏰ Mon-Fri: 8AM-6PM</p>
            </div>
          </div>
        </div>
        
        <div style={styles.bottom}>
          <p style={styles.copyright}>
            © 2025 Healthwise Clinic. All rights reserved.
          </p>
          <div style={styles.social}>
            <span style={styles.socialLink}>Privacy Policy</span>
            <span style={styles.socialLink}>Terms of Service</span>
            <span style={styles.socialLink}>Contact</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

const styles = {
  footer: {
    background: `linear-gradient(135deg, ${theme.colors.primary.darkBlue}, ${theme.colors.purple.dark})`,
    color: 'white',
    padding: '40px 0 20px'
  },
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '0 20px'
  },
  content: {
    display: 'grid',
    gridTemplateColumns: '1fr 2fr',
    gap: '40px',
    marginBottom: '30px',
    '@media (max-width: 768px)': {
      gridTemplateColumns: '1fr',
      gap: '30px'
    }
  },
  logoSection: {
    display: 'flex',
    flexDirection: 'column',
    gap: '15px'
  },
  description: {
    fontSize: '14px',
    lineHeight: 1.6,
    opacity: 0.9,
    margin: 0
  },
  linksSection: {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)',
    gap: '30px',
    '@media (max-width: 768px)': {
      gridTemplateColumns: '1fr',
      gap: '20px'
    }
  },
  linkGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '10px'
  },
  linkTitle: {
    fontSize: '16px',
    fontWeight: '600',
    marginBottom: '5px',
    color: theme.colors.primary.skyBlue
  },
  link: {
    color: 'white',
    textDecoration: 'none',
    fontSize: '14px',
    opacity: 0.8,
    transition: 'opacity 0.3s ease'
  },
  contactInfo: {
    fontSize: '14px',
    margin: 0,
    opacity: 0.8,
    lineHeight: 1.5
  },
  bottom: {
    borderTop: '1px solid rgba(255, 255, 255, 0.2)',
    paddingTop: '20px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    '@media (max-width: 768px)': {
      flexDirection: 'column',
      gap: '15px',
      textAlign: 'center'
    }
  },
  copyright: {
    fontSize: '14px',
    opacity: 0.7,
    margin: 0
  },
  social: {
    display: 'flex',
    gap: '20px'
  },
  socialLink: {
    fontSize: '14px',
    opacity: 0.7,
    cursor: 'pointer',
    transition: 'opacity 0.3s ease'
  }
};

export default Footer;