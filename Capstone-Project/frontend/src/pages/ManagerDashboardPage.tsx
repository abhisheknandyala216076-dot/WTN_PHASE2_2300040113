import React, { useEffect, useState } from 'react';
import {
  BedDouble,
  Building2,
  ClipboardCheck,
  LogIn,
  LogOut,
  Plus,
  Trash2,
} from 'lucide-react';
import { bookingApi, hotelApi, roomApi, roomCategoryApi } from '../api/services';
import { getErrorMessage } from '../api/client';
import type { Booking, Hotel, Room, RoomCategory, RoomStatus } from '../types';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { Modal } from '../components/Modal';
import { StatusBadge } from '../components/StatusBadge';
import { LoadingSpinner } from '../components/LoadingSpinner';
import { formatDate, formatINR } from '../utils/format';

type Tab = 'hotels' | 'rooms' | 'desk';

export const ManagerDashboardPage: React.FC = () => {
  const { isAdmin } = useAuth();
  const { showToast } = useToast();
  const [tab, setTab] = useState<Tab>('desk');
  const [loading, setLoading] = useState(true);

  const [hotels, setHotels] = useState<Hotel[]>([]);
  const [selectedHotelId, setSelectedHotelId] = useState<number | null>(null);
  const [categories, setCategories] = useState<RoomCategory[]>([]);
  const [rooms, setRooms] = useState<Room[]>([]);
  const [bookings, setBookings] = useState<Booking[]>([]);

  // Modals
  const [hotelModalOpen, setHotelModalOpen] = useState(false);
  const [hotelForm, setHotelForm] = useState({
    name: '',
    city: '',
    state: '',
    address: '',
    description: '',
    starRating: 4,
    minPricePerNight: 4500,
    imageUrl: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80',
    amenities: 'Free Wi-Fi, Pool, Breakfast Included, Parking',
    checkInTime: '14:00',
    checkOutTime: '11:00',
    phone: '',
    email: '',
  });

  const [catModalOpen, setCatModalOpen] = useState(false);
  const [catForm, setCatForm] = useState({
    name: '',
    description: '',
    pricePerNight: 5500,
    maxOccupancy: 2,
    bedType: 'King Bed',
    areaSqFt: 400,
    amenities: 'Wi-Fi, AC, Smart TV, Breakfast Included',
  });

  const [roomModalOpen, setRoomModalOpen] = useState(false);
  const [roomForm, setRoomForm] = useState({
    categoryId: 0,
    roomNumber: '',
    floor: 1,
  });

  const loadHotels = async () => {
    setLoading(true);
    try {
      const list = isAdmin ? await hotelApi.search() : await hotelApi.myHotels();
      setHotels(list);
      if (list.length > 0 && !selectedHotelId) {
        setSelectedHotelId(list[0].id);
      }
      const allB = isAdmin
        ? await bookingApi.all()
        : (await Promise.all(list.map((h) => bookingApi.byHotel(h.id)))).flat();
      setBookings(allB);
    } catch (err) {
      showToast(getErrorMessage(err), 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadHotels();
  }, []);

  useEffect(() => {
    if (!selectedHotelId) return;
    Promise.all([
      roomCategoryApi.byHotel(selectedHotelId),
      roomApi.byHotel(selectedHotelId),
    ])
      .then(([cats, rms]) => {
        setCategories(cats);
        setRooms(rms);
        if (cats.length > 0) setRoomForm((f) => ({ ...f, categoryId: f.categoryId || cats[0].id }));
      })
      .catch(() => {});
  }, [selectedHotelId]);

  const handleCreateHotel = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await hotelApi.create({
        ...hotelForm,
        amenities: hotelForm.amenities.split(',').map((s) => s.trim()).filter(Boolean),
      });
      setHotelModalOpen(false);
      showToast('Hotel registered successfully!', 'success');
      loadHotels();
    } catch (err) {
      showToast(getErrorMessage(err), 'error');
    }
  };

  const handleDeleteHotel = async (id: number) => {
    if (!window.confirm('Deactivate this hotel listing?')) return;
    try {
      await hotelApi.remove(id);
      showToast('Hotel deactivated', 'success');
      loadHotels();
    } catch (err) {
      showToast(getErrorMessage(err), 'error');
    }
  };

  const handleCreateCategory = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedHotelId) return;
    try {
      await roomCategoryApi.create({
        hotelId: selectedHotelId,
        ...catForm,
        amenities: catForm.amenities.split(',').map((s) => s.trim()).filter(Boolean),
      });
      setCatModalOpen(false);
      showToast('Room category created!', 'success');
      const [cats, rms] = await Promise.all([
        roomCategoryApi.byHotel(selectedHotelId),
        roomApi.byHotel(selectedHotelId),
      ]);
      setCategories(cats);
      setRooms(rms);
    } catch (err) {
      showToast(getErrorMessage(err), 'error');
    }
  };

  const handleCreateRoom = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedHotelId) return;
    try {
      await roomApi.create({
        hotelId: selectedHotelId,
        categoryId: Number(roomForm.categoryId),
        roomNumber: roomForm.roomNumber,
        floor: Number(roomForm.floor),
      });
      setRoomModalOpen(false);
      setRoomForm((f) => ({ ...f, roomNumber: '' }));
      showToast('Room added to inventory!', 'success');
      const [cats, rms] = await Promise.all([
        roomCategoryApi.byHotel(selectedHotelId),
        roomApi.byHotel(selectedHotelId),
      ]);
      setCategories(cats);
      setRooms(rms);
    } catch (err) {
      showToast(getErrorMessage(err), 'error');
    }
  };

  const handleRoomStatus = async (roomId: number, status: RoomStatus) => {
    try {
      await roomApi.updateStatus(roomId, status);
      setRooms((prev) => prev.map((r) => (r.id === roomId ? { ...r, status } : r)));
      showToast(`Room marked ${status}`, 'success');
    } catch (err) {
      showToast(getErrorMessage(err), 'error');
    }
  };

  const handleCheckIn = async (id: number) => {
    try {
      await bookingApi.checkIn(id);
      showToast('Guest checked in! Room marked occupied.', 'success');
      loadHotels();
      if (selectedHotelId) roomApi.byHotel(selectedHotelId).then(setRooms);
    } catch (err) {
      showToast(getErrorMessage(err), 'error');
    }
  };

  const handleCheckOut = async (id: number) => {
    try {
      await bookingApi.checkOut(id);
      showToast('Guest checked out! Room is now available.', 'success');
      loadHotels();
      if (selectedHotelId) roomApi.byHotel(selectedHotelId).then(setRooms);
    } catch (err) {
      showToast(getErrorMessage(err), 'error');
    }
  };

  if (loading) return <LoadingSpinner label="Loading Manager Desk..." />;

  const confirmedCount = bookings.filter((b) => b.status === 'CONFIRMED').length;
  const checkedInCount = bookings.filter((b) => b.status === 'CHECKED_IN').length;
  const revenue = bookings
    .filter((b) => b.paymentStatus === 'PAID')
    .reduce((sum, b) => sum + Number(b.totalAmount || 0), 0);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-terracotta">Operations console</p>
          <h1 className="mt-1 font-serif text-3xl font-semibold text-pine sm:text-4xl">Hotel Manager Desk</h1>
        </div>
        <button onClick={() => setHotelModalOpen(true)} className="btn-accent">
          <Plus className="h-4 w-4" /> Register New Hotel
        </button>
      </div>

      {/* KPI Strip */}
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: 'Managed Hotels', value: hotels.length },
          { label: 'Arrivals Ready (Confirmed)', value: confirmedCount },
          { label: 'Currently Checked In', value: checkedInCount },
          { label: 'Total Paid Revenue', value: formatINR(revenue) },
        ].map((kpi) => (
          <div key={kpi.label} className="card p-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-stone-500">{kpi.label}</p>
            <p className="mt-1 font-serif text-3xl font-bold text-pine">{kpi.value}</p>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className="mt-8 flex flex-wrap gap-2 border-b border-linen pb-3">
        {[
          { id: 'desk' as Tab, label: 'Check-in / Check-out Desk', icon: ClipboardCheck },
          { id: 'rooms' as Tab, label: 'Room Categories & Inventory', icon: BedDouble },
          { id: 'hotels' as Tab, label: 'My Properties', icon: Building2 },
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

      {/* Tab: Front Desk */}
      {tab === 'desk' && (
        <div className="mt-6 card overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-linen bg-sand/50 text-xs uppercase tracking-wider text-stone-500">
              <tr>
                <th className="px-4 py-3">Booking</th>
                <th className="px-4 py-3">Guest</th>
                <th className="px-4 py-3">Hotel / Room</th>
                <th className="px-4 py-3">Dates</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Total</th>
                <th className="px-4 py-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-linen">
              {bookings.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-4 py-10 text-center text-stone-500">
                    No bookings found for your properties.
                  </td>
                </tr>
              ) : (
                bookings.map((b) => (
                  <tr key={b.id} className="hover:bg-sand/20">
                    <td className="px-4 py-3 font-mono text-xs font-semibold text-pine">{b.bookingReference}</td>
                    <td className="px-4 py-3">
                      <p className="font-medium text-pine">{b.guestName}</p>
                      <p className="text-xs text-stone-500">{b.guestEmail}</p>
                    </td>
                    <td className="px-4 py-3">
                      <p className="font-medium text-pine">{b.hotelName}</p>
                      <p className="text-xs text-stone-500">Room {b.roomNumber} · {b.categoryName}</p>
                    </td>
                    <td className="px-4 py-3 text-xs text-stone-600">
                      {formatDate(b.checkInDate)} → {formatDate(b.checkOutDate)}
                    </td>
                    <td className="px-4 py-3">
                      <StatusBadge status={b.status} />
                    </td>
                    <td className="px-4 py-3 font-semibold text-pine">{formatINR(b.totalAmount)}</td>
                    <td className="px-4 py-3 text-right">
                      {b.status === 'CONFIRMED' && (
                        <button
                          onClick={() => handleCheckIn(b.id)}
                          className="inline-flex items-center gap-1 rounded-lg bg-sky-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-sky-700"
                        >
                          <LogIn className="h-3.5 w-3.5" /> Check In
                        </button>
                      )}
                      {b.status === 'CHECKED_IN' && (
                        <button
                          onClick={() => handleCheckOut(b.id)}
                          className="inline-flex items-center gap-1 rounded-lg bg-pine px-3 py-1.5 text-xs font-semibold text-white hover:bg-pine-light"
                        >
                          <LogOut className="h-3.5 w-3.5" /> Check Out
                        </button>
                      )}
                      {(b.status === 'CHECKED_OUT' || b.status === 'CANCELLED' || b.status === 'PENDING') && (
                        <span className="text-xs text-stone-400">—</span>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}

      {/* Tab: Rooms & Categories */}
      {tab === 'rooms' && (
        <div className="mt-6 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <label className="text-xs font-semibold uppercase tracking-wider text-stone-500">Select Property</label>
              <select
                value={selectedHotelId || ''}
                onChange={(e) => setSelectedHotelId(Number(e.target.value))}
                className="input-field w-72 py-2"
              >
                {hotels.map((h) => (
                  <option key={h.id} value={h.id}>{h.name} ({h.city})</option>
                ))}
              </select>
            </div>
            <div className="flex gap-2">
              <button onClick={() => setCatModalOpen(true)} className="btn-outline" disabled={!selectedHotelId}>
                <Plus className="h-4 w-4" /> Add Category
              </button>
              <button
                onClick={() => setRoomModalOpen(true)}
                className="btn-primary"
                disabled={!selectedHotelId || categories.length === 0}
              >
                <Plus className="h-4 w-4" /> Add Room
              </button>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {categories.map((c) => (
              <div key={c.id} className="card p-5">
                <h3 className="font-serif text-lg font-semibold text-pine">{c.name}</h3>
                <p className="text-sm font-bold text-terracotta mt-1">{formatINR(c.pricePerNight)} / night</p>
                <p className="text-xs text-stone-500 mt-1">
                  {c.bedType} · Max {c.maxOccupancy} guests · {c.areaSqFt || '—'} sq.ft
                </p>
                <div className="mt-3 flex items-center justify-between border-t border-linen pt-3 text-xs">
                  <span className="text-stone-500">Total Rooms: <strong className="text-pine">{c.totalRooms}</strong></span>
                  <span className="text-emerald-700 font-semibold">{c.availableRooms} Available</span>
                </div>
              </div>
            ))}
          </div>

          <div className="card overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-linen bg-sand/50 text-xs uppercase tracking-wider text-stone-500">
                <tr>
                  <th className="px-4 py-3">Room #</th>
                  <th className="px-4 py-3">Category</th>
                  <th className="px-4 py-3">Floor</th>
                  <th className="px-4 py-3">Rate</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3 text-right">Update Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-linen">
                {rooms.map((r) => (
                  <tr key={r.id}>
                    <td className="px-4 py-3 font-mono font-semibold text-pine">{r.roomNumber}</td>
                    <td className="px-4 py-3">{r.categoryName}</td>
                    <td className="px-4 py-3 text-stone-500">Floor {r.floor}</td>
                    <td className="px-4 py-3 font-medium">{formatINR(r.pricePerNight)}</td>
                    <td className="px-4 py-3"><StatusBadge status={r.status} /></td>
                    <td className="px-4 py-3 text-right">
                      <select
                        value={r.status}
                        onChange={(e) => handleRoomStatus(r.id, e.target.value as RoomStatus)}
                        className="rounded-lg border border-linen bg-white px-2.5 py-1 text-xs font-medium text-pine"
                      >
                        <option value="AVAILABLE">AVAILABLE</option>
                        <option value="OCCUPIED">OCCUPIED</option>
                        <option value="MAINTENANCE">MAINTENANCE</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Tab: My Properties */}
      {tab === 'hotels' && (
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {hotels.map((h) => (
            <div key={h.id} className="card overflow-hidden flex flex-col">
              <img src={h.imageUrl} alt={h.name} className="h-44 w-full object-cover" />
              <div className="p-5 flex-1 flex flex-col">
                <span className="text-xs font-medium text-terracotta">{h.city} · {h.starRating}★</span>
                <h3 className="mt-1 font-serif text-xl font-semibold text-pine">{h.name}</h3>
                <p className="mt-1 text-xs text-stone-500 flex-1">{h.address}</p>
                <div className="mt-4 flex items-center justify-between border-t border-linen pt-3">
                  <span className="text-sm font-bold text-pine">{formatINR(h.minPricePerNight)}+</span>
                  <button
                    onClick={() => handleDeleteHotel(h.id)}
                    className="inline-flex items-center gap-1 text-xs font-medium text-rose-600 hover:underline"
                  >
                    <Trash2 className="h-3.5 w-3.5" /> Remove
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal: Register Hotel */}
      <Modal open={hotelModalOpen} onClose={() => setHotelModalOpen(false)} title="Register New Hotel" maxWidth="max-w-xl">
        <form onSubmit={handleCreateHotel} className="space-y-4">
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label className="text-xs font-semibold uppercase text-stone-500">Hotel Name</label>
              <input required className="input-field mt-1" value={hotelForm.name} onChange={(e) => setHotelForm({ ...hotelForm, name: e.target.value })} />
            </div>
            <div>
              <label className="text-xs font-semibold uppercase text-stone-500">City</label>
              <input required className="input-field mt-1" value={hotelForm.city} onChange={(e) => setHotelForm({ ...hotelForm, city: e.target.value })} />
            </div>
            <div>
              <label className="text-xs font-semibold uppercase text-stone-500">State</label>
              <input className="input-field mt-1" value={hotelForm.state} onChange={(e) => setHotelForm({ ...hotelForm, state: e.target.value })} />
            </div>
            <div className="sm:col-span-2">
              <label className="text-xs font-semibold uppercase text-stone-500">Address</label>
              <input required className="input-field mt-1" value={hotelForm.address} onChange={(e) => setHotelForm({ ...hotelForm, address: e.target.value })} />
            </div>
            <div>
              <label className="text-xs font-semibold uppercase text-stone-500">Star Rating</label>
              <select className="input-field mt-1" value={hotelForm.starRating} onChange={(e) => setHotelForm({ ...hotelForm, starRating: Number(e.target.value) })}>
                {[3, 4, 5].map((s) => <option key={s} value={s}>{s} Stars</option>)}
              </select>
            </div>
            <div>
              <label className="text-xs font-semibold uppercase text-stone-500">Starting Price (₹)</label>
              <input type="number" min={500} required className="input-field mt-1" value={hotelForm.minPricePerNight} onChange={(e) => setHotelForm({ ...hotelForm, minPricePerNight: Number(e.target.value) })} />
            </div>
            <div className="sm:col-span-2">
              <label className="text-xs font-semibold uppercase text-stone-500">Description</label>
              <textarea rows={2} className="input-field mt-1" value={hotelForm.description} onChange={(e) => setHotelForm({ ...hotelForm, description: e.target.value })} />
            </div>
            <div className="sm:col-span-2">
              <label className="text-xs font-semibold uppercase text-stone-500">Amenities (comma-separated)</label>
              <input className="input-field mt-1" value={hotelForm.amenities} onChange={(e) => setHotelForm({ ...hotelForm, amenities: e.target.value })} />
            </div>
          </div>
          <button type="submit" className="btn-accent w-full">Register Hotel</button>
        </form>
      </Modal>

      {/* Modal: Add Room Category */}
      <Modal open={catModalOpen} onClose={() => setCatModalOpen(false)} title="Add Room Category">
        <form onSubmit={handleCreateCategory} className="space-y-3">
          <input required placeholder="Category name (e.g. Deluxe Sea View)" className="input-field" value={catForm.name} onChange={(e) => setCatForm({ ...catForm, name: e.target.value })} />
          <textarea rows={2} placeholder="Description" className="input-field" value={catForm.description} onChange={(e) => setCatForm({ ...catForm, description: e.target.value })} />
          <div className="grid grid-cols-2 gap-3">
            <input type="number" required min={500} placeholder="Price / night" className="input-field" value={catForm.pricePerNight} onChange={(e) => setCatForm({ ...catForm, pricePerNight: Number(e.target.value) })} />
            <input type="number" required min={1} max={10} placeholder="Max guests" className="input-field" value={catForm.maxOccupancy} onChange={(e) => setCatForm({ ...catForm, maxOccupancy: Number(e.target.value) })} />
            <input placeholder="Bed type" className="input-field" value={catForm.bedType} onChange={(e) => setCatForm({ ...catForm, bedType: e.target.value })} />
            <input type="number" placeholder="Area sq.ft" className="input-field" value={catForm.areaSqFt} onChange={(e) => setCatForm({ ...catForm, areaSqFt: Number(e.target.value) })} />
          </div>
          <input placeholder="Amenities (comma-separated)" className="input-field" value={catForm.amenities} onChange={(e) => setCatForm({ ...catForm, amenities: e.target.value })} />
          <button type="submit" className="btn-primary w-full">Create Category</button>
        </form>
      </Modal>

      {/* Modal: Add Room */}
      <Modal open={roomModalOpen} onClose={() => setRoomModalOpen(false)} title="Add Room to Inventory">
        <form onSubmit={handleCreateRoom} className="space-y-4">
          <div>
            <label className="text-xs font-semibold uppercase text-stone-500">Room Category</label>
            <select required className="input-field mt-1" value={roomForm.categoryId} onChange={(e) => setRoomForm({ ...roomForm, categoryId: Number(e.target.value) })}>
              {categories.map((c) => <option key={c.id} value={c.id}>{c.name} ({formatINR(c.pricePerNight)})</option>)}
            </select>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-semibold uppercase text-stone-500">Room Number</label>
              <input required placeholder="e.g. 401" className="input-field mt-1" value={roomForm.roomNumber} onChange={(e) => setRoomForm({ ...roomForm, roomNumber: e.target.value })} />
            </div>
            <div>
              <label className="text-xs font-semibold uppercase text-stone-500">Floor</label>
              <input type="number" min={0} required className="input-field mt-1" value={roomForm.floor} onChange={(e) => setRoomForm({ ...roomForm, floor: Number(e.target.value) })} />
            </div>
          </div>
          <button type="submit" className="btn-primary w-full">Add Room</button>
        </form>
      </Modal>
    </div>
  );
};
