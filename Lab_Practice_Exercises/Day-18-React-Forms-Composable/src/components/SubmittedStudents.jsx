import { Card } from './ComposableUI.jsx';

function SubmittedStudents({ students, onClear }) {
  return (
    <Card title="Submitted Registrations" badge={`${students.length} saved`}>
      {students.length === 0 ? (
        <div className="empty-state">
          No students registered yet. Submit either form to preview the summary card here.
        </div>
      ) : (
        <>
          <div className="submission-list">
            {students.map((student) => (
              <article className="submission-card" key={student.id}>
                <div className="submission-top">
                  <strong style={{ fontSize: '1.02rem' }}>{student.name}</strong>
                  <span
                    className={`badge ${
                      student.mode === 'Uncontrolled' ? 'badge-uncontrolled' : ''
                    }`}
                  >
                    {student.mode}
                  </span>
                </div>
                <div className="submission-meta">
                  <div>
                    Roll: <strong>{student.rollNumber}</strong>
                  </div>
                  <div>
                    Gender: <strong>{student.gender}</strong>
                  </div>
                  <div style={{ gridColumn: '1 / -1' }}>
                    Department: <strong>{student.department}</strong>
                  </div>
                  <div style={{ gridColumn: '1 / -1' }}>
                    Email: <strong>{student.email}</strong>
                  </div>
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row">
            <button type="button" className="btn" onClick={onClear}>
              Clear All Submissions
            </button>
          </div>
        </>
      )}
    </Card>
  );
}

export default SubmittedStudents;
