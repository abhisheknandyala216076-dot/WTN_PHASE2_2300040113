function ComparisonTable() {
  return (
    <section className="card">
      <div className="card-header">
        <h2>Pattern Comparison</h2>
        <span className="badge">Architecture</span>
      </div>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Aspect</th>
              <th>Normal Component</th>
              <th>Higher-Order Component (HOC)</th>
              <th>Render Props</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Definition</strong></td>
              <td>Standalone UI component consuming props directly.</td>
              <td>Function taking a component and returning an enhanced component.</td>
              <td>Component taking a function prop (<code>render</code>) to produce UI.</td>
            </tr>
            <tr>
              <td><strong>Primary Use Case</strong></td>
              <td>Page sections, buttons, cards, forms.</td>
              <td>Cross-cutting concerns: logging, auth guards, theming.</td>
              <td>Sharing stateful logic (filtering, mouse tracking, pagination) with flexible UI.</td>
            </tr>
            <tr>
              <td><strong>Composition Style</strong></td>
              <td>Direct JSX nesting.</td>
              <td>Wrapper chaining (<code>withLogger(StudentList)</code>).</td>
              <td>Inversion of control via callback prop inside JSX.</td>
            </tr>
            <tr>
              <td><strong>UI Flexibility</strong></td>
              <td>Fixed markup inside the component.</td>
              <td>Reuses wrapped component&rsquo;s existing UI.</td>
              <td>Caller has full control over how the data is rendered.</td>
            </tr>
            <tr>
              <td><strong>Trade-offs</strong></td>
              <td>Simple, but duplicates logic across components if reused.</td>
              <td>Wrapper hell and possible prop name collisions when stacked.</td>
              <td>Can create deep JSX nesting if overused.</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default ComparisonTable;
