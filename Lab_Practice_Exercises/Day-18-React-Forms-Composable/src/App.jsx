import { useState } from 'react';
import { Card } from './components/ComposableUI.jsx';
import StudentRegistrationForm from './components/StudentRegistrationForm.jsx';
import SubmittedStudents from './components/SubmittedStudents.jsx';

function App() {
  const [activeMode, setActiveMode] = useState('controlled');
  const [students, setStudents] = useState([]);

  const handleRegister = (student) => {
    setStudents((prev) => [student, ...prev]);
  };

  return (
    <div className="container">
      <header className="hero">
        <div>
          <h1>Composable Components &amp; Forms Lab</h1>
          <p>Reusable student registration form implemented as controlled and uncontrolled modes.</p>
        </div>
        <span className="hero-badge">Day 18 &bull; React Forms</span>
      </header>

      <main className="layout">
        <Card title="Student Registration Form" badge="Reusable">
          <div className="tab-bar" role="tablist">
            <button
              type="button"
              role="tab"
              aria-selected={activeMode === 'controlled'}
              className={`tab-btn ${activeMode === 'controlled' ? 'active' : ''}`}
              onClick={() => setActiveMode('controlled')}
            >
              Controlled (useState)
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeMode === 'uncontrolled'}
              className={`tab-btn ${activeMode === 'uncontrolled' ? 'active' : ''}`}
              onClick={() => setActiveMode('uncontrolled')}
            >
              Uncontrolled (useRef)
            </button>
          </div>

          <StudentRegistrationForm
            key={activeMode}
            mode={activeMode}
            onRegister={handleRegister}
          />
        </Card>

        <SubmittedStudents students={students} onClear={() => setStudents([])} />
      </main>
    </div>
  );
}

export default App;
