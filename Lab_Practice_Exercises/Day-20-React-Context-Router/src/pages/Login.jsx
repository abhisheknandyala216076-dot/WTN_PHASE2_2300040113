import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

function Login() {
  const [username, setUsername] = useState('aarav.sharma');
  const [password, setPassword] = useState('demo1234');
  const [error, setError] = useState('');
  const { login, isAuthenticated, user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const redirectTo = location.state?.from || '/dashboard';

  const handleSubmit = (e) => {
    e.preventDefault();
    const result = login(username, password);
    if (!result.ok) {
      setError(result.error);
      return;
    }
    navigate(redirectTo, { replace: true });
  };

  if (isAuthenticated) {
    return (
      <section className="card" style={{ maxWidth: '480px', margin: '0 auto' }}>
        <h2>Already Signed In</h2>
        <p className="muted" style={{ margin: '0.5rem 0 1rem' }}>
          You are logged in as <strong>{user.username}</strong>.
        </p>
        <button type="button" className="btn btn-primary" onClick={() => navigate('/dashboard')}>
          Go to Dashboard
        </button>
      </section>
    );
  }

  return (
    <section className="card" style={{ maxWidth: '460px', margin: '0 auto' }}>
      <h2>Student Login</h2>
      <p className="muted" style={{ marginTop: '0.25rem', marginBottom: '1rem' }}>
        Sign in to access the protected Student Dashboard. (Any password with 4+ chars works.)
      </p>

      {location.state?.from && (
        <div className="alert">
          You must sign in before visiting <code>{location.state.from}</code>.
        </div>
      )}

      {error && <div className="alert">{error}</div>}

      <form onSubmit={handleSubmit}>
        <div className="field">
          <label htmlFor="login-username">Username</label>
          <input
            id="login-username"
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
        </div>
        <div className="field">
          <label htmlFor="login-password">Password</label>
          <input
            id="login-password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>
        <button type="submit" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
          Sign In
        </button>
      </form>
    </section>
  );
}

export default Login;
