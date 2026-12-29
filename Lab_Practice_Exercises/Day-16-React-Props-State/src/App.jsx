import CounterApp from './components/CounterApp.jsx';
import MarksCalculator from './components/MarksCalculator.jsx';
import StudentSearch from './components/StudentSearch.jsx';

function App() {
  return (
    <div className="app-container">
      <header className="hero">
        <div>
          <h1>React Props &amp; State Lab</h1>
          <p>Interactive demos for props, useState counter, marks calculator, and search filtering.</p>
        </div>
        <span className="hero-badge">Day 16 &bull; Props &amp; State</span>
      </header>

      <div className="grid-2">
        <CounterApp />
        <MarksCalculator />
      </div>

      <StudentSearch />
    </div>
  );
}

export default App;
