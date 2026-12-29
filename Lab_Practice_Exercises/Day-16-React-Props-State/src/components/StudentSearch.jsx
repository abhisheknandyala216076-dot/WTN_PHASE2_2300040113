import { useState } from 'react';
import StudentCard from './StudentCard.jsx';

const STUDENTS = [
  { id: 'S101', name: 'Aarav Sharma', department: 'Computer Science', marks: 91 },
  { id: 'S102', name: 'Priya Nair', department: 'Information Technology', marks: 84 },
  { id: 'S103', name: 'Rohan Verma', department: 'Electronics', marks: 36 },
  { id: 'S104', name: 'Sneha Kulkarni', department: 'Computer Science', marks: 95 },
  { id: 'S105', name: 'Karthik Reddy', department: 'Data Science', marks: 78 },
  { id: 'S106', name: 'Meera Iyer', department: 'Information Technology', marks: 68 },
];

function StudentSearch() {
  const [query, setQuery] = useState('');
  const [departmentFilter, setDepartmentFilter] = useState('All');

  const departments = ['All', ...new Set(STUDENTS.map((s) => s.department))];

  const filteredStudents = STUDENTS.filter((student) => {
    const q = query.trim().toLowerCase();
    const matchesQuery =
      q === '' ||
      student.name.toLowerCase().includes(q) ||
      student.department.toLowerCase().includes(q) ||
      student.id.toLowerCase().includes(q);
    const matchesDept = departmentFilter === 'All' || student.department === departmentFilter;
    return matchesQuery && matchesDept;
  });

  return (
    <section className="card">
      <div className="card-title">
        <h2>Student Search &amp; Props Cards</h2>
        <span className="tag">
          Showing {filteredStudents.length} of {STUDENTS.length}
        </span>
      </div>

      <div className="search-bar">
        <input
          type="text"
          placeholder="Search by student name, ID, or department..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          aria-label="Search students"
        />
        <select
          value={departmentFilter}
          onChange={(e) => setDepartmentFilter(e.target.value)}
          aria-label="Filter by department"
        >
          {departments.map((dept) => (
            <option key={dept} value={dept}>
              {dept}
            </option>
          ))}
        </select>
        <button
          type="button"
          className="btn"
          onClick={() => {
            setQuery('');
            setDepartmentFilter('All');
          }}
        >
          Clear
        </button>
      </div>

      {filteredStudents.length === 0 ? (
        <div className="empty-state">No students match &ldquo;{query}&rdquo;.</div>
      ) : (
        <div className="student-cards-grid">
          {filteredStudents.map((student) => (
            <StudentCard
              key={student.id}
              studentId={student.id}
              studentName={student.name}
              department={student.department}
              marks={student.marks}
            />
          ))}
        </div>
      )}
    </section>
  );
}

export default StudentSearch;
