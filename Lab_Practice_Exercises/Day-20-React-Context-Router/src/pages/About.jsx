function About() {
  return (
    <section className="card">
      <h2>About This Application</h2>
      <p className="muted" style={{ marginTop: '0.5rem' }}>
        This React application demonstrates how to eliminate prop drilling using the Context API and
        how to configure client-side navigation and authentication guards with{' '}
        <code>react-router-dom</code> v6.
      </p>
      <ul style={{ marginTop: '1rem', paddingLeft: '1.25rem', lineHeight: '1.8' }}>
        <li>
          <strong>ThemeContext:</strong> Switches light/dark theme globally via CSS variables.
        </li>
        <li>
          <strong>StudentContext:</strong> Shares student records across Home, Student, and
          Dashboard routes.
        </li>
        <li>
          <strong>AuthContext:</strong> Manages login/logout session state in memory.
        </li>
        <li>
          <strong>ProtectedRoute:</strong> Redirects unauthenticated visitors from{' '}
          <code>/dashboard</code> to <code>/login</code> and preserves the intended path.
        </li>
      </ul>
    </section>
  );
}

export default About;
