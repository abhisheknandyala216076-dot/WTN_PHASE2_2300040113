import { useState } from 'react';

function EventDemo() {
  const [clickCount, setClickCount] = useState(0);
  const [note, setNote] = useState('');
  const [submittedNotes, setSubmittedNotes] = useState([]);

  const handleSubmit = (event) => {
    event.preventDefault();
    const trimmed = note.trim();
    if (!trimmed) return;
    setSubmittedNotes((prev) => [
      { id: Date.now(), text: trimmed, time: new Date().toLocaleTimeString() },
      ...prev.slice(0, 3),
    ]);
    setNote('');
  };

  return (
    <section className="card">
      <div className="card-header">
        <h2>Event Handling Demo</h2>
        <span className="badge">onClick &bull; onChange &bull; onSubmit</span>
      </div>

      <div className="output-box" style={{ marginTop: 0, marginBottom: '0.9rem' }}>
        <strong>onClick Count:</strong> {clickCount}{' '}
        <button
          type="button"
          className="btn btn-primary"
          style={{ marginLeft: '0.6rem' }}
          onClick={() => setClickCount((c) => c + 1)}
        >
          Click Me
        </button>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="field">
          <label htmlFor="event-note">onChange + onSubmit Note</label>
          <input
            id="event-note"
            type="text"
            placeholder="Type a message and press Enter or Submit..."
            value={note}
            onChange={(e) => setNote(e.target.value)}
          />
        </div>
        <div className="muted">Live typed value: {note || '(empty)'}</div>
        <div className="btn-row">
          <button type="submit" className="btn btn-primary">
            Submit Note
          </button>
          <button type="button" className="btn" onClick={() => setSubmittedNotes([])}>
            Clear Notes
          </button>
        </div>
      </form>

      {submittedNotes.length > 0 && (
        <div className="output-box">
          <strong>Submitted Notes:</strong>
          <ul style={{ marginTop: '0.4rem', paddingLeft: '1.2rem' }}>
            {submittedNotes.map((item) => (
              <li key={item.id}>
                {item.text} <span className="muted">({item.time})</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}

export default EventDemo;
