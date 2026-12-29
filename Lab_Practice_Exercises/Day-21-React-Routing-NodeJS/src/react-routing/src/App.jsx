import { Link, NavLink, Route, Routes, useLocation } from 'react-router-dom';
import Home from './pages/Home.jsx';
import StudentsLayout from './pages/StudentsLayout.jsx';
import StudentDetail from './pages/StudentDetail.jsx';

function StudentsIndex() {
  return (
    <section className="card page-transition">
      <span className="badge">Index Child Route</span>
      <h2 style={{ marginTop: '0.5rem' }}>Select a Student Profile</h2>
      <p className="muted" style={{ marginTop: '0.4rem' }}>
        This panel renders inside the parent <span className="code-chip">StudentsLayout</span>{' '}
        component via <span className="code-chip">&lt;Outlet /&gt;</span>. Pick any student from the
        left sidebar to navigate to <span className="code-chip">/students/:id</span>.
      </p>
    </section>
  );
}

function NodeApiGuide() {
  return (
    <section className="card">
      <span className="badge">src/nodejs-server</span>
      <h2 style={{ marginTop: '0.5rem' }}>Companion Node.js JSON Server Endpoints</h2>
      <p className="muted" style={{ marginTop: '0.35rem' }}>
        Start the Node.js server from <span className="code-chip">src/nodejs-server/</span> using{' '}
        <span className="code-chip">node student-json-server.js</span> (default port 3001):
      </p>
      <div className="detail-grid">
        <div className="detail-box">
          <div className="detail-label">GET</div>
          <div className="detail-value">/api/students</div>
          <p className="muted" style={{ fontSize: '0.84rem' }}>Returns full JSON list with CORS headers.</p>
        </div>
        <div className="detail-box">
          <div className="detail-label">GET</div>
          <div className="detail-value">/api/students/101</div>
          <p className="muted" style={{ fontSize: '0.84rem' }}>Returns a single student or 404 JSON error.</p>
        </div>
        <div className="detail-box">
          <div className="detail-label">GET</div>
          <div className="detail-value">/health</div>
          <p className="muted" style={{ fontSize: '0.84rem' }}>Returns server status and timestamp.</p>
        </div>
      </div>
    </section>
  );
}

function App() {
  const location = useLocation();
  const topLevelKey = location.pathname.startsWith('/students') ? '/students' : location.pathname;

  return (
    <div>
      <header className="navbar">
        <div className="nav-inner">
          <Link to="/" className="brand">
            Day 21 &bull; Routing &amp; Node.js
          </Link>
          <nav className="nav-links" aria-label="Main navigation">
            <NavLink to="/" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`} end>
              Home
            </NavLink>
            <NavLink
              to="/students"
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
            >
              Students
            </NavLink>
            <NavLink
              to="/node-api"
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
            >
              Node API Guide
            </NavLink>
          </nav>
        </div>
      </header>

      <main className="container">
        <div key={topLevelKey} className="page-transition">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/students" element={<StudentsLayout />}>
              <Route index element={<StudentsIndex />} />
              <Route path=":id" element={<StudentDetail />} />
            </Route>
            <Route path="/node-api" element={<NodeApiGuide />} />
            <Route
              path="*"
              element={
                <section className="card">
                  <h2>404 &mdash; Route Not Found</h2>
                  <p className="muted" style={{ margin: '0.4rem 0 1rem' }}>
                    The requested URL does not match any route.
                  </p>
                  <Link to="/" className="btn btn-primary">
                    Return Home
                  </Link>
                </section>
              }
            />
          </Routes>
        </div>
      </main>
    </div>
  );
}

export default App;
