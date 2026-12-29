import { useRef, useState } from 'react';

function UseRefDemo() {
  const inputRef = useRef(null);
  const boxRef = useRef(null);
  const [readValue, setReadValue] = useState('');
  const [boxInfo, setBoxInfo] = useState(null);
  const [highlighted, setHighlighted] = useState(false);

  const handleFocus = () => {
    inputRef.current?.focus();
  };

  const handleReadInput = () => {
    setReadValue(inputRef.current?.value ?? '');
  };

  const handleInspectBox = () => {
    if (!boxRef.current) return;
    const rect = boxRef.current.getBoundingClientRect();
    setBoxInfo({
      width: Math.round(rect.width),
      height: Math.round(rect.height),
    });
    boxRef.current.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  };

  const handleToggleHighlight = () => {
    if (!boxRef.current) return;
    const next = !highlighted;
    setHighlighted(next);
    boxRef.current.style.backgroundColor = next ? '#fef3c7' : '#f8fafc';
    boxRef.current.style.borderColor = next ? '#d97706' : '#cbd5e1';
  };

  return (
    <section className="card">
      <div className="card-header">
        <h2>useRef DOM Access Demo</h2>
        <span className="badge">useRef</span>
      </div>

      <div className="field">
        <label htmlFor="ref-input">Uncontrolled Input Field</label>
        <input
          id="ref-input"
          ref={inputRef}
          type="text"
          defaultValue="Hello from useRef!"
          placeholder="Click Focus Input to target this element"
        />
      </div>

      <div className="btn-row">
        <button type="button" className="btn btn-primary" onClick={handleFocus}>
          Focus Input
        </button>
        <button type="button" className="btn" onClick={handleReadInput}>
          Read Input Value
        </button>
      </div>

      <div className="output-box">
        <strong>Value read via ref:</strong> {readValue || '(click "Read Input Value")'}
      </div>

      <div ref={boxRef} className="dom-target-box">
        <strong>Target DOM Box</strong>
        <p className="muted" style={{ marginTop: '0.25rem' }}>
          Accessed directly via <code>boxRef.current</code> to inspect dimensions or apply inline
          styles without triggering extra DOM queries.
        </p>
        {boxInfo && (
          <p style={{ marginTop: '0.5rem', fontSize: '0.88rem' }}>
            Measured dimensions: <strong>{boxInfo.width}px</strong> &times;{' '}
            <strong>{boxInfo.height}px</strong>
          </p>
        )}
      </div>

      <div className="btn-row">
        <button type="button" className="btn" onClick={handleInspectBox}>
          Measure &amp; Scroll to Box
        </button>
        <button type="button" className="btn" onClick={handleToggleHighlight}>
          {highlighted ? 'Reset Box Style' : 'Highlight Box via Ref'}
        </button>
      </div>
    </section>
  );
}

export default UseRefDemo;
