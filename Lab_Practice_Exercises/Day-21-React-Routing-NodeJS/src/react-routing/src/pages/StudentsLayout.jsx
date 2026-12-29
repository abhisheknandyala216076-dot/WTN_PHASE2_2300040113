import { NavLink, Outlet } from 'react-router-dom';
import STUDENTS from '../data/students.js';

function StudentsLayout() {
  return (
    <div className="students-layout">
      <aside className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h2 style={{ fontSize: '1.1rem' }}>Students</h2>
          <span className="badge">{STUDENTS.length}</span>
        </div>
        <p className="muted" style={{ fontSize: '0.84rem', marginTop: '0.2rem' }}>
          Nested route layout with <code>&lt;Outlet /&gt;</code>
        </p>

        <nav className="sidebar-list" aria-label="Student profiles">
          {STUDENTS.map((student) => (
            <NavLink
              key={student.id}
              to={`/students/${student.id}`}
              className={({ isActive }) => `student-nav-item ${isActive ? 'active' : ''}`}
            >
              <strong>{student.name}</strong>
              <div className="muted" style={{ fontSize: '0.8rem' }}>
                ID: {student.id} &bull; {student.department}
              </div>
            </NavLink>
          ))}
        </nav>
      </aside>

      <div>
        <Outlet />
      </div>
    </div>
  );
}

export default StudentsLayout;
