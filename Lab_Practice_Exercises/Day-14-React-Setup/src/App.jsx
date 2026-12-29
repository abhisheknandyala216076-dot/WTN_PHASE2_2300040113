import Welcome from './components/Welcome.jsx';

const studentInfo = {
  id: 'WTN2025-101',
  name: 'Aarav Sharma',
  department: 'Computer Science & Engineering',
  semester: 'Semester 6 (2022–2026)',
  email: 'aarav.sharma@university.edu',
  track: 'Wipro TalentNext Full Stack',
  college: 'National Institute of Technology',
};

const projectFiles = [
  {
    name: 'package.json',
    desc: 'Stores dependencies, devDependencies, and npm scripts (dev, build, preview).',
  },
  {
    name: 'index.html',
    desc: 'Single HTML entry point containing <div id="root"></div> and loading src/main.jsx.',
  },
  {
    name: 'public/',
    desc: 'Static assets served directly at the root URL (e.g., favicon.svg).',
  },
  {
    name: 'src/main.jsx',
    desc: 'JavaScript entry point that mounts <App /> into the DOM via createRoot().',
  },
  {
    name: 'src/App.jsx',
    desc: 'Root React component composing the layout and rendering <Welcome />.',
  },
  {
    name: 'vite.config.js',
    desc: 'Vite configuration enabling @vitejs/plugin-react for JSX and Fast Refresh.',
  },
];

function App() {
  return (
    <div className="app-shell">
      <header className="top-bar">
        <div className="brand">
          <span className="brand-dot" />
          student-react-app
        </div>
        <span className="badge">Day 14 &bull; Vite + React 18</span>
      </header>

      <main>
        <Welcome student={studentInfo} />

        <section className="structure-card">
          <h2>Key Files in This Vite React Project</h2>
          <div className="structure-list">
            {projectFiles.map((item) => (
              <div className="structure-item" key={item.name}>
                <code>{item.name}</code>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer className="footer-note">
        Wipro TalentNext Full Stack Lab &mdash; Day 14: Introduction to React &amp; Project Setup
      </footer>
    </div>
  );
}

export default App;
