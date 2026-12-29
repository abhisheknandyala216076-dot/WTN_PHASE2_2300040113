function StudentCard({ student, isSelected, onSelect }) {
  const initials = student.name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .toUpperCase();

  return (
    <button
      type="button"
      className={`student-card ${isSelected ? 'selected' : ''}`}
      onClick={() => onSelect(student)}
      aria-pressed={isSelected}
    >
      <div className="card-avatar" aria-hidden="true">
        {initials}
      </div>
      <div className="card-body">
        <div className="card-name">{student.name}</div>
        <div className="card-meta">
          {student.id} &bull; {student.department}
        </div>
      </div>
      <span className="card-gpa">CGPA {student.cgpa}</span>
    </button>
  );
}

export default StudentCard;
