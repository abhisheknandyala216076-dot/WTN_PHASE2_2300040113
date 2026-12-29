import React, { useEffect, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Bell, Building2, CalendarCheck, Compass, LogOut, Menu, ShieldCheck, User, X } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { notificationApi } from '../api/services';

export const Navbar: React.FC = () => {
  const { user, isAuthenticated, isAdmin, isManager, logout } = useAuth();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [unreadCount, setUnreadCount] = useState(0);

  useEffect(() => {
    if (!isAuthenticated) {
      setUnreadCount(0);
      return;
    }
    let mounted = true;
    const fetchCount = () => {
      notificationApi
        .unreadCount()
        .then((res) => {
          if (mounted) setUnreadCount(res.unreadCount);
        })
        .catch(() => {});
    };
    fetchCount();
    const interval = setInterval(fetchCount, 20000);
    return () => {
      mounted = false;
      clearInterval(interval);
    };
  }, [isAuthenticated]);

  const handleLogout = () => {
    logout();
    setMobileOpen(false);
    navigate('/');
  };

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `text-sm font-medium transition-colors ${
      isActive ? 'text-terracotta' : 'text-pine/80 hover:text-pine'
    }`;

  return (
    <header className="sticky top-0 z-40 border-b border-linen bg-ivory/95 backdrop-blur-md no-print">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <Link to="/" className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-pine text-ivory shadow-sm">
            <Compass className="h-5 w-5 text-brass" />
          </div>
          <div className="leading-none">
            <span className="font-serif text-xl font-bold tracking-tight text-pine">StayEase</span>
            <span className="block text-[10px] font-medium uppercase tracking-[0.18em] text-terracotta">
              Curated Stays
            </span>
          </div>
        </Link>

        {/* Desktop Links */}
        <nav className="hidden items-center gap-7 md:flex">
          <NavLink to="/" end className={navLinkClass}>
            Explore
          </NavLink>
          <NavLink to="/hotels" className={navLinkClass}>
            Hotels
          </NavLink>
          {isAuthenticated && (
            <NavLink to="/my-bookings" className={navLinkClass}>
              My Bookings
            </NavLink>
          )}
          {isManager && (
            <NavLink to="/manager" className={navLinkClass}>
              <span className="inline-flex items-center gap-1.5">
                <Building2 className="h-3.5 w-3.5" /> Manager Desk
              </span>
            </NavLink>
          )}
          {isAdmin && (
            <NavLink to="/admin" className={navLinkClass}>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-3.5 w-3.5" /> Admin
              </span>
            </NavLink>
          )}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-3 md:flex">
          {isAuthenticated ? (
            <>
              <Link
                to="/notifications"
                className="relative rounded-lg border border-linen bg-white p-2 text-pine/80 hover:border-pine hover:text-pine transition"
                title="Notifications"
              >
                <Bell className="h-4 w-4" />
                {unreadCount > 0 && (
                  <span className="absolute -right-1.5 -top-1.5 flex h-5 min-w-[20px] items-center justify-center rounded-full bg-terracotta px-1 text-[10px] font-semibold text-white">
                    {unreadCount > 9 ? '9+' : unreadCount}
                  </span>
                )}
              </Link>
              <Link
                to="/profile"
                className="flex items-center gap-2 rounded-lg border border-linen bg-white px-3 py-1.5 text-sm hover:border-pine transition"
              >
                <div className="flex h-6 w-6 items-center justify-center rounded-full bg-terracotta-soft text-xs font-semibold text-terracotta">
                  {user?.fullName?.charAt(0).toUpperCase() || 'U'}
                </div>
                <span className="font-medium text-pine max-w-[120px] truncate">{user?.fullName}</span>
                <span className="rounded bg-sand px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-pine/70">
                  {user?.role === 'HOTEL_MANAGER' ? 'Manager' : user?.role}
                </span>
              </Link>
              <button
                onClick={handleLogout}
                className="rounded-lg p-2 text-stone-500 hover:bg-sand hover:text-rose-700 transition"
                title="Sign out"
              >
                <LogOut className="h-4 w-4" />
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn-outline py-2">
                Sign In
              </Link>
              <Link to="/register" className="btn-primary py-2">
                Create Account
              </Link>
            </>
          )}
        </div>

        {/* Mobile menu toggle */}
        <button
          onClick={() => setMobileOpen((v) => !v)}
          className="rounded-lg border border-linen bg-white p-2 text-pine md:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-linen bg-white px-4 py-4 md:hidden">
          <div className="flex flex-col gap-3">
            <Link to="/" onClick={() => setMobileOpen(false)} className="text-sm font-medium text-pine py-1">
              Explore
            </Link>
            <Link to="/hotels" onClick={() => setMobileOpen(false)} className="text-sm font-medium text-pine py-1">
              Hotels
            </Link>
            {isAuthenticated && (
              <>
                <Link
                  to="/my-bookings"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-2 text-sm font-medium text-pine py-1"
                >
                  <CalendarCheck className="h-4 w-4" /> My Bookings
                </Link>
                <Link
                  to="/notifications"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-between text-sm font-medium text-pine py-1"
                >
                  <span className="flex items-center gap-2">
                    <Bell className="h-4 w-4" /> Notifications
                  </span>
                  {unreadCount > 0 && (
                    <span className="rounded-full bg-terracotta px-2 py-0.5 text-xs text-white">{unreadCount}</span>
                  )}
                </Link>
                <Link
                  to="/profile"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-2 text-sm font-medium text-pine py-1"
                >
                  <User className="h-4 w-4" /> Profile
                </Link>
              </>
            )}
            {isManager && (
              <Link
                to="/manager"
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-2 text-sm font-medium text-pine py-1"
              >
                <Building2 className="h-4 w-4" /> Manager Desk
              </Link>
            )}
            {isAdmin && (
              <Link
                to="/admin"
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-2 text-sm font-medium text-pine py-1"
              >
                <ShieldCheck className="h-4 w-4" /> Admin Console
              </Link>
            )}
            <div className="mt-2 border-t border-linen pt-3 flex gap-2">
              {isAuthenticated ? (
                <button onClick={handleLogout} className="btn-outline w-full">
                  <LogOut className="h-4 w-4" /> Sign Out
                </button>
              ) : (
                <>
                  <Link to="/login" onClick={() => setMobileOpen(false)} className="btn-outline flex-1">
                    Sign In
                  </Link>
                  <Link to="/register" onClick={() => setMobileOpen(false)} className="btn-primary flex-1">
                    Sign Up
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
