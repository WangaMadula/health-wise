import React, { createContext, useContext, useReducer, useEffect, useCallback } from 'react';
import axios from 'axios';

const AuthContext = createContext();

const initialState = {
  user: null,
  token: localStorage.getItem('token'),
  isAuthenticated: false,
  loading: true,
  error: null
};

const authReducer = (state, action) => {
  switch (action.type) {
    case 'USER_LOADED':
      return {
        ...state,
        isAuthenticated: true,
        loading: false,
        user: action.payload,
        error: null
      };
    case 'LOGIN_SUCCESS':
    case 'REGISTER_SUCCESS':
      localStorage.setItem('token', action.payload.token);
      return {
        ...state,
        ...action.payload,
        isAuthenticated: true,
        loading: false,
        error: null
      };
    case 'AUTH_ERROR':
    case 'LOGIN_FAIL':
    case 'REGISTER_FAIL':
    case 'LOGOUT':
      localStorage.removeItem('token');
      return {
        ...state,
        token: null,
        isAuthenticated: false,
        loading: false,
        user: null,
        error: action.payload
      };
    case 'CLEAR_ERRORS':
      return {
        ...state,
        error: null
      };
    default:
      return state;
  }
};

export const AuthProvider = ({ children }) => {
  const [state, dispatch] = useReducer(authReducer, initialState);

  // Set auth token in axios headers
  const setAuthToken = (token) => {
    if (token) {
      axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
    } else {
      delete axios.defaults.headers.common['Authorization'];
    }
  };

  // Load user (Demo version)
  const loadUser = useCallback(async () => {
    if (localStorage.token) {
      setAuthToken(localStorage.token);
      
      // Check if we have demo user data
      const demoUser = localStorage.getItem('demoUser');
      if (demoUser) {
        try {
          const user = JSON.parse(demoUser);
          dispatch({
            type: 'USER_LOADED',
            payload: user
          });
          return;
        } catch (err) {
          console.error('Error parsing demo user:', err);
        }
      }
      
      // Try backend
      try {
        const res = await axios.get('/api/auth/me');
        dispatch({
          type: 'USER_LOADED',
          payload: res.data.user
        });
      } catch (err) {
        dispatch({ type: 'AUTH_ERROR' });
      }
    } else {
      dispatch({ type: 'AUTH_ERROR' });
    }
  }, []);

  // Register user (Demo version for clients)
  const register = async (formData) => {
    try {
      // Check if email already exists
      const registeredClients = JSON.parse(localStorage.getItem('registeredClients') || '[]');
      const demoEmails = ['admin@healthwise.clinic', 'doctor@healthwise.clinic', 'patient@example.com'];
      
      const emailExists = registeredClients.some(c => c.email === formData.email) || 
                         demoEmails.includes(formData.email);
      
      if (emailExists) {
        dispatch({
          type: 'REGISTER_FAIL',
          payload: 'Email already exists'
        });
        return { success: false, error: 'Email already exists' };
      }

      // Create new client user
      const newClient = {
        id: `client_${Date.now()}`,
        email: formData.email,
        password: formData.password,
        user: {
          id: `client_${Date.now()}`,
          name: `${formData.firstName} ${formData.lastName}`,
          email: formData.email,
          role: 'patient',
          profile: {
            firstName: formData.firstName,
            lastName: formData.lastName,
            phone: formData.phone,
            dateOfBirth: formData.dateOfBirth,
            address: formData.address,
            emergencyContact: formData.emergencyContact,
            medicalHistory: formData.medicalHistory || '',
            allergies: formData.allergies || '',
            currentMedications: formData.currentMedications || ''
          }
        },
        token: `client-token-${Date.now()}`,
        createdAt: new Date().toISOString()
      };

      // Save to localStorage
      registeredClients.push(newClient);
      localStorage.setItem('registeredClients', JSON.stringify(registeredClients));

      // Auto login after registration
      localStorage.setItem('token', newClient.token);
      localStorage.setItem('demoUser', JSON.stringify(newClient.user));
      
      dispatch({
        type: 'REGISTER_SUCCESS',
        payload: {
          token: newClient.token,
          user: newClient.user
        }
      });

      return { success: true, data: { user: newClient.user, token: newClient.token } };
    } catch (err) {
      const error = err.message || 'Registration failed';
      dispatch({
        type: 'REGISTER_FAIL',
        payload: error
      });
      return { success: false, error };
    }
  };

  // Login user (Demo version with client registration support)
  const login = async (formData) => {
    try {
      // Demo credentials for presentation
      const demoUsers = {
        'admin@healthwise.clinic': {
          email: 'admin@healthwise.clinic',
          password: 'admin123',
          user: {
            id: 'admin001',
            name: 'Dr. Sarah Admin',
            email: 'admin@healthwise.clinic',
            role: 'admin'
          },
          token: 'demo-admin-token-123'
        },
        'doctor@healthwise.clinic': {
          email: 'doctor@healthwise.clinic', 
          password: 'doctor123',
          user: {
            id: 'doc001',
            name: 'Dr. Michael Johnson',
            email: 'doctor@healthwise.clinic',
            role: 'doctor'
          },
          token: 'demo-doctor-token-456'
        },
        'patient@example.com': {
          email: 'patient@example.com',
          password: 'patient123',
          user: {
            id: 'patient001',
            name: 'John Doe',
            email: 'patient@example.com',
            role: 'patient'
          },
          token: 'demo-patient-token-789'
        }
      };

      let user = demoUsers[formData.email];
      
      // Check registered clients from localStorage
      if (!user) {
        const registeredClients = JSON.parse(localStorage.getItem('registeredClients') || '[]');
        const registeredClient = registeredClients.find(c => c.email === formData.email);
        
        if (registeredClient && registeredClient.password === formData.password) {
          user = {
            email: registeredClient.email,
            password: registeredClient.password,
            user: registeredClient.user,
            token: registeredClient.token
          };
        }
      }
      
      if (user && user.password === formData.password) {
        // Store token in localStorage
        localStorage.setItem('token', user.token);
        localStorage.setItem('demoUser', JSON.stringify(user.user));
        
        dispatch({
          type: 'LOGIN_SUCCESS',
          payload: {
            token: user.token,
            user: user.user
          }
        });
        
        return { success: true, data: { user: user.user, token: user.token } };
      } else {
        // Try backend if demo credentials don't match
        try {
          const res = await axios.post('/api/auth/login', formData);
          dispatch({
            type: 'LOGIN_SUCCESS',
            payload: res.data
          });
          loadUser();
          return { success: true, data: res.data };
        } catch (backendError) {
          const error = 'Invalid credentials. Use demo credentials: admin@healthwise.clinic / admin123';
          dispatch({
            type: 'LOGIN_FAIL',
            payload: error
          });
          return { success: false, error };
        }
      }
    } catch (err) {
      const error = 'Login failed. Use demo credentials: admin@healthwise.clinic / admin123';
      dispatch({
        type: 'LOGIN_FAIL',
        payload: error
      });
      return { success: false, error };
    }
  };

  // Logout
  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('demoUser');
    dispatch({ type: 'LOGOUT' });
  };

  // Clear errors
  const clearErrors = () => {
    dispatch({ type: 'CLEAR_ERRORS' });
  };

  // Update profile
  const updateProfile = async (profileData) => {
    try {
      const res = await axios.put('/api/auth/profile', profileData);
      dispatch({
        type: 'USER_LOADED',
        payload: res.data.user
      });
      return { success: true, data: res.data };
    } catch (err) {
      const error = err.response?.data?.message || 'Profile update failed';
      return { success: false, error };
    }
  };

  useEffect(() => {
    loadUser();
  }, [loadUser]);

  useEffect(() => {
    setAuthToken(state.token);
  }, [state.token]);

  const value = {
    ...state,
    register,
    login,
    logout,
    loadUser,
    clearErrors,
    updateProfile
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export { AuthContext };
export default AuthContext;