import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-toastify';
import Logo from '../components/Logo';
import { theme } from '../styles/theme';
import { FaEye, FaEyeSlash, FaEnvelope, FaLock } from 'react-icons/fa';

const Login = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  
  const { login, isAuthenticated, user } = useAuth();
  const navigate = useNavigate();

  // Redirect if already authenticated
  React.useEffect(() => {
    if (isAuthenticated && user) {
      if (user.role === 'admin' || user.role === 'doctor') {
        navigate('/admin/dashboard');
      } else {
        navigate('/');
      }
    }
  }, [isAuthenticated, user, navigate]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const result = await login(formData);
      if (result.success) {
        toast.success('Login successful!');
        // Navigation is handled by useEffect above
      } else {
        toast.error(result.error);
      }
    } catch (error) {
      toast.error('An error occurred during login');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.loginBox}>
        <div style={styles.header}>
          <Logo size="large" color={theme.colors.primary.darkBlue} />
          <h2 style={styles.title}>Welcome Back</h2>
          <p style={styles.subtitle}>Sign in to your Healthwise account</p>
        </div>

        <form onSubmit={handleSubmit} style={styles.form}>
          <div className="form-group">
            <label className="form-label">
              <FaEnvelope style={styles.icon} />
              Email Address
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="form-input"
              placeholder="Enter your email"
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">
              <FaLock style={styles.icon} />
              Password
            </label>
            <div style={styles.passwordContainer}>
              <input
                type={showPassword ? 'text' : 'password'}
                name="password"
                value={formData.password}
                onChange={handleChange}
                className="form-input"
                placeholder="Enter your password"
                required
                style={styles.passwordInput}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                style={styles.passwordToggle}
              >
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="btn btn-primary"
            style={styles.submitBtn}
          >
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>

        <div style={styles.footer}>
          <p>
            Don't have an account?{' '}
            <Link to="/register" style={styles.link}>
              Sign up here
            </Link>
          </p>
          
          <div style={styles.demoAccounts}>
            <h4 style={styles.demoTitle}>Demo Accounts:</h4>
            <p style={styles.demoText}>
              <strong>Admin:</strong> admin@healthwise.clinic / admin123<br />
              <strong>Patient:</strong> patient@healthwise.clinic / patient123
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: {
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '20px',
    background: `linear-gradient(135deg, ${theme.colors.primary.paleBlue} 0%, ${theme.colors.purple.pale} 100%)`
  },
  loginBox: {
    background: 'white',
    borderRadius: theme.sizes.borderRadiusLarge,
    padding: '40px',
    boxShadow: theme.shadows.xl,
    width: '100%',
    maxWidth: '450px'
  },
  header: {
    textAlign: 'center',
    marginBottom: '30px'
  },
  title: {
    color: theme.colors.primary.darkBlue,
    fontSize: '28px',
    fontWeight: '700',
    margin: '15px 0 5px'
  },
  subtitle: {
    color: theme.colors.secondary.gray,
    fontSize: '16px',
    margin: 0
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px'
  },
  icon: {
    marginRight: '8px',
    color: theme.colors.primary.lightBlue
  },
  passwordContainer: {
    position: 'relative'
  },
  passwordInput: {
    paddingRight: '45px'
  },
  passwordToggle: {
    position: 'absolute',
    right: '15px',
    top: '50%',
    transform: 'translateY(-50%)',
    background: 'none',
    border: 'none',
    color: theme.colors.secondary.gray,
    cursor: 'pointer',
    fontSize: '16px'
  },
  submitBtn: {
    width: '100%',
    padding: '15px',
    fontSize: '16px',
    fontWeight: '600',
    marginTop: '10px'
  },
  footer: {
    textAlign: 'center',
    marginTop: '30px'
  },
  link: {
    color: theme.colors.primary.lightBlue,
    textDecoration: 'none',
    fontWeight: '600'
  },
  demoAccounts: {
    marginTop: '25px',
    padding: '15px',
    background: theme.colors.primary.paleBlue,
    borderRadius: theme.sizes.borderRadius,
    textAlign: 'left'
  },
  demoTitle: {
    color: theme.colors.primary.darkBlue,
    fontSize: '14px',
    fontWeight: '600',
    marginBottom: '8px'
  },
  demoText: {
    fontSize: '12px',
    color: theme.colors.secondary.gray,
    lineHeight: 1.5,
    margin: 0
  }
};

export default Login;