import React, { useEffect, useState, useCallback } from 'react';
import { Plus, Pencil, Trash2, X, Award, CheckCircle2, XCircle, Bell, Check } from 'lucide-react';
import api, { extractErrorMessage } from '../services/api';
import { useAuth } from '../context/AuthContext';
import LoadingSpinner from '../components/LoadingSpinner';
import Toast from '../components/Toast';

const emptyMark = {
  studentId: '',
  studentCode: '',
  studentEmail: '',
  courseId: '',
  courseCode: '',
  courseTitle: '',
  marksObtained: 80,
  maxMarks: 100,
  semester: 5,
  examType: 'FINAL',
};

const MarksPage = () => {
  const { isStaff } = useAuth();
  const [marks, setMarks] = useState([]);
  const [summary, setSummary] = useState({ totalRecords: 0, averagePercentage: 0, gpa: 0, passedCount: 0, failedCount: 0 });
  const [notifications, setNotifications] = useState([]);
  const [students, setStudents] = useState([]);
  const [courses, setCourses] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [toast, setToast] = useState(null);

  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyMark);
  const [submitting, setSubmitting] = useState(false);

  const loadAll = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const [marksRes, summaryRes, notifRes] = await Promise.all([
        api.get('/api/marks'),
        api.get('/api/marks/summary'),
        api.get('/api/notifications'),
      ]);
      setMarks(marksRes.data);
      setSummary(summaryRes.data);
      setNotifications(notifRes.data);

      if (isStaff) {
        const [stuRes, crsRes] = await Promise.all([
          api.get('/api/students'),
          api.get('/api/courses'),
        ]);
        setStudents(stuRes.data);
        setCourses(crsRes.data);
      }
    } catch (err) {
      setError(extractErrorMessage(err, 'Failed to load marks data'));
    } finally {
      setLoading(false);
    }
  }, [isStaff]);

  useEffect(() => {
    loadAll();
  }, [loadAll]);

  const openCreate = () => {
    setEditingId(null);
    const firstStu = students[0];
    const firstCrs = courses[0];
    setForm({
      studentId: firstStu?.id || '',
      studentCode: firstStu?.studentCode || '',
      studentEmail: firstStu?.email || '',
      courseId: firstCrs?.id || '',
      courseCode: firstCrs?.courseCode || '',
      courseTitle: firstCrs?.title || '',
      marksObtained: 85,
      maxMarks: 100,
      semester: firstCrs?.semester || 5,
      examType: 'FINAL',
    });
    setModalOpen(true);
  };

  const openEdit = (m) => {
    setEditingId(m.id);
    setForm({
      studentId: m.studentId,
      studentCode: m.studentCode,
      studentEmail: m.studentEmail,
      courseId: m.courseId,
      courseCode: m.courseCode,
      courseTitle: m.courseTitle,
      marksObtained: m.marksObtained,
      maxMarks: m.maxMarks,
      semester: m.semester,
      examType: m.examType,
    });
    setModalOpen(true);
  };

  const handleSelectStudent = (sid) => {
    const s = students.find((item) => String(item.id) === String(sid));
    if (s) {
      setForm((prev) => ({
        ...prev,
        studentId: s.id,
        studentCode: s.studentCode,
        studentEmail: s.email,
      }));
    }
  };

  const handleSelectCourse = (cid) => {
    const c = courses.find((item) => String(item.id) === String(cid));
    if (c) {
      setForm((prev) => ({
        ...prev,
        courseId: c.id,
        courseCode: c.courseCode,
        courseTitle: c.title,
        semester: c.semester,
      }));
    }
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    const payload = {
      ...form,
      studentId: Number(form.studentId),
      courseId: Number(form.courseId),
      marksObtained: Number(form.marksObtained),
      maxMarks: Number(form.maxMarks),
      semester: Number(form.semester),
    };
    try {
      if (editingId) {
        await api.put(`/api/marks/${editingId}`, payload);
        setToast({ type: 'success', message: 'Marks updated & student notified' });
      } else {
        await api.post('/api/marks', payload);
        setToast({ type: 'success', message: 'Marks recorded & notification generated' });
      }
      setModalOpen(false);
      loadAll();
    } catch (err) {
      setToast({ type: 'error', message: extractErrorMessage(err) });
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this mark record?')) return;
    try {
      await api.delete(`/api/marks/${id}`);
      setToast({ type: 'success', message: 'Mark record deleted' });
      loadAll();
    } catch (err) {
      setToast({ type: 'error', message: extractErrorMessage(err) });
    }
  };

  const markNotifRead = async (id) => {
    try {
      await api.patch(`/api/notifications/${id}/read`);
      setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, readStatus: true } : n)));
    } catch (err) {
      setToast({ type: 'error', message: extractErrorMessage(err) });
    }
  };

  if (loading) return <LoadingSpinner label="Loading marks & GPA summary..." />;

  return (
    <div>
      <div className="page-header">
        <div>
          <h1>Marks, GPA & Notifications</h1>
          <p>{isStaff ? 'Publish marks and view all student performance & notifications.' : 'View your personal marks, GPA summary, and notifications.'}</p>
        </div>
        {isStaff && (
          <button type="button" className="btn btn-primary" onClick={openCreate}>
            <Plus size={18} /> Record Marks
          </button>
        )}
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon stat-amber"><Award size={22} /></div>
          <div>
            <div className="stat-value">{summary.gpa.toFixed(2)}</div>
            <div className="stat-label">Cumulative GPA (4.0)</div>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon stat-blue"><Award size={22} /></div>
          <div>
            <div className="stat-value">{summary.averagePercentage.toFixed(1)}%</div>
            <div className="stat-label">Average Percentage</div>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon stat-green"><CheckCircle2 size={22} /></div>
          <div>
            <div className="stat-value">{summary.passedCount}</div>
            <div className="stat-label">Passed Exams</div>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon stat-red"><XCircle size={22} /></div>
          <div>
            <div className="stat-value">{summary.failedCount}</div>
            <div className="stat-label">Failed Exams</div>
          </div>
        </div>
      </div>

      <div className="card" style={{ marginBottom: 24 }}>
        <div className="card-header">
          <h2>Marks Ledger</h2>
          <span className="badge badge-info">{marks.length} records</span>
        </div>

        {marks.length === 0 ? (
          <p className="empty-state">No marks recorded yet.</p>
        ) : (
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Student</th>
                  <th>Course</th>
                  <th>Exam</th>
                  <th>Score</th>
                  <th>%</th>
                  <th>Grade</th>
                  <th>Status</th>
                  {isStaff && <th>Actions</th>}
                </tr>
              </thead>
              <tbody>
                {marks.map((m) => (
                  <tr key={m.id}>
                    <td>
                      <code>{m.studentCode}</code>
                      <div style={{ fontSize: '0.78rem', color: '#64748b' }}>{m.studentEmail}</div>
                    </td>
                    <td>
                      <strong>{m.courseCode}</strong>
                      <div style={{ fontSize: '0.78rem', color: '#64748b' }}>{m.courseTitle}</div>
                    </td>
                    <td><span className="badge badge-muted">{m.examType} (Sem {m.semester})</span></td>
                    <td>{m.marksObtained} / {m.maxMarks}</td>
                    <td>{m.percentage.toFixed(1)}%</td>
                    <td><strong>{m.grade}</strong></td>
                    <td>
                      <span className={`badge ${m.status === 'PASS' ? 'badge-pass' : 'badge-fail'}`}>
                        {m.status}
                      </span>
                    </td>
                    {isStaff && (
                      <td>
                        <div className="action-group">
                          <button type="button" className="btn btn-secondary btn-sm" onClick={() => openEdit(m)}>
                            <Pencil size={14} /> Edit
                          </button>
                          <button type="button" className="btn btn-danger btn-sm" onClick={() => handleDelete(m.id)}>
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

      <div className="card">
        <div className="card-header">
          <h2><Bell size={18} /> Notification Feed</h2>
          <span className="badge badge-warn">
            {notifications.filter((n) => !n.readStatus).length} unread
          </span>
        </div>

        {notifications.length === 0 ? (
          <p className="empty-state">No notifications available.</p>
        ) : (
          <div className="notif-list">
            {notifications.map((n) => (
              <div key={n.id} className={`notif-item ${n.readStatus ? 'notif-read' : ''}`}>
                <div className="notif-head">
                  <span className="notif-title">{n.title}</span>
                  <span className={`badge ${n.type === 'STUDENT_REGISTERED' ? 'badge-pass' : 'badge-info'}`}>
                    {n.type}
                  </span>
                </div>
                <p className="notif-body">{n.message}</p>
                <div className="notif-meta">
                  <span>{n.recipientEmail} • {new Date(n.createdAt).toLocaleString()}</span>
                  {!n.readStatus && (
                    <button type="button" className="btn btn-secondary btn-sm" onClick={() => markNotifRead(n.id)}>
                      <Check size={13} /> Mark read
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {modalOpen && (
        <div className="modal-backdrop">
          <div className="modal-card">
            <div className="modal-header">
              <h2>{editingId ? 'Edit Mark Record' : 'Record New Marks'}</h2>
              <button type="button" className="btn btn-secondary btn-sm" onClick={() => setModalOpen(false)}>
                <X size={16} />
              </button>
            </div>
            <form onSubmit={handleSave}>
              <div className="form-grid">
                <div className="form-group">
                  <label>Student</label>
                  <select value={form.studentId} onChange={(e) => handleSelectStudent(e.target.value)} required>
                    {students.map((s) => (
                      <option key={s.id} value={s.id}>{s.studentCode} — {s.fullName}</option>
                    ))}
                  </select>
                </div>
                <div className="form-group">
                  <label>Course</label>
                  <select value={form.courseId} onChange={(e) => handleSelectCourse(e.target.value)} required>
                    {courses.map((c) => (
                      <option key={c.id} value={c.id}>{c.courseCode} — {c.title}</option>
                    ))}
                  </select>
                </div>
                <div className="form-group">
                  <label>Marks Obtained</label>
                  <input
                    type="number"
                    step="0.5"
                    min="0"
                    max={form.maxMarks}
                    value={form.marksObtained}
                    onChange={(e) => setForm({ ...form, marksObtained: e.target.value })}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Max Marks</label>
                  <input
                    type="number"
                    step="1"
                    min="1"
                    value={form.maxMarks}
                    onChange={(e) => setForm({ ...form, maxMarks: e.target.value })}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Exam Type</label>
                  <select value={form.examType} onChange={(e) => setForm({ ...form, examType: e.target.value })}>
                    <option value="FINAL">FINAL</option>
                    <option value="MIDTERM">MIDTERM</option>
                    <option value="INTERNAL">INTERNAL</option>
                    <option value="LAB">LAB</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Semester</label>
                  <select value={form.semester} onChange={(e) => setForm({ ...form, semester: Number(e.target.value) })}>
                    {[1, 2, 3, 4, 5, 6, 7, 8].map((sem) => (
                      <option key={sem} value={sem}>Semester {sem}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="modal-footer">
                <button type="button" className="btn btn-secondary" onClick={() => setModalOpen(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary" disabled={submitting}>
                  {submitting ? 'Saving...' : editingId ? 'Update Marks' : 'Publish Marks'}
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

export default MarksPage;
