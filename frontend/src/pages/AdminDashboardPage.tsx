import React, { useEffect, useMemo, useState } from 'react';
import {
  BarChart,
  Bar,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { Activity, Bell, Building2, CreditCard, Users, CalendarCheck } from 'lucide-react';
import { bookingApi, hotelApi, notificationApi, paymentApi, userApi } from '../api/services';
import { getErrorMessage } from '../api/client';
import type { Booking, Hotel, NotificationItem, Payment, Role, User } from '../types';
import { useToast } from '../context/ToastContext';
import { LoadingSpinner } from '../components/LoadingSpinner';
import { StatusBadge } from '../components/StatusBadge';
import { formatDate, formatDateTime, formatINR } from '../utils/format';

type Tab = 'overview' | 'bookings' | 'payments' | 'users' | 'events';

const CHART_COLORS = ['#1C2B26', '#B86B43', '#C99A4E', '#4A7C6F', '#9E6E52'];

export const AdminDashboardPage: React.FC = () => {
  const { showToast } = useToast();
  const [tab, setTab] = useState<Tab>('overview');
  const [loading, setLoading] = useState(true);

  const [hotels, setHotels] = useState<Hotel[]>([]);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [payments, setPayments] = useState<Payment[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [notifications, setNotifications] = useState<NotificationItem[]>([]);

  const loadAll = async () => {
    setLoading(true);
    try {
      const [h, b, p, u, n] = await Promise.all([
        hotelApi.search(),
        bookingApi.all(),
        paymentApi.all(),
        userApi.listAll(),
        notificationApi.all().catch(() => []),
      ]);
      setHotels(h);
      setBookings(b);
      setPayments(p);
      setUsers(u);
      setNotifications(n);
    } catch (err) {
      showToast(getErrorMessage(err), 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAll();
  }, []);

  const totalRevenue = useMemo(
    () => payments.filter((p) => p.status === 'COMPLETED').reduce((s, p) => s + Number(p.amount), 0),
    [payments]
  );

  const revenueByHotel = useMemo(() => {
    const map = new Map<string, number>();
    bookings
      .filter((b) => b.paymentStatus === 'PAID')
      .forEach((b) => {
        const key = b.hotelName.split(' ').slice(0, 2).join(' ');
        map.set(key, (map.get(key) || 0) + Number(b.totalAmount));
      });
    return Array.from(map.entries()).map(([name, revenue]) => ({ name, revenue }));
  }, [bookings]);

  const statusBreakdown = useMemo(() => {
    const map = new Map<string, number>();
    bookings.forEach((b) => map.set(b.status, (map.get(b.status) || 0) + 1));
    return Array.from(map.entries()).map(([name, value]) => ({ name, value }));
  }, [bookings]);

  const handleRoleChange = async (userId: number, role: Role) => {
    try {
      await userApi.updateRole(userId, role);
      setUsers((prev) => prev.map((u) => (u.id === userId ? { ...u, role } : u)));
      showToast('User role updated', 'success');
    } catch (err) {
      showToast(getErrorMessage(err), 'error');
    }
  };

  const handleToggleUser = async (u: User) => {
    try {
      await userApi.updateStatus(u.id, !u.enabled);
      setUsers((prev) => prev.map((x) => (x.id === u.id ? { ...x, enabled: !u.enabled } : x)));
      showToast(`User ${!u.enabled ? 'enabled' : 'disabled'}`, 'success');
    } catch (err) {
      showToast(getErrorMessage(err), 'error');
    }
  };

  if (loading) return <LoadingSpinner label="Loading platform analytics..." />;

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-terracotta">System governance</p>
        <h1 className="mt-1 font-serif text-3xl font-semibold text-pine sm:text-4xl">Admin Analytics Console</h1>
      </div>

      {/* KPIs */}
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: 'Active Hotels', value: hotels.length, icon: Building2 },
          { label: 'Total Bookings', value: bookings.length, icon: CalendarCheck },
          { label: 'Gross Revenue', value: formatINR(totalRevenue), icon: CreditCard },
          { label: 'Registered Users', value: users.length, icon: Users },
        ].map((k) => (
          <div key={k.label} className="card p-5 flex items-start justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-stone-500">{k.label}</p>
              <p className="mt-1 font-serif text-3xl font-bold text-pine">{k.value}</p>
            </div>
            <div className="rounded-xl bg-terracotta-soft p-2.5 text-terracotta">
              <k.icon className="h-5 w-5" />
            </div>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className="mt-8 flex flex-wrap gap-2 border-b border-linen pb-3">
        {[
          { id: 'overview' as Tab, label: 'Analytics Overview', icon: Activity },
          { id: 'bookings' as Tab, label: 'All Bookings', icon: CalendarCheck },
          { id: 'payments' as Tab, label: 'Payments & Invoices', icon: CreditCard },
          { id: 'users' as Tab, label: 'Users & RBAC', icon: Users },
          { id: 'events' as Tab, label: 'Kafka Event Log', icon: Bell },
        ].map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition ${
              tab === t.id ? 'bg-pine text-white' : 'bg-white border border-linen text-pine hover:bg-sand'
            }`}
          >
            <t.icon className="h-4 w-4" /> {t.label}
          </button>
        ))}
      </div>

      {tab === 'overview' && (
        <div className="mt-6 grid gap-6 lg:grid-cols-12">
          <div className="card p-6 lg:col-span-7">
            <h3 className="font-serif text-xl font-semibold text-pine">Revenue by Property</h3>
            <div className="mt-4 h-72">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={revenueByHotel}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E7E2D8" />
                  <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                  <YAxis tick={{ fontSize: 11 }} />
                  <Tooltip formatter={(val: number) => formatINR(val)} />
                  <Bar dataKey="revenue" fill="#B86B43" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="card p-6 lg:col-span-5">
            <h3 className="font-serif text-xl font-semibold text-pine">Booking Status Breakdown</h3>
            <div className="mt-4 h-72">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={statusBreakdown}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    innerRadius={55}
                    outerRadius={90}
                    paddingAngle={3}
                  >
                    {statusBreakdown.map((_, idx) => (
                      <Cell key={idx} fill={CHART_COLORS[idx % CHART_COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-2 flex flex-wrap justify-center gap-3 text-xs">
              {statusBreakdown.map((item, idx) => (
                <span key={item.name} className="inline-flex items-center gap-1.5">
                  <span
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: CHART_COLORS[idx % CHART_COLORS.length] }}
                  />
                  {item.name}: <strong>{item.value}</strong>
                </span>
              ))}
            </div>
          </div>
        </div>
      )}

      {tab === 'bookings' && (
        <div className="mt-6 card overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-linen bg-sand/50 text-xs uppercase text-stone-500">
              <tr>
                <th className="px-4 py-3">Ref</th>
                <th className="px-4 py-3">Guest</th>
                <th className="px-4 py-3">Hotel</th>
                <th className="px-4 py-3">Dates</th>
                <th className="px-4 py-3">Amount</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Payment</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-linen">
              {bookings.map((b) => (
                <tr key={b.id}>
                  <td className="px-4 py-3 font-mono text-xs font-semibold">{b.bookingReference}</td>
                  <td className="px-4 py-3">{b.guestName}</td>
                  <td className="px-4 py-3">{b.hotelName}</td>
                  <td className="px-4 py-3 text-xs text-stone-600">{formatDate(b.checkInDate)} → {formatDate(b.checkOutDate)}</td>
                  <td className="px-4 py-3 font-semibold">{formatINR(b.totalAmount)}</td>
                  <td className="px-4 py-3"><StatusBadge status={b.status} /></td>
                  <td className="px-4 py-3"><StatusBadge status={b.paymentStatus} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab === 'payments' && (
        <div className="mt-6 card overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-linen bg-sand/50 text-xs uppercase text-stone-500">
              <tr>
                <th className="px-4 py-3">Invoice #</th>
                <th className="px-4 py-3">Txn Ref</th>
                <th className="px-4 py-3">Booking</th>
                <th className="px-4 py-3">Method</th>
                <th className="px-4 py-3">Amount</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-linen">
              {payments.map((p) => (
                <tr key={p.id}>
                  <td className="px-4 py-3 font-mono text-xs font-semibold">{p.invoiceNumber}</td>
                  <td className="px-4 py-3 font-mono text-xs text-stone-600">{p.transactionRef}</td>
                  <td className="px-4 py-3">{p.bookingReference}</td>
                  <td className="px-4 py-3 text-xs">{p.paymentMethod}</td>
                  <td className="px-4 py-3 font-semibold">{formatINR(p.amount)}</td>
                  <td className="px-4 py-3"><StatusBadge status={p.status} /></td>
                  <td className="px-4 py-3 text-xs text-stone-500">{formatDateTime(p.paidAt)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab === 'users' && (
        <div className="mt-6 card overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-linen bg-sand/50 text-xs uppercase text-stone-500">
              <tr>
                <th className="px-4 py-3">Name</th>
                <th className="px-4 py-3">Email</th>
                <th className="px-4 py-3">Phone</th>
                <th className="px-4 py-3">Role</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-linen">
              {users.map((u) => (
                <tr key={u.id}>
                  <td className="px-4 py-3 font-medium text-pine">{u.fullName}</td>
                  <td className="px-4 py-3 text-stone-600">{u.email}</td>
                  <td className="px-4 py-3 text-stone-500">{u.phone || '—'}</td>
                  <td className="px-4 py-3">
                    <select
                      value={u.role}
                      onChange={(e) => handleRoleChange(u.id, e.target.value as Role)}
                      className="rounded-lg border border-linen bg-white px-2.5 py-1 text-xs font-medium text-pine"
                    >
                      <option value="CUSTOMER">CUSTOMER</option>
                      <option value="HOTEL_MANAGER">HOTEL_MANAGER</option>
                      <option value="ADMIN">ADMIN</option>
                    </select>
                  </td>
                  <td className="px-4 py-3">
                    <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${u.enabled ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-50 text-rose-700'}`}>
                      {u.enabled ? 'Active' : 'Disabled'}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <button
                      onClick={() => handleToggleUser(u)}
                      className="text-xs font-semibold text-terracotta hover:underline"
                    >
                      {u.enabled ? 'Disable' : 'Enable'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab === 'events' && (
        <div className="mt-6 space-y-3">
          {notifications.length === 0 ? (
            <div className="card p-10 text-center text-sm text-stone-500">
              No Kafka notification events logged yet.
            </div>
          ) : (
            notifications.map((n) => (
              <div key={n.id} className="card p-4 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="rounded bg-sand px-2 py-0.5 text-[10px] font-bold uppercase text-pine">
                      {n.type}
                    </span>
                    <span className="text-sm font-semibold text-pine">{n.title}</span>
                  </div>
                  <p className="mt-1 text-xs text-stone-600">{n.message}</p>
                </div>
                <span className="text-[11px] text-stone-500">{formatDateTime(n.createdAt)}</span>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
};
