import { useState } from 'react';

function CounterApp() {
  const [count, setCount] = useState(0);
  const [step, setStep] = useState(1);

  return (
    <section className="card">
      <div className="card-title">
        <h2>Counter App</h2>
        <span className="tag">useState</span>
      </div>

      <div className="counter-display" aria-live="polite">
        {count}
      </div>

      <div className="step-row">
        <label htmlFor="counter-step">Step Size:</label>
        <input
          id="counter-step"
          type="number"
          min="1"
          max="100"
          value={step}
          onChange={(e) => setStep(Math.max(1, Number(e.target.value) || 1))}
          style={{ maxWidth: '120px' }}
        />
      </div>

      <div className="btn-row">
        <button
          type="button"
          className="btn btn-primary"
          onClick={() => setCount((prev) => prev + step)}
        >
          + Increment ({step})
        </button>
        <button
          type="button"
          className="btn"
          onClick={() => setCount((prev) => prev - step)}
        >
          &minus; Decrement ({step})
        </button>
        <button
          type="button"
          className="btn btn-danger"
          onClick={() => setCount(0)}
        >
          Reset
        </button>
      </div>
    </section>
  );
}

export default CounterApp;
