import { Link } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext.jsx';
import { useStudents } from '../context/StudentContext.jsx';
import { useAuth } from '../context/AuthContext.jsx';

function Home() {
  const { theme } = useTheme();
  const { students } = useStudents();
  const { isAuthenticated } = useAuth();

  return (
    <div>
      <section className="card hero-card">
        <h1>Welcome to WTN Campus Portal</h1>
        <p>
          Day 20 lab demonstrating global state with React Context API and client-side routing with
          React Router v6.
        </p>
        <div style={{ display: 'flex', gap: '0.65rem', marginTop: '1.15rem', flexWrap: 'wrap' }}>
          <Link to="/student" className="btn" style={{ background: '#fff', color: '#0369a1' }}>
            Explore Students
          </Link>
          <Link to="/dashboard" className="btn" style={{ background: 'rgba(255,255,255,0.18)', color: '#fff', borderColor: 'rgba(255,255,255,0.35)' }}>
            Open Protected Dashboard
          </Link>
        </div>
      </section>

      <div className="grid-3">
        <div className="stat-tile">
          <div className="muted">Students (StudentContext)</div>
          <div className="stat-num">{students.length}</div>
        </div>
        <div className="stat-tile">
          <div className="muted">Current Theme (ThemeContext)</div>
          <div className="stat-num" style={{ textTransform: 'capitalize' }}>
            {theme}
          </div>
        </div>
        <div className="stat-tile">
          <div className="muted">Auth Status (AuthContext)</div>
          <div className="stat-num">{isAuthenticated ? 'Signed In' : 'Guest'}</div>
        </div>
      </div>
    </div>
  );
}

export default Home;
