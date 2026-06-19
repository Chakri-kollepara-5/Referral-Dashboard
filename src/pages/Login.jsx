import React, { useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import Cookies from 'js-cookie';
import { login } from '../utils/api';
import { LogIn, AlertCircle } from 'lucide-react';

export default function Login() {
  const navigate = useNavigate();
  
  const [email, setEmail] = useState('admin@example.com');
  const [password, setPassword] = useState('admin123');
  const [errorMsg, setErrorMsg] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const token = Cookies.get('jwt_token');
  if (token) {
    return <Navigate to="/" replace />;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setIsLoading(true);

    try {
      const receivedToken = await login(email, password);
      Cookies.set('jwt_token', receivedToken);
      navigate('/', { replace: true });
    } catch (err) {
      setErrorMsg('Invalid email or password');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="login-wrapper">
      <main className="card login-card animate-fade-in">
        <div className="login-header">
          <h1 className="login-brand">Go Business</h1>
          <p className="login-tagline">Sign in to open your referral dashboard.</p>
        </div>

        {errorMsg && (
          <div className="error-container" role="alert" style={{ marginBottom: '1.5rem', padding: '1rem' }}>
            <AlertCircle className="error-icon" style={{ width: '1.25rem', height: '1.25rem' }} />
            <div className="error-content">
              <p style={{ fontSize: '0.9rem', margin: 0, fontWeight: 500 }}>{errorMsg}</p>
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate>
          <div className="form-group">
            <label htmlFor="email-input" className="form-label">Email</label>
            <input
              id="email-input"
              type="email"
              className="form-control"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
            />
          </div>

          <div className="form-group" style={{ marginBottom: '2rem' }}>
            <label htmlFor="password-input" className="form-label">Password</label>
            <input
              id="password-input"
              type="password"
              className="form-control"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
            />
          </div>

          <button
            type="submit"
            className="btn-primary"
            disabled={isLoading}
          >
            {isLoading ? (
              <span className="spinner" style={{ width: '1.2rem', height: '1.2rem', borderWidth: '2px' }}></span>
            ) : (
              <>
                <LogIn size={18} />
                <span>Sign in</span>
              </>
            )}
          </button>
        </form>

        <div style={{ marginTop: '1.5rem', textAlign: 'center', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
          <p>Test Credentials:</p>
          <p style={{ fontFamily: 'monospace', marginTop: '0.25rem' }}>
            admin@example.com / admin123
          </p>
        </div>
      </main>
    </div>
  );
}
