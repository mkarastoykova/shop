import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import './AuthModal.css';

export default function AuthModal({ onClose }) {
  const [mode, setMode] = useState('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login, register, loading } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    const result = mode === 'login'
      ? await login(email, password)
      : await register(name, email, password);
    if (result.success) onClose();
    else setError(result.error || 'Something went wrong');
  };

  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="auth-modal">
        <button className="modal-close" onClick={onClose}>
          <span className="material-icons">close</span>
        </button>
        <div className="auth-logo">
          <span className="logo-text">FASHION</span><span className="logo-days">DAYS</span>
        </div>

        <div className="auth-tabs">
          <button className={mode === 'login' ? 'active' : ''} onClick={() => setMode('login')}>Sign In</button>
          <button className={mode === 'register' ? 'active' : ''} onClick={() => setMode('register')}>Register</button>
        </div>

        <form onSubmit={handleSubmit} className="auth-form">
          {mode === 'register' && (
            <div className="form-group">
              <label>Full Name</label>
              <input type="text" value={name} onChange={e => setName(e.target.value)} placeholder="Your name" required />
            </div>
          )}
          <div className="form-group">
            <label>Email Address</label>
            <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="email@example.com" required />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="min. 6 characters" minLength={6} required />
          </div>
          {error && <p className="auth-error">{error}</p>}
          {mode === 'login' && <button type="button" className="forgot-link">Forgot password?</button>}
          <button type="submit" className="btn btn-primary btn-full" disabled={loading}>
            {loading ? 'Please wait...' : mode === 'login' ? 'Sign In' : 'Create Account'}
          </button>
          <p className="auth-terms">By continuing, you agree to our <a href="/terms">Terms</a> and <a href="/privacy">Privacy Policy</a>.</p>
        </form>

        <div className="social-auth">
          <p>Or continue with</p>
          <div className="social-auth-btns">
            <button className="social-auth-btn google" onClick={() => alert('Google OAuth - would connect to Google')}>
              <img src="https://www.google.com/favicon.ico" alt="Google" /> Google
            </button>
            <button className="social-auth-btn facebook" onClick={() => alert('Facebook OAuth - would connect to Facebook')}>
              FB Facebook
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
