import React, { useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { CheckCircle } from 'lucide-react';
import './Auth.css';

const PasswordResetSuccess = () => {
  const navigate = useNavigate();

  useEffect(() => {
    // Auto redirect ke login setelah 5 detik
    const timer = setTimeout(() => {
      navigate('/login');
    }, 5000);

    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="auth-container">
      <div className="auth-card text-center">
        <div className="icon-wrapper">
          <CheckCircle size={64} className="success-icon" />
        </div>

        <div className="auth-header">
          <h2>Your password has been successfully reset</h2>
          <p>
            You can now log in with your new password. If you are not redirected automatically,
            click the button below.
          </p>
        </div>

        <Link to="/login" className="btn-primary">
          Login Now
        </Link>

        <p className="auth-footer redirect-info">
          Redirecting to login in 5 seconds...
        </p>
      </div>
    </div>
  );
};

export default PasswordResetSuccess;