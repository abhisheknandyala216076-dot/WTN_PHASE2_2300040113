import StudentCard from './StudentCard.jsx';

function StudentList({ students, selectedId, onSelectStudent }) {
  return (
    <section className="panel" aria-label="Student List">
      <div className="panel-header">
        <h2>Enrolled Students</h2>
        <span className="count-chip">{students.length} records</span>
      </div>
      <p style={{ color: 'var(--muted)', fontSize: '0.9rem', marginBottom: '1rem' }}>
        Click any student card to inspect their complete profile.
      </p>
      <div className="student-grid">
        {students.map((student) => (
          <StudentCard
            key={student.id}
            student={student}
            isSelected={student.id === selectedId}
            onSelect={onSelectStudent}
          />
        ))}
      </div>
    </section>
  );
}

export default StudentList;
