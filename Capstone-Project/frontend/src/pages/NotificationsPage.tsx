import React, { useEffect, useState } from 'react';
import { Bell, CheckCheck, MailCheck } from 'lucide-react';
import { notificationApi } from '../api/services';
import { getErrorMessage } from '../api/client';
import type { NotificationItem } from '../types';
import { useToast } from '../context/ToastContext';
import { LoadingSpinner } from '../components/LoadingSpinner';
import { formatDateTime } from '../utils/format';

export const NotificationsPage: React.FC = () => {
  const { showToast } = useToast();
  const [items, setItems] = useState<NotificationItem[]>([]);
  const [loading, setLoading] = useState(true);

  const load = () => {
    setLoading(true);
    notificationApi
      .my()
      .then(setItems)
      .catch((err) => showToast(getErrorMessage(err), 'error'))
      .finally(() => setLoading(false));
  };

  useEffect(load, []);

  const markRead = async (id: number) => {
    await notificationApi.markRead(id);
    setItems((prev) => prev.map((n) => (n.id === id ? { ...n, isRead: true } : n)));
  };

  const markAllRead = async () => {
    await notificationApi.markAllRead();
    setItems((prev) => prev.map((n) => ({ ...n, isRead: true })));
    showToast('All notifications marked as read', 'success');
  };

  const unread = items.filter((i) => !i.isRead).length;

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-terracotta">Kafka event inbox</p>
          <h1 className="mt-1 font-serif text-3xl font-semibold text-pine sm:text-4xl">Notifications</h1>
          <p className="mt-1 text-sm text-stone-600">{unread} unread alerts</p>
        </div>
        {unread > 0 && (
          <button onClick={markAllRead} className="btn-outline">
            <CheckCheck className="h-4 w-4" /> Mark All Read
          </button>
        )}
      </div>

      <div className="mt-8">
        {loading ? (
          <LoadingSpinner label="Loading notifications..." />
        ) : items.length === 0 ? (
          <div className="card p-12 text-center">
            <Bell className="mx-auto h-10 w-10 text-stone-300" />
            <p className="mt-3 font-serif text-xl text-pine">All caught up</p>
            <p className="mt-1 text-sm text-stone-500">
              Booking confirmations, payment receipts, and check-in alerts appear here.
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {items.map((n) => (
              <div
                key={n.id}
                onClick={() => !n.isRead && markRead(n.id)}
                className={`card p-5 transition cursor-pointer ${
                  !n.isRead ? 'border-terracotta/50 bg-terracotta-soft/25' : 'bg-white hover:bg-sand/20'
                }`}
              >
                <div className="flex items-start gap-4">
                  <div
                    className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
                      !n.isRead ? 'bg-terracotta text-white' : 'bg-sand text-pine/60'
                    }`}
                  >
                    <MailCheck className="h-4 w-4" />
                  </div>
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="text-sm font-semibold text-pine flex items-center gap-2">
                        {n.title}
                        {!n.isRead && (
                          <span className="h-2 w-2 rounded-full bg-terracotta" />
                        )}
                      </h3>
                      <span className="text-[11px] text-stone-500">{formatDateTime(n.createdAt)}</span>
                    </div>
                    <p className="mt-1 text-sm text-stone-600 leading-relaxed">{n.message}</p>
                    <div className="mt-2 flex items-center gap-2 text-[11px] text-stone-500">
                      <span className="rounded bg-sand px-2 py-0.5 font-medium text-pine/70">
                        {n.type.replace(/_/g, ' ')}
                      </span>
                      {n.referenceId && <span className="font-mono">{n.referenceId}</span>}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
