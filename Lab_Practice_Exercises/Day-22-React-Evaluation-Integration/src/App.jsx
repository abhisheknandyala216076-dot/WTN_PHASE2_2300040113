import { useCallback, useEffect, useState } from 'react';
import StudentForm from './components/StudentForm.jsx';
import StudentTable from './components/StudentTable.jsx';
import INITIAL_MOCK_STUDENTS from './data/mockStudents.js';
import {
  API_BASE_URL,
  createStudent,
  deleteStudent,
  extractErrorMessage,
  getAllStudents,
  updateStudent,
} from './services/studentApi.js';

function App() {
  const [demoMode, setDemoMode] = useState(false);
  const [students, setStudents] = useState([]);
  const [mockStore, setMockStore] = useState(INITIAL_MOCK_STUDENTS);
  const [searchQuery, setSearchQuery] = useState('');
  const [editingStudent, setEditingStudent] = useState(null);

  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [busyId, setBusyId] = useState(null);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const showSuccess = (msg) => {
    setSuccess(msg);
    setTimeout(() => setSuccess(''), 3500);
  };

  const loadStudents = useCallback(async () => {
    setError('');
    setLoading(true);
    try {
      if (demoMode) {
        await new Promise((resolve) => setTimeout(resolve, 250));
        setStudents(mockStore);
      } else {
        const data = await getAllStudents();
        setStudents(data);
      }
    } catch (err) {
      setStudents([]);
      setError(extractErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }, [demoMode, mockStore]);

  useEffect(() => {
    loadStudents();
  }, [loadStudents]);

  const handleSaveStudent = async (payload) => {
    setError('');
    setSuccess('');
    setSubmitting(true);

    try {
      if (editingStudent) {
        if (demoMode) {
          const updated = { ...payload, id: editingStudent.id };
          setMockStore((prev) =>
            prev.map((item) => (item.id === editingStudent.id ? updated : item))
          );
          setStudents((prev) =>
            prev.map((item) => (item.id === editingStudent.id ? updated : item))
          );
        } else {
          const updated = await updateStudent(editingStudent.id, payload);
          setStudents((prev) =>
            prev.map((item) => (item.id === editingStudent.id ? updated : item))
          );
        }
        setEditingStudent(null);
        showSuccess('Student updated successfully.');
      } else {
        if (demoMode) {
          const nextId = mockStore.length
            ? Math.max(...mockStore.map((s) => Number(s.id) || 0)) + 1
            : 1;
          const created = { ...payload, id: nextId };
          setMockStore((prev) => [created, ...prev]);
          setStudents((prev) => [created, ...prev]);
        } else {
          const created = await createStudent(payload);
          setStudents((prev) => [created, ...prev]);
        }
        showSuccess('Student registered successfully.');
      }
      return true;
    } catch (err) {
      setError(extractErrorMessage(err));
      return false;
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteStudent = async (id) => {
    setError('');
    setSuccess('');
    setBusyId(id);

    try {
      if (demoMode) {
        await new Promise((resolve) => setTimeout(resolve, 200));
        setMockStore((prev) => prev.filter((item) => item.id !== id));
        setStudents((prev) => prev.filter((item) => item.id !== id));
      } else {
        await deleteStudent(id);
        setStudents((prev) => prev.filter((item) => item.id !== id));
      }
      if (editingStudent?.id === id) {
        setEditingStudent(null);
      }
      showSuccess('Student deleted successfully.');
    } catch (err) {
      setError(extractErrorMessage(err));
    } finally {
      setBusyId(null);
    }
  };

  const filteredStudents = students.filter((student) => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return true;
    return [student.name, student.rollNumber, student.department, student.email]
      .filter(Boolean)
      .some((val) => String(val).toLowerCase().includes(q));
  });

  return (
    <div className="app-container">
      <header className="hero">
        <div>
          <h1>Student Management System</h1>
          <p>Day 22 &bull; React Evaluation Mini-Project with Spring Boot Axios Integration</p>
        </div>

        <label className="mode-switch">
          <input
            type="checkbox"
            checked={demoMode}
            onChange={(e) => {
              setDemoMode(e.target.checked);
              setEditingStudent(null);
              setError('');
              setSuccess('');
            }}
          />
          Demo Mode (Mock Data)
        </label>
      </header>

      {demoMode && (
        <div className="banner banner-warning" role="status">
          <span>
            <strong>Demo Mode Active:</strong> Changes are stored in local browser memory instead of
            calling <code>{API_BASE_URL}</code>.
          </span>
          <button type="button" className="btn btn-sm" onClick={() => setDemoMode(false)}>
            Switch to Live API
          </button>
        </div>
      )}

      {error && (
        <div className="banner banner-error" role="alert">
          <span>{error}</span>
          <div style={{ display: 'flex', gap: '0.4rem' }}>
            <button type="button" className="btn btn-sm" onClick={loadStudents}>
              Retry
            </button>
            {!demoMode && (
              <button type="button" className="btn btn-sm" onClick={() => setDemoMode(true)}>
                Preview with Mock Data
              </button>
            )}
          </div>
        </div>
      )}

      {success && (
        <div className="banner banner-success" role="status">
          <span>{success}</span>
        </div>
      )}

      <main className="layout">
        <StudentForm
          editingStudent={editingStudent}
          onSave={handleSaveStudent}
          onCancelEdit={() => setEditingStudent(null)}
          submitting={submitting}
        />

        <StudentTable
          students={filteredStudents}
          loading={loading}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onRefresh={loadStudents}
          onEdit={setEditingStudent}
          onDelete={handleDeleteStudent}
          busyId={busyId}
        />
      </main>

      <footer className="api-meta">
        API Target: <code>{API_BASE_URL}</code> (configure via <code>VITE_API_BASE_URL</code> in{' '}
        <code>.env</code>)
      </footer>
    </div>
  );
}

export default App;
