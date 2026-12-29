function StudentCard({ studentId, studentName, department, marks }) {
  const passed = marks >= 40;

  return (
    <article className="props-card">
      <div className="props-card-top">
        <span className="student-id">{studentId}</span>
        <span className={`grade-badge ${passed ? 'grade-pass' : 'grade-fail'}`}>
          {passed ? 'Pass' : 'Fail'}
        </span>
      </div>
      <h3>{studentName}</h3>
      <p className="dept">{department}</p>
      <div className="marks-bar-wrap">
        <div className="marks-bar-label">
          <span>Marks</span>
          <span>{marks} / 100</span>
        </div>
        <div className="marks-bar-track">
          <div
            className={`marks-bar-fill ${passed ? '' : 'low'}`}
            style={{ width: `${Math.min(100, Math.max(0, marks))}%` }}
          />
        </div>
      </div>
    </article>
  );
}

export default StudentCard;
