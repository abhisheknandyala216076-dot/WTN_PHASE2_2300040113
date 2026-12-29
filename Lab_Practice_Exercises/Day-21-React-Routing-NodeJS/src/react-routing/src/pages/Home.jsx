import { Link } from 'react-router-dom';

function Home() {
  return (
    <section className="card">
      <span className="badge">Nested &amp; Dynamic Routing + Transitions</span>
      <h1 style={{ fontSize: '1.8rem', marginTop: '0.65rem' }}>
        React Routing Transitions Explorer
      </h1>
      <p className="muted" style={{ marginTop: '0.45rem', maxWidth: '680px' }}>
        Explore nested layout routes under <span className="code-chip">/students</span> using{' '}
        <span className="code-chip">&lt;Outlet /&gt;</span>, dynamic profile pages via{' '}
        <span className="code-chip">/students/:id</span>, and smooth CSS page transitions keyed on{' '}
        <span className="code-chip">location.pathname</span>.
      </p>
      <div style={{ display: 'flex', gap: '0.65rem', marginTop: '1.25rem', flexWrap: 'wrap' }}>
        <Link to="/students" className="btn btn-primary">
          Open Students Layout
        </Link>
        <Link to="/students/101" className="btn">
          Jump to Student #101
        </Link>
        <Link to="/node-api" className="btn">
          Node.js API Endpoints Guide
        </Link>
      </div>
    </section>
  );
}

export default Home;
