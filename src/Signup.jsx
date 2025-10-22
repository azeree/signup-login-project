import React from 'react';

export default function Signup({ formData, handleInputChange, handleSubmit }) {
  return (
    <div className="form-container">
      <h2 className="form-title">Create Account</h2>
      <div className="form-fields">
        <div className="input-group">
          <label className="input-label">Full Name</label>
          <input
            type="text"
            name="fullName"
            value={formData.fullName}
            onChange={handleInputChange}
            className="input-field"
            placeholder="Haise Sasaki"
          />
        </div>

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

        <div className="input-group">
          <label className="input-label">Confirm Password</label>
          <input
            type="password"
            name="confirmPassword"
            value={formData.confirmPassword}
            onChange={handleInputChange}
            className="input-field"
            placeholder="••••••••"
          />
        </div>

        <button onClick={handleSubmit} className="submit-button">
          Create Account
        </button>
      </div>
    </div>
  );
}