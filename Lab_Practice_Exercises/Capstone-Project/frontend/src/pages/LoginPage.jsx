import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { GraduationCap, LogIn, ShieldCheck } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { extractErrorMessage } from '../services/api';

const LoginPage = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const redirectPath = location.state?.from?.pathname || '/dashboard';

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await login(username, password);
      navigate(redirectPath, { replace: true });
    } catch (err) {
      setError(extractErrorMessage(err, 'Invalid username or password'));
    } finally {
      setLoading(false);
    }
  };

  const fillDemo = (u, p) => {
    setUsername(u);
    setPassword(p);
    setError('');
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-logo">
          <div className="brand-icon">
            <GraduationCap size={22} />
          </div>
          <div>
            <div style={{ fontWeight: 700, fontSize: '1.1rem' }}>EduSphere Capstone</div>
            <div style={{ fontSize: '0.8rem', color: '#64748b' }}>Spring Cloud + React + JWT + Kafka</div>
          </div>
        </div>

        <h1>Sign in to your account</h1>
        <p className="auth-sub">Authenticate via JWT issued by <code>student-service</code></p>

        {error && <div className="alert alert-error">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="username">Username</label>
            <input
              id="username"
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="e.g., admin, faculty, or aarav"
              required
              autoFocus
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password"
              required
            />
          </div>

          <button type="submit" className="btn btn-primary btn-block" disabled={loading}>
            <LogIn size={17} />
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>

        <div className="demo-box">
          <h4>
            <ShieldCheck size={14} style={{ verticalAlign: 'middle', marginRight: 6 }} />
            Demo Credentials (click to autofill)
          </h4>
          <div className="demo-row">
            <span><span className="role-badge role-admin">ADMIN</span> <code>admin / admin123</code></span>
            <button type="button" className="btn btn-secondary btn-sm" onClick={() => fillDemo('admin', 'admin123')}>Use</button>
          </div>
          <div className="demo-row">
            <span><span className="role-badge role-faculty">FACULTY</span> <code>faculty / faculty123</code></span>
            <button type="button" className="btn btn-secondary btn-sm" onClick={() => fillDemo('faculty', 'faculty123')}>Use</button>
          </div>
          <div className="demo-row">
            <span><span className="role-badge role-student">STUDENT</span> <code>aarav / student123</code></span>
            <button type="button" className="btn btn-secondary btn-sm" onClick={() => fillDemo('aarav', 'student123')}>Use</button>
          </div>
        </div>

        <p className="auth-footer">
          New student? <Link to="/register">Create a student account</Link>
        </p>
      </div>
    </div>
  );
};

export default LoginPage;
