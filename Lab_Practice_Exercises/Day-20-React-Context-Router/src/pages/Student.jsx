import { useState } from 'react';
import { useStudents } from '../context/StudentContext.jsx';

function Student() {
  const { students, addStudent } = useStudents();
  const [name, setName] = useState('');
  const [department, setDepartment] = useState('CSE');

  const handleAdd = (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    addStudent({ name: name.trim(), department, cgpa: 8.5 });
    setName('');
  };

  return (
    <section className="card">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2>Students Directory</h2>
        <span className="badge">StudentContext ({students.length})</span>
      </div>
      <p className="muted" style={{ marginTop: '0.3rem' }}>
        Adding a student updates the global Context count reflected immediately on Home and
        Dashboard.
      </p>

      <form
        onSubmit={handleAdd}
        style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap', marginTop: '1rem' }}
      >
        <input
          type="text"
          placeholder="New student name..."
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={{ flex: '1 1 220px' }}
        />
        <input
          type="text"
          placeholder="Department"
          value={department}
          onChange={(e) => setDepartment(e.target.value)}
          style={{ flex: '0 1 160px' }}
        />
        <button type="submit" className="btn btn-primary">
          Add to Context
        </button>
      </form>

      <div className="list-grid">
        {students.map((student) => (
          <article className="item-card" key={student.id}>
            <span className="badge">{student.id}</span>
            <h3 style={{ marginTop: '0.45rem' }}>{student.name}</h3>
            <p className="muted">
              {student.department} &bull; CGPA {student.cgpa}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Student;
