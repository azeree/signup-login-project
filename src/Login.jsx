import React from 'react';

export default function Login({ formData, handleInputChange, handleSubmit, setView }) {
  return (
    <div className="form-container">
      <h2 className="form-title">Welcome Back</h2>
      <div className="form-fields">
        <div className="input-group">
          <label className="input-label">Email Address</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleInputChange}
            className="input-field"
            placeholder="you@example.com"
          />
        </div>

        <div className="input-group">
          <label className="input-label">Password</label>
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleInputChange}
            className="input-field"
            placeholder="••••••••"
          />
        </div>

        <div className="form-options">
          <label className="checkbox-label">
            <input type="checkbox" className="checkbox-input" />
            <span className="checkbox-text">Remember me</span>
          </label>
          <button
            onClick={() => setView('forgot')}
            className="link-button"
          >
            Forgot Password?
          </button>
        </div>

        <button onClick={handleSubmit} className="submit-button">
          Sign In
        </button>
      </div>
    </div>
  );
}
