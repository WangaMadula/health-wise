import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { theme } from '../styles/theme';
import { FaCalendarAlt, FaUserMd, FaFileAlt, FaHeartbeat, FaAmbulance, FaFlask } from 'react-icons/fa';

const Home = () => {
  const { isAuthenticated } = useAuth();

  return (
    <div style={styles.container}>
      {/* Hero Section */}
      <section style={styles.hero}>
        <div className="container" style={styles.heroContent}>
          <div style={styles.heroText}>
            <h1 style={styles.heroTitle}>
              Your Health, Our Priority
            </h1>
            <p style={styles.heroSubtitle}>
              Experience exceptional healthcare services at Healthwise Clinic. 
              We provide comprehensive medical care with compassion, expertise, 
              and cutting-edge technology.
            </p>
            <div style={styles.heroActions}>
              {isAuthenticated ? (
                <>
                  <Link to="/appointment" className="btn btn-primary" style={styles.ctaBtn}>
                    Book Appointment
                  </Link>
                  <Link to="/filing" className="btn btn-secondary">
                    File Documents
                  </Link>
                </>
              ) : (
                <>
                  <Link to="/register" className="btn btn-primary" style={styles.ctaBtn}>
                    Get Started
                  </Link>
                  <Link to="/login" className="btn btn-secondary">
                    Sign In
                  </Link>
                </>
              )}
            </div>
          </div>
          <div style={styles.heroImage}>
            <div style={styles.heroImagePlaceholder}>
              <FaHeartbeat style={styles.heroIcon} />
            </div>
          </div>
        </div>
      </section>

      {/* Admin Access Section */}
      <section style={styles.adminAccess}>
        <div className="container">
          <div style={styles.adminCard}>
            <FaUserMd style={styles.adminCardIcon} />
            <div style={styles.adminCardContent}>
              <h3 style={styles.adminCardTitle}>Healthcare Professionals</h3>
              <p style={styles.adminCardText}>
                Access the admin portal to manage appointments, patients, and clinic operations
              </p>
              <div style={styles.adminActions}>
                <Link to="/login" className="btn btn-primary" style={styles.adminLoginBtn}>
                  Admin Login
                </Link>
                <div style={styles.demoCredentials}>
                  <small style={styles.demoText}>
                    <strong>Demo:</strong> admin@healthwise.clinic / admin123
                  </small>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section style={styles.services}>
        <div className="container">
          <h2 style={styles.sectionTitle}>Our Services</h2>
          <p style={styles.sectionSubtitle}>
            Comprehensive healthcare solutions tailored to your needs
          </p>
          
          <div style={styles.servicesGrid}>
            <div className="card" style={styles.serviceCard}>
              <FaUserMd style={styles.serviceIcon} />
              <h3 style={styles.serviceTitle}>General Consultation</h3>
              <p style={styles.serviceDescription}>
                Expert medical consultation for all your health concerns with experienced doctors.
              </p>
            </div>

            <div className="card" style={styles.serviceCard}>
              <FaHeartbeat style={styles.serviceIcon} />
              <h3 style={styles.serviceTitle}>Specialist Care</h3>
              <p style={styles.serviceDescription}>
                Specialized medical care across various fields including cardiology, dermatology, and more.
              </p>
            </div>

            <div className="card" style={styles.serviceCard}>
              <FaAmbulance style={styles.serviceIcon} />
              <h3 style={styles.serviceTitle}>Emergency Care</h3>
              <p style={styles.serviceDescription}>
                24/7 emergency medical services with rapid response and critical care capabilities.
              </p>
            </div>

            <div className="card" style={styles.serviceCard}>
              <FaFlask style={styles.serviceIcon} />
              <h3 style={styles.serviceTitle}>Laboratory Tests</h3>
              <p style={styles.serviceDescription}>
                Comprehensive laboratory testing with accurate results and quick turnaround times.
              </p>
            </div>

            <div className="card" style={styles.serviceCard}>
              <FaCalendarAlt style={styles.serviceIcon} />
              <h3 style={styles.serviceTitle}>Medical Check-ups</h3>
              <p style={styles.serviceDescription}>
                Regular health screenings and preventive care to keep you healthy and informed.
              </p>
            </div>

            <div className="card" style={styles.serviceCard}>
              <FaFileAlt style={styles.serviceIcon} />
              <h3 style={styles.serviceTitle}>Medical Records</h3>
              <p style={styles.serviceDescription}>
                Secure digital medical records management and easy access to your health history.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section style={styles.stats}>
        <div className="container">
          <div style={styles.statsGrid}>
            <div style={styles.statItem}>
              <h3 style={styles.statNumber}>5000+</h3>
              <p style={styles.statLabel}>Happy Patients</p>
            </div>
            <div style={styles.statItem}>
              <h3 style={styles.statNumber}>50+</h3>
              <p style={styles.statLabel}>Expert Doctors</p>
            </div>
            <div style={styles.statItem}>
              <h3 style={styles.statNumber}>15+</h3>
              <p style={styles.statLabel}>Years Experience</p>
            </div>
            <div style={styles.statItem}>
              <h3 style={styles.statNumber}>24/7</h3>
              <p style={styles.statLabel}>Emergency Care</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section style={styles.cta}>
        <div className="container" style={styles.ctaContent}>
          <h2 style={styles.ctaTitle}>Ready to Get Started?</h2>
          <p style={styles.ctaText}>
            Join thousands of satisfied patients who trust Healthwise Clinic for their healthcare needs.
          </p>
          <div style={styles.ctaActions}>
            <Link to="/register" className="btn btn-primary" style={styles.ctaBtn}>
              Create Account
            </Link>
            <Link to="/contact" className="btn btn-secondary">
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

const styles = {
  container: {
    width: '100%'
  },
  hero: {
    background: `linear-gradient(135deg, ${theme.colors.primary.paleBlue} 0%, ${theme.colors.purple.pale} 100%)`,
    padding: '80px 0',
    minHeight: '600px',
    display: 'flex',
    alignItems: 'center'
  },
  heroContent: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '60px',
    alignItems: 'center',
    '@media (max-width: 768px)': {
      gridTemplateColumns: '1fr',
      gap: '40px',
      textAlign: 'center'
    }
  },
  heroText: {
    display: 'flex',
    flexDirection: 'column',
    gap: '25px'
  },
  heroTitle: {
    fontSize: '48px',
    fontWeight: '700',
    color: theme.colors.primary.darkBlue,
    lineHeight: 1.1,
    margin: 0
  },
  heroSubtitle: {
    fontSize: '18px',
    color: theme.colors.secondary.gray,
    lineHeight: 1.6,
    margin: 0
  },
  heroActions: {
    display: 'flex',
    gap: '15px',
    '@media (max-width: 480px)': {
      flexDirection: 'column'
    }
  },
  heroImage: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center'
  },
  heroImagePlaceholder: {
    width: '300px',
    height: '300px',
    background: `linear-gradient(135deg, ${theme.colors.primary.mediumBlue}, ${theme.colors.purple.medium})`,
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: theme.shadows.xl
  },
  heroIcon: {
    fontSize: '100px',
    color: 'white'
  },
  adminAccess: {
    padding: '60px 0',
    background: `linear-gradient(135deg, ${theme.colors.primary.darkBlue} 0%, ${theme.colors.secondary.purple} 100%)`
  },
  adminCard: {
    background: 'rgba(255, 255, 255, 0.1)',
    backdropFilter: 'blur(10px)',
    borderRadius: '20px',
    padding: '40px',
    textAlign: 'center',
    border: '1px solid rgba(255, 255, 255, 0.2)',
    maxWidth: '600px',
    margin: '0 auto'
  },
  adminCardIcon: {
    fontSize: '60px',
    color: theme.colors.secondary.purple,
    marginBottom: '20px'
  },
  adminCardContent: {
    color: 'white'
  },
  adminCardTitle: {
    fontSize: '28px',
    fontWeight: '700',
    marginBottom: '15px',
    color: 'white'
  },
  adminCardText: {
    fontSize: '16px',
    marginBottom: '30px',
    opacity: 0.9,
    lineHeight: '1.6'
  },
  adminActions: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '15px'
  },
  adminLoginBtn: {
    padding: '12px 30px',
    fontSize: '16px',
    fontWeight: '600',
    background: `linear-gradient(135deg, ${theme.colors.secondary.purple} 0%, ${theme.colors.primary.lightBlue} 100%)`,
    border: 'none',
    borderRadius: '8px',
    color: 'white',
    textDecoration: 'none',
    transition: 'all 0.3s ease',
    '&:hover': {
      transform: 'translateY(-2px)',
      boxShadow: '0 5px 15px rgba(168, 85, 247, 0.4)'
    }
  },
  demoCredentials: {
    background: 'rgba(255, 255, 255, 0.1)',
    padding: '10px 20px',
    borderRadius: '8px',
    border: '1px solid rgba(255, 255, 255, 0.2)'
  },
  demoText: {
    fontSize: '14px',
    color: 'rgba(255, 255, 255, 0.9)'
  },
  services: {
    padding: '80px 0',
    background: 'white'
  },
  sectionTitle: {
    fontSize: '36px',
    fontWeight: '700',
    color: theme.colors.primary.darkBlue,
    textAlign: 'center',
    margin: '0 0 15px'
  },
  sectionSubtitle: {
    fontSize: '18px',
    color: theme.colors.secondary.gray,
    textAlign: 'center',
    marginBottom: '50px',
    margin: '0 0 50px'
  },
  servicesGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    gap: '30px'
  },
  serviceCard: {
    textAlign: 'center',
    padding: '40px 30px',
    transition: 'transform 0.3s ease',
    cursor: 'pointer'
  },
  serviceIcon: {
    fontSize: '48px',
    color: theme.colors.primary.lightBlue,
    marginBottom: '20px'
  },
  serviceTitle: {
    fontSize: '20px',
    fontWeight: '600',
    color: theme.colors.primary.darkBlue,
    margin: '0 0 15px'
  },
  serviceDescription: {
    fontSize: '16px',
    color: theme.colors.secondary.gray,
    lineHeight: 1.6,
    margin: 0
  },
  stats: {
    padding: '60px 0',
    background: `linear-gradient(135deg, ${theme.colors.primary.darkBlue}, ${theme.colors.purple.dark})`,
    color: 'white'
  },
  statsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '40px'
  },
  statItem: {
    textAlign: 'center'
  },
  statNumber: {
    fontSize: '36px',
    fontWeight: '700',
    margin: '0 0 10px'
  },
  statLabel: {
    fontSize: '16px',
    opacity: 0.9,
    margin: 0
  },
  cta: {
    padding: '80px 0',
    background: theme.colors.primary.paleBlue
  },
  ctaContent: {
    textAlign: 'center'
  },
  ctaTitle: {
    fontSize: '32px',
    fontWeight: '700',
    color: theme.colors.primary.darkBlue,
    margin: '0 0 15px'
  },
  ctaText: {
    fontSize: '18px',
    color: theme.colors.secondary.gray,
    margin: '0 0 30px'
  },
  ctaActions: {
    display: 'flex',
    gap: '15px',
    justifyContent: 'center',
    '@media (max-width: 480px)': {
      flexDirection: 'column',
      alignItems: 'center'
    }
  },
  ctaBtn: {
    padding: '15px 30px',
    fontSize: '16px'
  }
};

export default Home;