import React, { useEffect, useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import {
  Users,
  BookOpen,
  Award,
  Bell,
  TrendingUp,
  AlertTriangle,
  Check,
} from 'lucide-react';
import api, { extractErrorMessage } from '../services/api';
import { useAuth } from '../context/AuthContext';
import LoadingSpinner from '../components/LoadingSpinner';
import Toast from '../components/Toast';

const DashboardPage = () => {
  const { user, isStaff, isStudent } = useAuth();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [toast, setToast] = useState(null);

  const [studentsCount, setStudentsCount] = useState(0);
  const [coursesCount, setCoursesCount] = useState(0);
  const [summary, setSummary] = useState({ totalRecords: 0, averagePercentage: 0, gpa: 0, passedCount: 0, failedCount: 0 });
  const [notifications, setNotifications] = useState([]);
  const [fallbackMessage, setFallbackMessage] = useState('');

  const loadDashboard = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const requests = [
        api.get('/api/courses'),
        api.get('/api/marks/summary'),
        api.get('/api/notifications'),
      ];
      if (isStaff) {
        requests.push(api.get('/api/students'));
      } else if (user?.studentId) {
        requests.push(api.get(`/api/students/${user.studentId}/dashboard`));
      }

      const results = await Promise.allSettled(requests);

      if (results[0].status === 'fulfilled') setCoursesCount(results[0].value.data.length);
      if (results[1].status === 'fulfilled') setSummary(results[1].value.data);
      if (results[2].status === 'fulfilled') setNotifications(results[2].value.data.slice(0, 5));

      if (results[3] && results[3].status === 'fulfilled') {
        if (isStaff) {
          setStudentsCount(results[3].value.data.length);
        } else {
          const dash = results[3].value.data;
          if (dash.courseServiceFallback || dash.marksServiceFallback) {
            setFallbackMessage(dash.message);
          }
        }
      }
    } catch (err) {
      setError(extractErrorMessage(err, 'Failed to load dashboard data'));
    } finally {
      setLoading(false);
    }
  }, [isStaff, user?.studentId]);

  useEffect(() => {
    loadDashboard();
  }, [loadDashboard]);

  const markRead = async (id) => {
    try {
      await api.patch(`/api/notifications/${id}/read`);
      setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, readStatus: true } : n)));
      setToast({ type: 'success', message: 'Notification marked as read' });
    } catch (err) {
      setToast({ type: 'error', message: extractErrorMessage(err) });
    }
  };

  if (loading) return <LoadingSpinner label="Aggregating microservices data..." />;

  return (
    <div>
      <div className="page-header">
        <div>
          <h1>Welcome back, {user?.fullName || user?.username}</h1>
          <p>
            Signed in as <strong>{user?.email}</strong>
            {user?.studentCode ? ` • ID: ${user.studentCode}` : ''}
          </p>
        </div>
        <button type="button" className="btn btn-secondary" onClick={loadDashboard}>
          Refresh Data
        </button>
      </div>

      {error && <div className="alert alert-error">{error}</div>}
      {fallbackMessage && (
        <div className="alert alert-warn">
          <AlertTriangle size={18} />
          <span>{fallbackMessage}</span>
        </div>
      )}

      <div className="stats-grid">
        {isStaff && (
          <div className="stat-card">
            <div className="stat-icon stat-blue"><Users size={22} /></div>
            <div>
              <div className="stat-value">{studentsCount}</div>
              <div className="stat-label">Registered Students</div>
            </div>
          </div>
        )}
        <div className="stat-card">
          <div className="stat-icon stat-green"><BookOpen size={22} /></div>
          <div>
            <div className="stat-value">{coursesCount}</div>
            <div className="stat-label">Available Courses</div>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon stat-amber"><Award size={22} /></div>
          <div>
            <div className="stat-value">{summary.gpa.toFixed(2)}</div>
            <div className="stat-label">{isStudent ? 'My GPA (4.0 Scale)' : 'Average GPA'}</div>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon stat-blue"><TrendingUp size={22} /></div>
          <div>
            <div className="stat-value">{summary.averagePercentage.toFixed(1)}%</div>
            <div className="stat-label">Pass: {summary.passedCount} / Fail: {summary.failedCount}</div>
          </div>
        </div>
      </div>

      <div className="two-col-grid">
        <div className="card">
          <div className="card-header">
            <h2><Bell size={18} /> Recent Notifications (Kafka + Marks)</h2>
            <span className="badge badge-info">{notifications.length}</span>
          </div>

          {notifications.length === 0 ? (
            <p className="empty-state">No notifications yet. Register a student or publish marks to generate events.</p>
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
                    <span>{new Date(n.createdAt).toLocaleString()}</span>
                    {!n.readStatus && (
                      <button type="button" className="btn btn-secondary btn-sm" onClick={() => markRead(n.id)}>
                        <Check size={13} /> Mark read
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="card">
          <div className="card-header">
            <h2>Quick Navigation</h2>
          </div>
          <div className="quick-links">
            {isStaff && (
              <Link to="/students" className="quick-link">
                <Users size={18} /> Manage Students
              </Link>
            )}
            <Link to="/courses" className="quick-link">
              <BookOpen size={18} /> Browse Courses
            </Link>
            <Link to="/marks" className="quick-link">
              <Award size={18} /> {isStaff ? 'Manage Marks & GPA' : 'View My Marks'}
            </Link>
          </div>

          <div className="demo-box" style={{ marginTop: 20 }}>
            <h4>Architecture Highlights</h4>
            <p style={{ color: '#475569', marginTop: 4 }}>
              All requests route through Spring Cloud <code>api-gateway:8080</code> with Eureka discovery
              (<code>:8761</code>), stateless JWT verification across microservices, OpenFeign + Resilience4J
              circuit breakers, and Apache Kafka event-driven notifications on topic <code>student-events</code>.
            </p>
          </div>
        </div>
      </div>

      <Toast toast={toast} onClose={() => setToast(null)} />
    </div>
  );
};

export default DashboardPage;
