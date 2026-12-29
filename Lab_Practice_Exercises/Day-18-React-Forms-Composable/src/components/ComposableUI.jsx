export function FormField({ id, label, required, error, children }) {
  return (
    <div className="field">
      <label htmlFor={id}>
        {label} {required && <span className="req">*</span>}
      </label>
      {children}
      {error && <div className="error-text">{error}</div>}
    </div>
  );
}

export function Card({ title, badge, children }) {
  return (
    <section className="card">
      {(title || badge) && (
        <div className="summary-header">
          {title && <h2 style={{ fontSize: '1.15rem' }}>{title}</h2>}
          {badge && <span className="badge">{badge}</span>}
        </div>
      )}
      {children}
    </section>
  );
}
