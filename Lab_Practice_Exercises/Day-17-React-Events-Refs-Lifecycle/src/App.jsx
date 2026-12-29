import { useCallback, useState } from 'react';
import EventDemo from './components/EventDemo.jsx';
import UseRefDemo from './components/UseRefDemo.jsx';
import ClassLifecycleDemo from './components/ClassLifecycleDemo.jsx';
import FunctionalLifecycleDemo from './components/FunctionalLifecycleDemo.jsx';

function App() {
  const [showClassDemo, setShowClassDemo] = useState(true);
  const [showHookDemo, setShowHookDemo] = useState(true);
  const [logs, setLogs] = useState([]);

  const addLog = useCallback((source, message) => {
    const time = new Date().toLocaleTimeString();
    setLogs((prev) => [
      { id: `${Date.now()}-${Math.random()}`, source, message, time },
      ...prev.slice(0, 39),
    ]);
  }, []);

  return (
    <div className="container">
      <header className="hero">
        <div>
          <h1>Events, Refs &amp; Lifecycle Lab</h1>
          <p>
            Synthetic events, DOM access with useRef, and class lifecycle methods vs. useEffect.
          </p>
        </div>
        <span className="hero-badge">Day 17 &bull; React Internals</span>
      </header>

      <div className="grid-2">
        <EventDemo />
        <UseRefDemo />
      </div>

      <div className="grid-2">
        <section className="card">
          <div className="card-header">
            <h2>Class Component Lifecycle</h2>
            <span className="badge">Class</span>
          </div>
          <button
            type="button"
            className="btn"
            onClick={() => setShowClassDemo((prev) => !prev)}
          >
            {showClassDemo ? 'Unmount Class Component' : 'Mount Class Component'}
          </button>
          {showClassDemo ? (
            <ClassLifecycleDemo onLog={addLog} />
          ) : (
            <p className="muted" style={{ marginTop: '0.8rem' }}>
              Component is currently unmounted. Check the log below!
            </p>
          )}
        </section>

        <section className="card">
          <div className="card-header">
            <h2>Functional Component (useEffect)</h2>
            <span className="badge badge-blue">Hooks</span>
          </div>
          <button
            type="button"
            className="btn"
            onClick={() => setShowHookDemo((prev) => !prev)}
          >
            {showHookDemo ? 'Unmount Functional Component' : 'Mount Functional Component'}
          </button>
          {showHookDemo ? (
            <FunctionalLifecycleDemo onLog={addLog} />
          ) : (
            <p className="muted" style={{ marginTop: '0.8rem' }}>
              Component is currently unmounted. Check the log below!
            </p>
          )}
        </section>
      </div>

      <section className="log-panel" aria-label="Lifecycle Log">
        <div className="log-header">
          <h2>Visible Lifecycle Log ({logs.length} events)</h2>
          <button type="button" className="btn" onClick={() => setLogs([])}>
            Clear Log
          </button>
        </div>
        {logs.length === 0 ? (
          <p style={{ color: '#94a3b8', fontSize: '0.88rem' }}>No lifecycle events recorded yet.</p>
        ) : (
          <div className="log-list">
            {logs.map((entry) => (
              <div
                key={entry.id}
                className={`log-entry ${entry.source === 'class' ? 'class-log' : 'hook-log'}`}
              >
                <span style={{ color: '#94a3b8' }}>[{entry.time}]</span>{' '}
                <strong style={{ color: entry.source === 'class' ? '#fbbf24' : '#38bdf8' }}>
                  {entry.source === 'class' ? 'CLASS' : 'HOOK'}
                </strong>{' '}
                {entry.message}
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

export default App;
