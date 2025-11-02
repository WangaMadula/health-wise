import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Logo from './Logo';
import { theme } from '../styles/theme';
import { FaBars, FaTimes, FaUser, FaSignOutAlt, FaUserMd } from 'react-icons/fa';

const Header = () => {
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
    setMobileMenuOpen(false);
  };

  const isAdmin = user?.role === 'admin' || user?.role === 'doctor';

  const navItems = isAdmin ? [
    { path: '/admin/dashboard', label: 'Dashboard' },
    { path: '/admin/patients', label: 'Patients' },
    { path: '/admin/bookings', label: 'Bookings' }
  ] : isAuthenticated ? [
    { path: '/dashboard', label: 'My Dashboard' },
    { path: '/services', label: 'Our Services' },
    { path: '/contact', label: 'Contact Us' },
    { path: '/filing', label: 'Filing' },
    { path: '/appointment', label: 'Appointment' }
  ] : [
    { path: '/', label: 'Home' },
    { path: '/services', label: 'Our Services' },
    { path: '/contact', label: 'Contact Us' },
    { path: '/register', label: 'Register' }
  ];

  return (
    <header style={styles.header}>
      <div className="container" style={styles.container}>
        <Link to="/" style={styles.logoLink}>
          <Logo size="small" />
        </Link>

        {/* Desktop Navigation */}
        <nav style={styles.desktopNav}>
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              style={{
                ...styles.navLink,
                ...(location.pathname === item.path ? styles.activeNavLink : {})
              }}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* User Actions */}
        <div style={styles.userActions}>
          {isAuthenticated ? (
            <div style={styles.userMenu}>
              {(user?.role === 'admin' || user?.role === 'doctor') && (
                <Link to="/admin/dashboard" style={styles.adminLink}>
                  <FaUserMd style={styles.adminIcon} />
                  Admin Portal
                </Link>
              )}
              <span style={styles.userName}>
                <FaUser style={styles.userIcon} />
                {user?.name}
              </span>
              <button onClick={handleLogout} style={styles.logoutBtn}>
                <FaSignOutAlt />
                Logout
              </button>
            </div>
          ) : (
            <div style={styles.authButtons}>
              <Link to="/login" className="btn btn-secondary">
                Login
              </Link>
              <Link to="/register" className="btn btn-primary">
                Register
              </Link>
            </div>
          )}

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            style={styles.mobileMenuBtn}
          >
            {mobileMenuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <div style={styles.mobileNav}>
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              style={styles.mobileNavLink}
              onClick={() => setMobileMenuOpen(false)}
            >
              {item.label}
            </Link>
          ))}
          
          {!isAuthenticated && (
            <div style={styles.mobileAuthButtons}>
              <Link to="/login" className="btn btn-secondary" onClick={() => setMobileMenuOpen(false)}>
                Login
              </Link>
              <Link to="/register" className="btn btn-primary" onClick={() => setMobileMenuOpen(false)}>
                Register
              </Link>
            </div>
          )}
        </div>
      )}
    </header>
  );
};

const styles = {
  header: {
    background: `linear-gradient(135deg, ${theme.colors.primary.darkBlue}, ${theme.colors.purple.dark})`,
    color: 'white',
    padding: '15px 0',
    boxShadow: theme.shadows.lg,
    position: 'sticky',
    top: 0,
    zIndex: 1000
  },
  container: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between'
  },
  logoLink: {
    textDecoration: 'none',
    color: 'white'
  },
  desktopNav: {
    display: 'flex',
    alignItems: 'center',
    gap: '30px',
    '@media (max-width: 768px)': {
      display: 'none'
    }
  },
  navLink: {
    color: 'white',
    textDecoration: 'none',
    fontWeight: '500',
    padding: '8px 16px',
    borderRadius: theme.sizes.borderRadius,
    transition: 'all 0.3s ease'
  },
  activeNavLink: {
    background: 'rgba(255, 255, 255, 0.2)',
    backdropFilter: 'blur(10px)'
  },
  userActions: {
    display: 'flex',
    alignItems: 'center',
    gap: '15px'
  },
  userMenu: {
    display: 'flex',
    alignItems: 'center',
    gap: '15px'
  },
  userName: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    fontWeight: '500'
  },
  userIcon: {
    fontSize: '14px'
  },
  adminLink: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    background: `linear-gradient(135deg, ${theme.colors.secondary.purple} 0%, ${theme.colors.primary.lightBlue} 100%)`,
    color: 'white',
    padding: '8px 16px',
    borderRadius: theme.sizes.borderRadius,
    textDecoration: 'none',
    fontWeight: '500',
    fontSize: '14px',
    transition: 'all 0.3s ease',
    '&:hover': {
      transform: 'translateY(-2px)',
      boxShadow: '0 5px 15px rgba(168, 85, 247, 0.4)'
    }
  },
  adminIcon: {
    fontSize: '14px'
  },
  logoutBtn: {
    background: 'rgba(255, 255, 255, 0.2)',
    color: 'white',
    border: 'none',
    padding: '8px 16px',
    borderRadius: theme.sizes.borderRadius,
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    fontWeight: '500',
    transition: 'all 0.3s ease'
  },
  authButtons: {
    display: 'flex',
    gap: '10px',
    '@media (max-width: 768px)': {
      display: 'none'
    }
  },
  mobileMenuBtn: {
    display: 'none',
    background: 'none',
    border: 'none',
    color: 'white',
    fontSize: '20px',
    cursor: 'pointer',
    '@media (max-width: 768px)': {
      display: 'block'
    }
  },
  mobileNav: {
    background: theme.colors.primary.darkBlue,
    padding: '20px',
    display: 'flex',
    flexDirection: 'column',
    gap: '15px'
  },
  mobileNavLink: {
    color: 'white',
    textDecoration: 'none',
    padding: '12px 0',
    borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
    fontWeight: '500'
  },
  mobileAuthButtons: {
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
    marginTop: '15px'
  }
};

// Add responsive styles
const mediaQuery = window.matchMedia('(max-width: 768px)');
if (mediaQuery.matches) {
  styles.desktopNav.display = 'none';
  styles.authButtons.display = 'none';
  styles.mobileMenuBtn.display = 'block';
}

export default Header;