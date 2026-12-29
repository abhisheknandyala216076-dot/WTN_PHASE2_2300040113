function Welcome({ student }) {
  const initials = student.name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .toUpperCase();

  return (
    <section className="welcome-card" aria-label="Student Welcome Information">
      <div className="welcome-header">
        <div className="avatar" aria-hidden="true">
          {initials}
        </div>
        <div>
          <h1>Welcome, {student.name}!</h1>
          <p className="subtitle">
            First React application powered by Vite &mdash; fast HMR and modern ES modules.
          </p>
        </div>
      </div>

      <div className="info-grid">
        <div className="info-item">
          <div className="info-label">Student ID</div>
          <div className="info-value">{student.id}</div>
        </div>
        <div className="info-item">
          <div className="info-label">Department</div>
          <div className="info-value">{student.department}</div>
        </div>
        <div className="info-item">
          <div className="info-label">Batch / Semester</div>
          <div className="info-value">{student.semester}</div>
        </div>
        <div className="info-item">
          <div className="info-label">Email</div>
          <div className="info-value">{student.email}</div>
        </div>
        <div className="info-item">
          <div className="info-label">Track</div>
          <div className="info-value">{student.track}</div>
        </div>
        <div className="info-item">
          <div className="info-label">College</div>
          <div className="info-value">{student.college}</div>
        </div>
      </div>

      <div className="status-pill">
        <span className="status-dot" />
        React + Vite environment configured and running
      </div>
    </section>
  );
}

export default Welcome;
