import { Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import Home from './pages/Home.jsx';
import Student from './pages/Student.jsx';
import Courses from './pages/Courses.jsx';
import About from './pages/About.jsx';
import Login from './pages/Login.jsx';
import Dashboard from './pages/Dashboard.jsx';

function App() {
  return (
    <div className="app-layout">
      <Navbar />

      <main className="main-container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/student" element={<Student />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/about" element={<About />} />
          <Route path="/login" element={<Login />} />
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="*"
            element={
              <section className="card" style={{ textAlign: 'center' }}>
                <h2>404 &mdash; Page Not Found</h2>
                <p className="muted" style={{ marginTop: '0.4rem' }}>
                  Use the navigation bar above to return to a valid route.
                </p>
              </section>
            }
          />
        </Routes>
      </main>

      <footer className="footer">
        Day 20 &bull; Context API (`ThemeContext`, `StudentContext`, `AuthContext`) &amp; React
        Router v6
      </footer>
    </div>
  );
}

export default App;
