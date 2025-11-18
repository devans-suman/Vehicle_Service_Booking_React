

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import '../styling/Login.css'; // Make sure CSS includes new styles for image-side

function Login({ onLogin }) {
  const [step, setStep] = useState('select'); // 'select' | 'form'
  const [selectedRole, setSelectedRole] = useState(null); // 'User' | 'Admin'
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const startLoginFor = (role) => {
    setSelectedRole(role);
    setStep('form');
    setError('');
  };

  const goBack = () => {
    setStep('select');
    setSelectedRole(null);
    setError('');
    setEmail('');
    setPassword('');
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const response = await api.post('/Token/login', { email, password });
      const token = response.data.token;

      // Save token
      localStorage.setItem('token', token);

      // Decode JWT payload
      const payload = JSON.parse(atob(token.split('.')[1]));

      // Save role, username, and userId
      localStorage.setItem('role', payload.role);
      localStorage.setItem('userName', payload.sub);
      localStorage.setItem('userId', payload.UserId);

      // Auto-logout when token expires
      const expiry = payload.exp * 1000;
      const remainingTime = expiry - Date.now();
      if (remainingTime > 0) {
        setTimeout(() => {
          localStorage.clear();
          alert('Session expired. Please log in again.');
          navigate('/login');
        }, remainingTime);
      }

      //  Validate token role matches selected card 
      if (selectedRole && payload.role !== selectedRole) {
        setError(`This account is '${payload.role}'. Please choose the correct role.`);
        localStorage.removeItem('token');
        localStorage.removeItem('role');
        localStorage.removeItem('userName');
        localStorage.removeItem('userId');
        return;
      }

      onLogin?.();

      // Redirect based on actual token role
      if (payload.role === 'Admin') {
        navigate('/admin-dashboard');
      } else {
        navigate('/dashboard');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Invalid credentials');
    }
  };

  return (
    <div className="login-shell">
      <div className="login-wrapper">
        {/* Left Side Images */}
        <div className="image-side">
        </div>

        {/* Login Card */}
        <div className="login-square">
          {step === 'select' ? (
            <div className="role-select">
              <h2 className="login-title">Choose how you want to sign in</h2>

              <div className="role-grid">
                <button
                  className="role-card"
                  onClick={() => startLoginFor('User')}
                  aria-label="Login as User"
                >
                  <div className="role-icon">👤</div>
                  <h3>User</h3>
                  <p>Register Vehicles & Book Service.</p>
                </button>

                <button
                  className="role-card"
                  onClick={() => startLoginFor('Admin')}
                  aria-label="Login as Admin"
                >
                  <div className="role-icon">🛡️</div>
                  <h3>Admin</h3>
                  <p>Manage centers, service requests & Invoices.</p>
                </button>
              </div>
            </div>
          ) : (
            <div className="login-content">
              <button
                className="link-back"
                type="button"
                onClick={goBack}
                aria-label="Back to role selection"
              >
                ← Back
              </button>

              <h2 className="login-title">Login as {selectedRole}</h2>

              {error && <div className="error-box" role="alert">{error}</div>}

              <form onSubmit={handleLogin} className="login-form">
                <label htmlFor="email" className="form-label">Email</label>
                <input
                  id="email"
                  type="email"
                  className="form-control mb-3"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  required
                />

                <label htmlFor="password" className="form-label">Password</label>
                <input
                  id="password"
                  type="password"
                  className="form-control mb-3"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  required
                />

                <button className="btn btn-primary w-100" type="submit">Login</button>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Login;