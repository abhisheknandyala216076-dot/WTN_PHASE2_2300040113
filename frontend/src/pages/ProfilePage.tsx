import React, { useState } from 'react';
import { Shield, User } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { userApi } from '../api/services';
import { getErrorMessage } from '../api/client';

export const ProfilePage: React.FC = () => {
  const { user, updateUserState } = useAuth();
  const { showToast } = useToast();

  const [fullName, setFullName] = useState(user?.fullName || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [saving, setSaving] = useState(false);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const updated = await userApi.updateMe({ fullName, phone });
      updateUserState(updated);
      showToast('Profile updated!', 'success');
    } catch (err) {
      showToast(getErrorMessage(err), 'error');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="mx-auto max-w-2xl px-4 py-12">
      <div className="card p-8">
        <div className="flex items-center gap-4 border-b border-linen pb-6">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-pine text-2xl font-serif font-bold text-brass">
            {user?.fullName?.charAt(0).toUpperCase()}
          </div>
          <div>
            <h1 className="font-serif text-2xl font-semibold text-pine">{user?.fullName}</h1>
            <p className="text-sm text-stone-500">{user?.email}</p>
            <span className="mt-1 inline-flex items-center gap-1 rounded-full bg-terracotta-soft px-2.5 py-0.5 text-[11px] font-semibold text-terracotta">
              <Shield className="h-3 w-3" /> {user?.role}
            </span>
          </div>
        </div>

        <form onSubmit={handleSave} className="mt-6 space-y-4">
          <div>
            <label className="text-xs font-semibold uppercase tracking-wider text-stone-500">Full Name</label>
            <div className="relative mt-1.5">
              <User className="absolute left-3 top-2.5 h-4 w-4 text-stone-400" />
              <input
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="input-field pl-9"
              />
            </div>
          </div>

          <div>
            <label className="text-xs font-semibold uppercase tracking-wider text-stone-500">Email (Read-only)</label>
            <input disabled value={user?.email || ''} className="input-field mt-1.5 bg-sand/50 text-stone-500" />
          </div>

          <div>
            <label className="text-xs font-semibold uppercase tracking-wider text-stone-500">Phone Number</label>
            <input
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="input-field mt-1.5"
            />
          </div>

          <button type="submit" disabled={saving} className="btn-primary">
            {saving ? 'Saving...' : 'Save Changes'}
          </button>
        </form>
      </div>
    </div>
  );
};
