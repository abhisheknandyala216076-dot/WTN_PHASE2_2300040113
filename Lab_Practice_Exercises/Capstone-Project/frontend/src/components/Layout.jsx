import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Users,
  BookOpen,
  Award,
  LogOut,
  GraduationCap,
  Menu,
  X,
  ShieldCheck,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const formatRole = (role) => (role ? role.replace('ROLE_', '') : 'GUEST');

const Layout = ({ children }) => {
  const { user, role, isStaff, logout } = useAuth();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const navItems = [
    { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard, show: true },
    { to: '/students', label: 'Students', icon: Users, show: isStaff },
    { to: '/courses', label: 'Courses', icon: BookOpen, show: true },
    { to: '/marks', label: 'Marks & GPA', icon: Award, show: true },
  ].filter((item) => item.show);

  return (
    <div className="app-shell">
      <aside className={`sidebar ${sidebarOpen ? 'sidebar-open' : ''}`}>
        <div className="sidebar-brand">
          <div className="brand-icon">
            <GraduationCap size={22} />
          </div>
          <div>
            <div className="brand-title">EduSphere</div>
            <div className="brand-sub">Capstone Portal</div>
          </div>
          <button
            type="button"
            className="mobile-close-btn"
            onClick={() => setSidebarOpen(false)}
            aria-label="Close navigation"
          >
            <X size={20} />
          </button>
        </div>

        <nav className="sidebar-nav">
          {navItems.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              onClick={() => setSidebarOpen(false)}
              className={({ isActive }) => `nav-link ${isActive ? 'nav-link-active' : ''}`}
            >
              <Icon size={18} />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="sidebar-footer">
          <div className="user-summary">
            <div className="user-avatar">
              {(user?.fullName || user?.username || 'U').charAt(0).toUpperCase()}
            </div>
            <div className="user-meta">
              <div className="user-name">{user?.fullName || user?.username}</div>
              <div className="user-email">{user?.email}</div>
            </div>
          </div>
          <button type="button" className="btn btn-ghost btn-block logout-btn" onClick={handleLogout}>
            <LogOut size={16} />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      <div className="main-area">
        <header className="topbar">
          <button
            type="button"
            className="mobile-menu-btn"
            onClick={() => setSidebarOpen(true)}
            aria-label="Open navigation"
          >
            <Menu size={22} />
          </button>
          <div className="topbar-left">
            <span className="topbar-caption">Microservices Gateway: <code>:8080</code></span>
          </div>
          <div className="topbar-right">
            <span className={`role-badge role-${formatRole(role).toLowerCase()}`}>
              <ShieldCheck size={14} />
              {formatRole(role)}
            </span>
          </div>
        </header>

        <main className="page-content">{children}</main>
      </div>

      {sidebarOpen && <div className="sidebar-backdrop" onClick={() => setSidebarOpen(false)} />}
    </div>
  );
};

export default Layout;
