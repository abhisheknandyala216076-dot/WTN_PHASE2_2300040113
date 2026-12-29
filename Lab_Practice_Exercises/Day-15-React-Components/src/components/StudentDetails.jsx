function StudentDetails({ student }) {
  if (!student) {
    return (
      <aside className="panel details-sticky" aria-label="Student Details">
        <div className="details-empty">
          <h2>Student Details</h2>
          <p style={{ marginTop: '0.5rem' }}>Select a student card from the list to view details.</p>
        </div>
      </aside>
    );
  }

  const initials = student.name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .toUpperCase();

  return (
    <aside className="panel details-sticky" aria-label="Student Details">
      <div className="panel-header">
        <h2>Student Details</h2>
        <span className="count-chip">{student.id}</span>
      </div>

      <div className="details-hero">
        <div className="details-avatar" aria-hidden="true">
          {initials}
        </div>
        <div>
          <h3 style={{ fontSize: '1.25rem' }}>{student.name}</h3>
          <p style={{ color: 'var(--muted)', fontSize: '0.9rem' }}>{student.department}</p>
        </div>
      </div>

      <div className="details-list">
        <div className="detail-row">
          <span className="detail-label">Semester</span>
          <span className="detail-value">{student.semester}</span>
        </div>
        <div className="detail-row">
          <span className="detail-label">Email</span>
          <span className="detail-value">{student.email}</span>
        </div>
        <div className="detail-row">
          <span className="detail-label">Phone</span>
          <span className="detail-value">{student.phone}</span>
        </div>
        <div className="detail-row">
          <span className="detail-label">CGPA</span>
          <span className="detail-value">{student.cgpa} / 10</span>
        </div>
        <div className="detail-row">
          <span className="detail-label">Attendance</span>
          <span className="detail-value">{student.attendance}</span>
        </div>
      </div>

      <div style={{ marginTop: '1.15rem' }}>
        <span className="detail-label" style={{ fontSize: '0.85rem' }}>
          Technical Skills
        </span>
        <div className="skills-wrap">
          {student.skills.map((skill) => (
            <span className="skill-chip" key={skill}>
              {skill}
            </span>
          ))}
        </div>
      </div>
    </aside>
  );
}

export default StudentDetails;
