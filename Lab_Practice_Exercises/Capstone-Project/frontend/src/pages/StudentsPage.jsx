import React, { useEffect, useState, useCallback } from 'react';
import { Plus, Search, Pencil, Trash2, X } from 'lucide-react';
import api, { extractErrorMessage } from '../services/api';
import { useAuth } from '../context/AuthContext';
import LoadingSpinner from '../components/LoadingSpinner';
import Toast from '../components/Toast';

const emptyForm = {
  studentCode: '',
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  department: 'Computer Science',
  semester: 1,
  enrollmentDate: new Date().toISOString().slice(0, 10),
};

const StudentsPage = () => {
  const { isAdmin, isStaff } = useAuth();
  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [toast, setToast] = useState(null);

  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [submitting, setSubmitting] = useState(false);

  const fetchStudents = useCallback(async (query = '') => {
    setLoading(true);
    setError('');
    try {
      const { data } = await api.get('/api/students', {
        params: query ? { search: query } : undefined,
      });
      setStudents(data);
    } catch (err) {
      setError(extractErrorMessage(err, 'Failed to load students'));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchStudents();
  }, [fetchStudents]);

  const handleSearch = (e) => {
    e.preventDefault();
    fetchStudents(search);
  };

  const openCreateModal = () => {
    setEditingId(null);
    setForm(emptyForm);
    setModalOpen(true);
  };

  const openEditModal = (student) => {
    setEditingId(student.id);
    setForm({
      studentCode: student.studentCode || '',
      firstName: student.firstName || '',
      lastName: student.lastName || '',
      email: student.email || '',
      phone: student.phone || '',
      department: student.department || 'Computer Science',
      semester: student.semester || 1,
      enrollmentDate: student.enrollmentDate || new Date().toISOString().slice(0, 10),
    });
    setModalOpen(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      if (editingId) {
        await api.put(`/api/students/${editingId}`, form);
        setToast({ type: 'success', message: 'Student updated successfully' });
      } else {
        await api.post('/api/students', form);
        setToast({ type: 'success', message: 'Student created & Kafka event emitted' });
      }
      setModalOpen(false);
      fetchStudents(search);
    } catch (err) {
      setToast({ type: 'error', message: extractErrorMessage(err) });
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id, name) => {
    if (!window.confirm(`Delete student "${name}"?`)) return;
    try {
      await api.delete(`/api/students/${id}`);
      setToast({ type: 'success', message: 'Student deleted successfully' });
      fetchStudents(search);
    } catch (err) {
      setToast({ type: 'error', message: extractErrorMessage(err) });
    }
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1>Students Management</h1>
          <p>Search, add, update, and manage student profiles (ADMIN/FACULTY write; ADMIN delete).</p>
        </div>
        {isStaff && (
          <button type="button" className="btn btn-primary" onClick={openCreateModal}>
            <Plus size={18} /> Add Student
          </button>
        )}
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      <div className="card">
        <form className="toolbar" onSubmit={handleSearch}>
          <div className="search-box">
            <Search size={17} />
            <input
              type="text"
              placeholder="Search by name, student code, email, or department..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <button type="submit" className="btn btn-primary">Search</button>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => { setSearch(''); fetchStudents(''); }}
          >
            Reset
          </button>
        </form>

        {loading ? (
          <LoadingSpinner label="Loading students..." />
        ) : students.length === 0 ? (
          <p className="empty-state">No students found matching your search.</p>
        ) : (
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Code</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Department</th>
                  <th>Semester</th>
                  <th>Enrolled</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {students.map((s) => (
                  <tr key={s.id}>
                    <td><code>{s.studentCode}</code></td>
                    <td><strong>{s.fullName}</strong></td>
                    <td>{s.email}</td>
                    <td>{s.department}</td>
                    <td><span className="badge badge-info">Sem {s.semester}</span></td>
                    <td>{s.enrollmentDate}</td>
                    <td>
                      <div className="action-group">
                        {isStaff && (
                          <button type="button" className="btn btn-secondary btn-sm" onClick={() => openEditModal(s)}>
                            <Pencil size={14} /> Edit
                          </button>
                        )}
                        {isAdmin && (
                          <button type="button" className="btn btn-danger btn-sm" onClick={() => handleDelete(s.id, s.fullName)}>
                            <Trash2 size={14} /> Delete
                          </button>
                        )}
                      </div>
                    </td>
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
              <h2>{editingId ? 'Edit Student' : 'Add New Student'}</h2>
              <button type="button" className="btn btn-secondary btn-sm" onClick={() => setModalOpen(false)}>
                <X size={16} />
              </button>
            </div>
            <form onSubmit={handleSave}>
              <div className="form-grid">
                <div className="form-group">
                  <label>Student Code (auto if blank)</label>
                  <input
                    value={form.studentCode}
                    onChange={(e) => setForm({ ...form, studentCode: e.target.value })}
                    placeholder="STU-2026-005"
                  />
                </div>
                <div className="form-group">
                  <label>Enrollment Date</label>
                  <input
                    type="date"
                    value={form.enrollmentDate}
                    onChange={(e) => setForm({ ...form, enrollmentDate: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label>First Name</label>
                  <input
                    value={form.firstName}
                    onChange={(e) => setForm({ ...form, firstName: e.target.value })}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Last Name</label>
                  <input
                    value={form.lastName}
                    onChange={(e) => setForm({ ...form, lastName: e.target.value })}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Email</label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Phone</label>
                  <input
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label>Department</label>
                  <input
                    value={form.department}
                    onChange={(e) => setForm({ ...form, department: e.target.value })}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Semester</label>
                  <select
                    value={form.semester}
                    onChange={(e) => setForm({ ...form, semester: Number(e.target.value) })}
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 8].map((sem) => (
                      <option key={sem} value={sem}>Semester {sem}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="modal-footer">
                <button type="button" className="btn btn-secondary" onClick={() => setModalOpen(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary" disabled={submitting}>
                  {submitting ? 'Saving...' : editingId ? 'Update Student' : 'Create Student'}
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

export default StudentsPage;
