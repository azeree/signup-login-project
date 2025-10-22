import React, { useState } from 'react';
import Login from './Login';
import Signup from './Signup';
import ForgotPassword from './ForgotPassword';
import './styles.css';

export default function App() {
  const [view, setView] = useState('login');
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    fullName: '',
    confirmPassword: ''
  });

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = () => {
    console.log('Submitted:', formData);
    // Pede dito authetication API 
  };

  const resetForm = () => {
    setFormData({
      email: '',
      password: '',
      fullName: '',
      confirmPassword: ''
    });
  };

  return (
    <div className="auth-container">
      <div className="auth-wrapper">
        <div className="auth-header">
          <h1 className="auth-title">DORM SYSTEM</h1>
          <p className="auth-subtitle">Management Portal</p>
        </div>

        <div className="auth-card">
          <div className="tab-navigation">
            <button
              onClick={() => {
                setView('login');
                resetForm();
              }}
              className={`tab-button ${view === 'login' ? 'tab-active' : ''}`}
            >
              LOGIN
            </button>
            <button
              onClick={() => {
                setView('signup');
                resetForm();
              }}
              className={`tab-button ${view === 'signup' ? 'tab-active' : ''}`}
            >
              SIGN UP
            </button>
          </div>

          <div className="auth-content">
            {view === 'login' && (
              <Login
                formData={formData}
                handleInputChange={handleInputChange}
                handleSubmit={handleSubmit}
                setView={setView}
              />
            )}

            {view === 'signup' && (
              <Signup
                formData={formData}
                handleInputChange={handleInputChange}
                handleSubmit={handleSubmit}
              />
            )}

            {view === 'forgot' && (
              <ForgotPassword
                formData={formData}
                handleInputChange={handleInputChange}
                handleSubmit={handleSubmit}
                setView={setView}
              />
            )}
          </div>
        </div>

        <p className="auth-footer">
          © 2025 Dorm System. All rights reserved.
        </p>
      </div>
    </div>
  );
}