import { useEffect, useRef, useState } from 'react';

function FunctionalLifecycleDemo({ onLog }) {
  const [count, setCount] = useState(0);
  const isFirstRender = useRef(true);

  useEffect(() => {
    onLog('hook', 'useEffect([]) — Component mounted (equivalent to componentDidMount)');
    return () => {
      onLog('hook', 'useEffect cleanup — Component unmounted (equivalent to componentWillUnmount)');
    };
  }, [onLog]);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    onLog('hook', `useEffect([count]) — count updated to ${count} (equivalent to componentDidUpdate)`);
  }, [count, onLog]);

  return (
    <div className="output-box" style={{ marginTop: '0.8rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span>
          <strong>Functional Counter:</strong> {count}
        </span>
        <button
          type="button"
          className="btn btn-blue"
          onClick={() => setCount((prev) => prev + 1)}
        >
          Update State (+1)
        </button>
      </div>
      <p className="muted" style={{ marginTop: '0.45rem' }}>
        Uses <code>useEffect</code> with empty deps, <code>[count]</code> deps, and a cleanup
        function.
      </p>
    </div>
  );
}

export default FunctionalLifecycleDemo;
