function StudentList({ students, highlightTop }) {
  return (
    <section className="card">
      <div className="card-header">
        <h2>Student List</h2>
        <span className="badge">withLogger(StudentList)</span>
      </div>
      <ul className="item-list">
        {students.map((student) => (
          <li
            className="list-item"
            key={student.id}
            style={
              highlightTop && student.score >= 90
                ? { borderColor: '#7c3aed', background: '#f5f3ff' }
                : undefined
            }
          >
            <div>
              <strong>{student.name}</strong>
              <div className="muted">
                {student.id} &bull; {student.dept}
              </div>
            </div>
            <span className="badge">{student.score}%</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default StudentList;
