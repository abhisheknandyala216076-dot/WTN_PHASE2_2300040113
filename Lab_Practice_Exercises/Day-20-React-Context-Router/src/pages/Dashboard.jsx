import { useAuth } from '../context/AuthContext.jsx';
import { useStudents } from '../context/StudentContext.jsx';
import { useTheme } from '../context/ThemeContext.jsx';

function Dashboard() {
  const { user, logout } = useAuth();
  const { students } = useStudents();
  const { theme } = useTheme();

  return (
    <div>
      <section className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem' }}>
          <div>
            <h2>Protected Student Dashboard</h2>
            <p className="muted">
              Welcome back, <strong>{user.username}</strong> ({user.studentId}) &bull; Signed in at{' '}
              {user.loginTime}
            </p>
          </div>
          <button type="button" className="btn" onClick={logout}>
            Sign Out
          </button>
        </div>

        <div className="grid-3">
          <div className="stat-tile">
            <div className="muted">Role</div>
            <div className="stat-num" style={{ fontSize: '1.45rem' }}>
              {user.role}
            </div>
          </div>
          <div className="stat-tile">
            <div className="muted">Enrolled Peers</div>
            <div className="stat-num" style={{ fontSize: '1.45rem' }}>
              {students.length}
            </div>
          </div>
          <div className="stat-tile">
            <div className="muted">Active Theme</div>
            <div className="stat-num" style={{ fontSize: '1.45rem', textTransform: 'capitalize' }}>
              {theme}
            </div>
          </div>
        </div>
      </section>

      <section className="card">
        <h3 style={{ marginBottom: '0.65rem' }}>Enrolled Cohort Snapshot (from StudentContext)</h3>
        <div className="list-grid">
          {students.map((s) => (
            <div className="item-card" key={s.id}>
              <strong>{s.name}</strong>
              <div className="muted">
                {s.id} &bull; {s.department} &bull; CGPA {s.cgpa}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Dashboard;
