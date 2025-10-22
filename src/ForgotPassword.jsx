import React from 'react';

export default function ForgotPassword({ formData, handleInputChange, handleSubmit, setView }) {
  return (
    <div className="form-container">
      <h2 className="form-title">Reset Password</h2>
      <p className="form-description">
        Enter your email and we'll send you a reset link
      </p>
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

        <button onClick={handleSubmit} className="submit-button">
          Send Reset Link
        </button>

        <button
          onClick={() => setView('login')}
          className="secondary-button"
        >
          Back to Login
        </button>
      </div>
    </div>
  );
}