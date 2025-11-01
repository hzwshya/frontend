import React from 'react';
import { useLocation, Link } from 'react-router-dom';
import { Mail } from 'lucide-react';
import './Auth.css';

const CheckEmail = () => {
  const location = useLocation();
  const email = location.state?.email || 'your email';

  return (
    <div className="auth-container">
      <div className="auth-card text-center">
        <div className="icon-wrapper">
          <Mail size={64} className="mail-icon" />
        </div>

        <div className="auth-header">
          <h2>Check your email</h2>
          <p>
            We sent a password reset link to <strong>{email}</strong>
          </p>
        </div>

        <div className="email-instructions">
          <p>
            Didn't receive the email? Check your spam folder or{' '}
            <Link to="/forgot-password" className="resend-link">
              click here to resend
            </Link>
          </p>
        </div>

        <Link to="/login" className="btn-primary">
          Open Email
        </Link>

        <p className="auth-footer">
          <Link to="/login">← Back to log in</Link>
        </p>
      </div>
    </div>
  );
};

export default CheckEmail;