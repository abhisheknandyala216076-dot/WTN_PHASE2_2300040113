import { useCallback, useState } from 'react';
import withLogger from './hoc/withLogger.jsx';
import StudentList from './components/StudentList.jsx';
import CourseList from './components/CourseList.jsx';
import ListRenderer from './components/ListRenderer.jsx';
import ComparisonTable from './components/ComparisonTable.jsx';

const LoggedStudentList = withLogger(StudentList, 'StudentList');
const LoggedCourseList = withLogger(CourseList, 'CourseList');

const STUDENTS = [
  { id: 'S101', name: 'Aarav Sharma', dept: 'CSE', score: 92 },
  { id: 'S102', name: 'Priya Nair', dept: 'IT', score: 87 },
  { id: 'S103', name: 'Sneha Kulkarni', dept: 'CSE', score: 95 },
  { id: 'S104', name: 'Rohan Verma', dept: 'ECE', score: 81 },
];

const COURSES = [
  { code: 'CS301', title: 'Spring Boot Microservices', instructor: 'Dr. Rao', credits: 4 },
  { code: 'CS302', title: 'Modern React & Hooks', instructor: 'Prof. Mehta', credits: 3 },
  { code: 'CS303', title: 'Node.js & REST APIs', instructor: 'Prof. Iyer', credits: 3 },
];

function App() {
  const [showStudents, setShowStudents] = useState(true);
  const [showCourses, setShowCourses] = useState(true);
  const [highlightTop, setHighlightTop] = useState(false);
  const [showCredits, setShowCredits] = useState(true);
  const [logs, setLogs] = useState([]);

  const handleLoggerEvent = useCallback((entry) => {
    setLogs((prev) => [entry, ...prev.slice(0, 29)]);
  }, []);

  return (
    <div className="container">
      <header className="hero">
        <div>
          <h1>HOC &amp; Render Props Lab</h1>
          <p>
            Reusable cross-cutting behavior with <code>withLogger</code> HOC and flexible rendering
            with <code>ListRenderer</code>.
          </p>
        </div>
        <span className="hero-badge">Day 19 &bull; Reusability Patterns</span>
      </header>

      <div className="toolbar">
        <button
          type="button"
          className="btn btn-primary"
          onClick={() => setHighlightTop((prev) => !prev)}
        >
          {highlightTop ? 'Disable' : 'Highlight'} Top Scorers (StudentList prop)
        </button>
        <button type="button" className="btn" onClick={() => setShowCredits((prev) => !prev)}>
          {showCredits ? 'Hide' : 'Show'} Credits (CourseList prop)
        </button>
        <button type="button" className="btn" onClick={() => setShowStudents((prev) => !prev)}>
          {showStudents ? 'Unmount' : 'Mount'} StudentList
        </button>
        <button type="button" className="btn" onClick={() => setShowCourses((prev) => !prev)}>
          {showCourses ? 'Unmount' : 'Mount'} CourseList
        </button>
      </div>

      <div className="grid-2">
        {showStudents ? (
          <LoggedStudentList
            students={STUDENTS}
            highlightTop={highlightTop}
            onLoggerEvent={handleLoggerEvent}
          />
        ) : (
          <section className="card">
            <p className="muted">StudentList is unmounted. Check the HOC logger below.</p>
          </section>
        )}

        {showCourses ? (
          <LoggedCourseList
            courses={COURSES}
            showCredits={showCredits}
            onLoggerEvent={handleLoggerEvent}
          />
        ) : (
          <section className="card">
            <p className="muted">CourseList is unmounted. Check the HOC logger below.</p>
          </section>
        )}
      </div>

      <section className="log-panel">
        <div className="card-header" style={{ marginBottom: 0 }}>
          <h2 style={{ color: '#f8fafc' }}>withLogger Live Console ({logs.length})</h2>
          <button type="button" className="btn" onClick={() => setLogs([])}>
            Clear
          </button>
        </div>
        {logs.length === 0 ? (
          <p style={{ color: '#94a3b8', marginTop: '0.6rem', fontSize: '0.88rem' }}>
            Waiting for lifecycle logs...
          </p>
        ) : (
          <div className="log-list">
            {logs.map((entry) => (
              <div className="log-row" key={entry.id}>
                <span style={{ color: '#94a3b8' }}>[{entry.timestamp}]</span>{' '}
                <strong style={{ color: '#c4b5fd' }}>{entry.displayName}</strong>{' '}
                <span style={{ color: '#38bdf8' }}>{entry.eventType}</span>{' '}
                {entry.details && <span>&mdash; {entry.details}</span>}
              </div>
            ))}
          </div>
        )}
      </section>

      <section className="card">
        <div className="card-header">
          <h2>Render Props Example: Same Logic, Two Different UIs</h2>
          <span className="badge badge-teal">ListRenderer</span>
        </div>
        <div className="grid-2" style={{ marginBottom: 0 }}>
          <div>
            <h3 style={{ fontSize: '0.98rem', marginBottom: '0.5rem' }}>
              Students rendered as compact rows
            </h3>
            <ListRenderer
              items={STUDENTS}
              filterKey="name"
              placeholder="Filter students by name..."
              render={({ items, totalCount }) => (
                <>
                  <p className="muted" style={{ marginBottom: '0.5rem' }}>
                    Matched {items.length} / {totalCount}
                  </p>
                  <ul className="item-list">
                    {items.map((s) => (
                      <li className="list-item" key={s.id}>
                        <span>{s.name}</span>
                        <span className="muted">
                          {s.dept} &bull; {s.score}%
                        </span>
                      </li>
                    ))}
                  </ul>
                </>
              )}
            />
          </div>

          <div>
            <h3 style={{ fontSize: '0.98rem', marginBottom: '0.5rem' }}>
              Courses rendered as chips
            </h3>
            <ListRenderer
              items={COURSES}
              filterKey="title"
              placeholder="Filter courses by title..."
              render={({ items, totalCount }) => (
                <>
                  <p className="muted" style={{ marginBottom: '0.5rem' }}>
                    Matched {items.length} / {totalCount}
                  </p>
                  <div className="pill-row">
                    {items.map((c) => (
                      <div className="course-chip" key={c.code}>
                        <strong>{c.code}</strong>: {c.title}
                      </div>
                    ))}
                  </div>
                </>
              )}
            />
          </div>
        </div>
      </section>

      <ComparisonTable />
    </div>
  );
}

export default App;
