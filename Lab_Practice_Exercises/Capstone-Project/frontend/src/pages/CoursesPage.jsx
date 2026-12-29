import React, { useEffect, useState, useCallback } from 'react';
import { Plus, Search, Pencil, Trash2, X } from 'lucide-react';
import api, { extractErrorMessage } from '../services/api';
import { useAuth } from '../context/AuthContext';
import LoadingSpinner from '../components/LoadingSpinner';
import Toast from '../components/Toast';

const emptyCourse = {
  courseCode: '',
  title: '',
  description: '',
  department: 'Computer Science',
  credits: 3,
  facultyName: '',
  semester: 5,
  active: true,
};

const CoursesPage = () => {
  const { isStaff } = useAuth();
  const [courses, setCourses] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [toast, setToast] = useState(null);

  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyCourse);
  const [submitting, setSubmitting] = useState(false);

  const fetchCourses = useCallback(async (query = '') => {
    setLoading(true);
    setError('');
    try {
      const { data } = await api.get('/api/courses', {
        params: query ? { search: query } : undefined,
      });
      setCourses(data);
    } catch (err) {
      setError(extractErrorMessage(err, 'Failed to load courses'));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchCourses();
  }, [fetchCourses]);

  const openCreate = () => {
    setEditingId(null);
    setForm(emptyCourse);
    setModalOpen(true);
  };

  const openEdit = (course) => {
    setEditingId(course.id);
    setForm({
      courseCode: course.courseCode,
      title: course.title,
      description: course.description || '',
      department: course.department,
      credits: course.credits,
      facultyName: course.facultyName,
      semester: course.semester,
      active: course.active,
    });
    setModalOpen(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      if (editingId) {
        await api.put(`/api/courses/${editingId}`, form);
        setToast({ type: 'success', message: 'Course updated successfully' });
      } else {
        await api.post('/api/courses', form);
        setToast({ type: 'success', message: 'Course created successfully' });
      }
      setModalOpen(false);
      fetchCourses(search);
    } catch (err) {
      setToast({ type: 'error', message: extractErrorMessage(err) });
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id, title) => {
    if (!window.confirm(`Delete course "${title}"?`)) return;
    try {
      await api.delete(`/api/courses/${id}`);
      setToast({ type: 'success', message: 'Course deleted successfully' });
      fetchCourses(search);
    } catch (err) {
      setToast({ type: 'error', message: extractErrorMessage(err) });
    }
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1>Course Management</h1>
          <p>Browse course catalog. {isStaff ? 'You have ADMIN/FACULTY write permissions.' : 'Read-only access for STUDENT role.'}</p>
        </div>
        {isStaff && (
          <button type="button" className="btn btn-primary" onClick={openCreate}>
            <Plus size={18} /> Add Course
          </button>
        )}
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      <div className="card">
        <form
          className="toolbar"
          onSubmit={(e) => { e.preventDefault(); fetchCourses(search); }}
        >
          <div className="search-box">
            <Search size={17} />
            <input
              type="text"
              placeholder="Search by course code or title..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <button type="submit" className="btn btn-primary">Search</button>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => { setSearch(''); fetchCourses(''); }}
          >
            Reset
          </button>
        </form>

        {loading ? (
          <LoadingSpinner label="Loading courses..." />
        ) : courses.length === 0 ? (
          <p className="empty-state">No courses found.</p>
        ) : (
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Code</th>
                  <th>Title</th>
                  <th>Department</th>
                  <th>Faculty</th>
                  <th>Credits</th>
                  <th>Semester</th>
                  <th>Status</th>
                  {isStaff && <th>Actions</th>}
                </tr>
              </thead>
              <tbody>
                {courses.map((c) => (
                  <tr key={c.id}>
                    <td><code>{c.courseCode}</code></td>
                    <td>
                      <strong>{c.title}</strong>
                      {c.description && <div style={{ fontSize: '0.78rem', color: '#64748b' }}>{c.description}</div>}
                    </td>
                    <td>{c.department}</td>
                    <td>{c.facultyName}</td>
                    <td>{c.credits}</td>
                    <td>Sem {c.semester}</td>
                    <td>
                      <span className={`badge ${c.active ? 'badge-pass' : 'badge-muted'}`}>
                        {c.active ? 'ACTIVE' : 'INACTIVE'}
                      </span>
                    </td>
                    {isStaff && (
                      <td>
                        <div className="action-group">
                          <button type="button" className="btn btn-secondary btn-sm" onClick={() => openEdit(c)}>
                            <Pencil size={14} /> Edit
                          </button>
                          <button type="button" className="btn btn-danger btn-sm" onClick={() => handleDelete(c.id, c.title)}>
                            <Trash2 size={14} /> Delete
                          </button>
                        </div>
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {modalOpen && (
        <div className="modal-backdrop">
          <div className="modal-card">
            <div className="modal-header">
              <h2>{editingId ? 'Edit Course' : 'Add New Course'}</h2>
              <button type="button" className="btn btn-secondary btn-sm" onClick={() => setModalOpen(false)}>
                <X size={16} />
              </button>
            </div>
            <form onSubmit={handleSave}>
              <div className="form-grid">
                <div className="form-group">
                  <label>Course Code</label>
                  <input value={form.courseCode} onChange={(e) => setForm({ ...form, courseCode: e.target.value })} placeholder="CS504" required />
                </div>
                <div className="form-group">
                  <label>Department</label>
                  <input value={form.department} onChange={(e) => setForm({ ...form, department: e.target.value })} required />
                </div>
                <div className="form-group" style={{ gridColumn: '1 / -1' }}>
                  <label>Course Title</label>
                  <input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required />
                </div>
                <div className="form-group" style={{ gridColumn: '1 / -1' }}>
                  <label>Description</label>
                  <textarea rows={2} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
                </div>
                <div className="form-group">
                  <label>Faculty Name</label>
                  <input value={form.facultyName} onChange={(e) => setForm({ ...form, facultyName: e.target.value })} required />
                </div>
                <div className="form-group">
                  <label>Credits</label>
                  <select value={form.credits} onChange={(e) => setForm({ ...form, credits: Number(e.target.value) })}>
                    {[1, 2, 3, 4, 5, 6].map((cr) => <option key={cr} value={cr}>{cr}</option>)}
                  </select>
                </div>
                <div className="form-group">
                  <label>Semester</label>
                  <select value={form.semester} onChange={(e) => setForm({ ...form, semester: Number(e.target.value) })}>
                    {[1, 2, 3, 4, 5, 6, 7, 8].map((sem) => <option key={sem} value={sem}>Semester {sem}</option>)}
                  </select>
                </div>
                <div className="form-group">
                  <label>Status</label>
                  <select value={form.active ? 'true' : 'false'} onChange={(e) => setForm({ ...form, active: e.target.value === 'true' })}>
                    <option value="true">Active</option>
                    <option value="false">Inactive</option>
                  </select>
                </div>
              </div>
              <div className="modal-footer">
                <button type="button" className="btn btn-secondary" onClick={() => setModalOpen(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary" disabled={submitting}>
                  {submitting ? 'Saving...' : editingId ? 'Update Course' : 'Create Course'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <Toast toast={toast} onClose={() => setToast(null)} />
    </div>
  );
};

export default CoursesPage;
