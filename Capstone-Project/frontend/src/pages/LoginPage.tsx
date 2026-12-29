import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Compass, Lock, Mail } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { getErrorMessage } from '../api/client';

const DEMO_ACCOUNTS = [
  { label: 'Customer', email: 'customer@stayease.com', pass: 'Customer@123', role: 'Guest bookings & reviews' },
  { label: 'Hotel Manager', email: 'manager@stayease.com', pass: 'Manager@123', role: 'Manage hotels & check-in' },
  { label: 'Admin', email: 'admin@stayease.com', pass: 'Admin@123', role: 'Full platform analytics' },
];

export const LoginPage: React.FC = () => {
  const { login } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const location = useLocation();
  const from = (location.state as { from?: string })?.from || '';

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const user = await login(email, password);
      showToast(`Welcome back, ${user.fullName}!`, 'success');
      if (from) {
        navigate(from, { replace: true });
      } else if (user.role === 'ADMIN') {
        navigate('/admin');
      } else if (user.role === 'HOTEL_MANAGER') {
        navigate('/manager');
      } else {
        navigate('/hotels');
      }
    } catch (err) {
      showToast(getErrorMessage(err, 'Invalid email or password'), 'error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto flex min-h-[calc(100vh-12rem)] max-w-5xl items-center px-4 py-12 sm:px-6">
      <div className="card grid w-full overflow-hidden md:grid-cols-2">
        <div className="relative hidden md:flex flex-col justify-between bg-pine p-10 text-ivory">
          <img
            src="https://images.unsplash.com/photo-1564501049412-61c2a3083791?auto=format&fit=crop&w=900&q=80"
            alt="StayEase interior"
            className="absolute inset-0 h-full w-full object-cover opacity-30"
          />
          <div className="relative flex items-center gap-2">
            <Compass className="h-6 w-6 text-brass" />
            <span className="font-serif text-2xl font-bold text-white">StayEase</span>
          </div>
          <div className="relative">
            <h2 className="font-serif text-3xl font-semibold text-white leading-snug">
              Every memorable journey begins with a restful stay.
            </h2>
            <p className="mt-3 text-sm text-ivory/75">
              Secured with Spring Security, stateless JWT authentication, and role-based access control.
            </p>
          </div>
        </div>

        <div className="p-8 sm:p-10">
          <h1 className="font-serif text-3xl font-semibold text-pine">Sign In</h1>
          <p className="mt-1 text-sm text-stone-600">
            Access your reservations, invoices, or management dashboard.
          </p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label className="text-xs font-semibold uppercase tracking-wider text-stone-500">Email</label>
              <div className="relative mt-1.5">
                <Mail className="absolute left-3 top-2.5 h-4 w-4 text-stone-400" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="input-field pl-9"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold uppercase tracking-wider text-stone-500">Password</label>
              <div className="relative mt-1.5">
                <Lock className="absolute left-3 top-2.5 h-4 w-4 text-stone-400" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="input-field pl-9"
                />
              </div>
            </div>

            <button type="submit" disabled={submitting} className="btn-primary w-full py-3">
              {submitting ? 'Signing in...' : 'Sign In'}
            </button>
          </form>

          <p className="mt-5 text-center text-sm text-stone-600">
            New to StayEase?{' '}
            <Link to="/register" className="font-semibold text-terracotta hover:underline">
              Create an account
            </Link>
          </p>

          <div className="mt-7 border-t border-linen pt-5">
            <p className="text-[11px] font-semibold uppercase tracking-widest text-stone-500">
              Quick Demo Credentials
            </p>
            <div className="mt-3 space-y-2">
              {DEMO_ACCOUNTS.map((acc) => (
                <button
                  key={acc.email}
                  type="button"
                  onClick={() => {
                    setEmail(acc.email);
                    setPassword(acc.pass);
                  }}
                  className="flex w-full items-center justify-between rounded-lg border border-linen bg-sand/40 px-3 py-2 text-left text-xs hover:border-terracotta hover:bg-sand transition"
                >
                  <div>
                    <span className="font-semibold text-pine">{acc.label}</span>
                    <span className="ml-2 text-stone-500">{acc.email}</span>
                  </div>
                  <span className="text-[10px] font-medium text-terracotta">Fill</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
