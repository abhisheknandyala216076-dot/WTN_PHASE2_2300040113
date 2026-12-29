import { Link, useLocation, useParams } from 'react-router-dom';
import STUDENTS from '../data/students.js';

function StudentDetail() {
  const { id } = useParams();
  const location = useLocation();
  const student = STUDENTS.find((item) => item.id === id);

  if (!student) {
    return (
      <section className="card page-transition" key={location.pathname}>
        <h2>Student Not Found</h2>
        <p className="muted" style={{ margin: '0.5rem 0 1rem' }}>
          No student record exists for dynamic parameter <span className="code-chip">id={id}</span>.
        </p>
        <Link to="/students" className="btn btn-primary">
          Back to Students Overview
        </Link>
      </section>
    );
  }

  return (
    <section className="card page-transition" key={location.pathname}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
        <div>
          <span className="badge">Dynamic Route: /students/{student.id}</span>
          <h2 style={{ fontSize: '1.5rem', marginTop: '0.45rem' }}>{student.name}</h2>
          <p className="muted">{student.department}</p>
        </div>
        <Link to="/students" className="btn">
          Overview
        </Link>
      </div>

      <div className="detail-grid">
        <div className="detail-box">
          <div className="detail-label">Student ID</div>
          <div className="detail-value">{student.id}</div>
        </div>
        <div className="detail-box">
          <div className="detail-label">Semester</div>
          <div className="detail-value">{student.semester}</div>
        </div>
        <div className="detail-box">
          <div className="detail-label">CGPA</div>
          <div className="detail-value">{student.cgpa} / 10</div>
        </div>
        <div className="detail-box">
          <div className="detail-label">Email</div>
          <div className="detail-value" style={{ fontSize: '0.9rem' }}>
            {student.email}
          </div>
        </div>
        <div className="detail-box" style={{ gridColumn: '1 / -1' }}>
          <div className="detail-label">Capstone Project</div>
          <div className="detail-value">{student.project}</div>
        </div>
      </div>
    </section>
  );
}

export default StudentDetail;
