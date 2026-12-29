import { useState } from 'react';

const initialMarks = {
  math: 78,
  java: 85,
  react: 82,
  database: 74,
};

function MarksCalculator() {
  const [marks, setMarks] = useState(initialMarks);

  const handleChange = (subject, value) => {
    const parsed = value === '' ? '' : Math.min(100, Math.max(0, Number(value)));
    setMarks((prev) => ({ ...prev, [subject]: parsed }));
  };

  const numericValues = Object.values(marks).map((v) => (v === '' ? 0 : Number(v)));
  const total = numericValues.reduce((sum, val) => sum + val, 0);
  const average = total / numericValues.length;
  const allSubjectsPassed = numericValues.every((val) => val >= 35);
  const isPass = average >= 40 && allSubjectsPassed;

  return (
    <section className="card">
      <div className="card-title">
        <h2>Marks Calculator</h2>
        <span className="tag">Derived State</span>
      </div>

      <div className="subject-grid">
        <div className="field">
          <label htmlFor="m-math">Mathematics</label>
          <input
            id="m-math"
            type="number"
            min="0"
            max="100"
            value={marks.math}
            onChange={(e) => handleChange('math', e.target.value)}
          />
        </div>
        <div className="field">
          <label htmlFor="m-java">Java / Spring</label>
          <input
            id="m-java"
            type="number"
            min="0"
            max="100"
            value={marks.java}
            onChange={(e) => handleChange('java', e.target.value)}
          />
        </div>
        <div className="field">
          <label htmlFor="m-react">React JS</label>
          <input
            id="m-react"
            type="number"
            min="0"
            max="100"
            value={marks.react}
            onChange={(e) => handleChange('react', e.target.value)}
          />
        </div>
        <div className="field">
          <label htmlFor="m-db">Database</label>
          <input
            id="m-db"
            type="number"
            min="0"
            max="100"
            value={marks.database}
            onChange={(e) => handleChange('database', e.target.value)}
          />
        </div>
      </div>

      <div className="btn-row">
        <button type="button" className="btn" onClick={() => setMarks(initialMarks)}>
          Reset Sample Marks
        </button>
        <button
          type="button"
          className="btn"
          onClick={() => setMarks({ math: 28, java: 32, react: 45, database: 39 })}
        >
          Try Fail Scenario
        </button>
      </div>

      <div className={`result-banner ${isPass ? 'pass' : 'fail'}`}>
        <div>
          <div className="result-label">Total</div>
          <div className="result-value">{total} / 400</div>
        </div>
        <div>
          <div className="result-label">Average</div>
          <div className="result-value">{average.toFixed(1)}%</div>
        </div>
        <div>
          <div className="result-label">Result</div>
          <div className="result-value status-text">{isPass ? 'PASS' : 'FAIL'}</div>
        </div>
      </div>
    </section>
  );
}

export default MarksCalculator;
