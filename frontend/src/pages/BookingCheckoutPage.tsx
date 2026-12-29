import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Calendar, CheckCircle2, CreditCard, Landmark, Lock, ShieldCheck, Smartphone, Wallet } from 'lucide-react';
import { bookingApi, hotelApi, paymentApi, roomApi, roomCategoryApi } from '../api/services';
import { getErrorMessage } from '../api/client';
import type { Hotel, PaymentMethod, Room, RoomCategory } from '../types';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { LoadingSpinner } from '../components/LoadingSpinner';
import { calcNights, calcTax, formatDate, formatINR } from '../utils/format';

const PAYMENT_METHODS: { id: PaymentMethod; label: string; desc: string; icon: React.ElementType }[] = [
  { id: 'UPI', label: 'UPI', desc: 'Google Pay, PhonePe, Paytm', icon: Smartphone },
  { id: 'CARD', label: 'Credit / Debit Card', desc: 'Visa, Mastercard, RuPay', icon: CreditCard },
  { id: 'NET_BANKING', label: 'Net Banking', desc: 'All major Indian banks', icon: Landmark },
  { id: 'WALLET', label: 'Wallet', desc: 'Amazon Pay, PayZapp', icon: Wallet },
];

export const BookingCheckoutPage: React.FC = () => {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { showToast } = useToast();

  const hotelId = Number(params.get('hotelId'));
  const roomId = Number(params.get('roomId'));
  const categoryId = Number(params.get('categoryId'));
  const checkIn = params.get('checkIn') || '';
  const checkOut = params.get('checkOut') || '';
  const guests = Number(params.get('guests')) || 2;

  const [hotel, setHotel] = useState<Hotel | null>(null);
  const [room, setRoom] = useState<Room | null>(null);
  const [category, setCategory] = useState<RoomCategory | null>(null);
  const [loading, setLoading] = useState(true);

  const [guestName, setGuestName] = useState(user?.fullName || '');
  const [guestEmail, setGuestEmail] = useState(user?.email || '');
  const [guestPhone, setGuestPhone] = useState(user?.phone || '');
  const [specialRequests, setSpecialRequests] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('UPI');
  const [submitting, setSubmitting] = useState(false);

  const nights = useMemo(() => calcNights(checkIn, checkOut), [checkIn, checkOut]);

  useEffect(() => {
    if (!hotelId || !roomId) {
      navigate('/hotels');
      return;
    }
    Promise.all([
      hotelApi.getById(hotelId),
      roomApi.byHotel(hotelId),
      roomCategoryApi.byHotel(hotelId),
    ])
      .then(([h, rms, cats]) => {
        setHotel(h);
        setRoom(rms.find((r) => r.id === roomId) || null);
        setCategory(cats.find((c) => c.id === categoryId) || null);
      })
      .catch((err) => showToast(getErrorMessage(err), 'error'))
      .finally(() => setLoading(false));
  }, [hotelId, roomId, categoryId]);

  if (loading) return <LoadingSpinner label="Preparing your reservation..." />;
  if (!hotel || !room || !category) {
    return (
      <div className="mx-auto max-w-lg px-4 py-20 text-center">
        <h2 className="font-serif text-2xl text-pine">Reservation details missing</h2>
      </div>
    );
  }

  const pricing = calcTax(category.pricePerNight, Math.max(1, nights));

  const handleConfirmAndPay = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      // Step 1: Create Booking (booking-service validates overlap & calculates GST server-side)
      const booking = await bookingApi.create({
        hotelId,
        roomId,
        checkInDate: checkIn,
        checkOutDate: checkOut,
        guests,
        guestName,
        guestEmail,
        guestPhone,
        specialRequests: specialRequests.trim() || undefined,
      });

      // Step 2: Process Payment (payment-service generates invoice, confirms booking & emits Kafka event)
      const payment = await paymentApi.pay({
        bookingId: booking.id,
        bookingReference: booking.bookingReference,
        hotelName: hotel.name,
        amount: booking.totalAmount,
        paymentMethod,
      });

      showToast('Reservation confirmed! Invoice generated.', 'success');
      navigate(`/booking-success/${booking.id}`, {
        state: { booking: { ...booking, status: 'CONFIRMED', paymentStatus: 'PAID' }, payment },
        replace: true,
      });
    } catch (err) {
      showToast(getErrorMessage(err, 'Could not complete booking'), 'error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-terracotta">Secure checkout</p>
        <h1 className="mt-1 font-serif text-3xl font-semibold text-pine sm:text-4xl">Confirm & Pay</h1>
      </div>

      <form onSubmit={handleConfirmAndPay} className="grid gap-8 lg:grid-cols-12">
        {/* Left: Guest Info + Payment */}
        <div className="lg:col-span-7 space-y-6">
          <div className="card p-6">
            <h2 className="font-serif text-xl font-semibold text-pine">Guest Details</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className="text-xs font-semibold uppercase tracking-wider text-stone-500">Full Name</label>
                <input
                  required
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  className="input-field mt-1.5"
                />
              </div>
              <div>
                <label className="text-xs font-semibold uppercase tracking-wider text-stone-500">Email Address</label>
                <input
                  type="email"
                  required
                  value={guestEmail}
                  onChange={(e) => setGuestEmail(e.target.value)}
                  className="input-field mt-1.5"
                />
              </div>
              <div>
                <label className="text-xs font-semibold uppercase tracking-wider text-stone-500">Phone Number</label>
                <input
                  required
                  value={guestPhone}
                  onChange={(e) => setGuestPhone(e.target.value)}
                  placeholder="+91 98200 00000"
                  className="input-field mt-1.5"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="text-xs font-semibold uppercase tracking-wider text-stone-500">
                  Special Requests (Optional)
                </label>
                <textarea
                  rows={2}
                  value={specialRequests}
                  onChange={(e) => setSpecialRequests(e.target.value)}
                  placeholder="Early check-in, high floor, airport pickup..."
                  className="input-field mt-1.5"
                />
              </div>
            </div>
          </div>

          <div className="card p-6">
            <div className="flex items-center justify-between">
              <h2 className="font-serif text-xl font-semibold text-pine">Payment Method</h2>
              <span className="inline-flex items-center gap-1 text-xs text-emerald-700 font-medium">
                <Lock className="h-3.5 w-3.5" /> Simulated Secure Pay
              </span>
            </div>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {PAYMENT_METHODS.map((pm) => (
                <button
                  key={pm.id}
                  type="button"
                  onClick={() => setPaymentMethod(pm.id)}
                  className={`flex items-start gap-3 rounded-xl border p-4 text-left transition ${
                    paymentMethod === pm.id
                      ? 'border-pine bg-sand/70 ring-1 ring-pine'
                      : 'border-linen bg-white hover:border-pine/50'
                  }`}
                >
                  <pm.icon className="h-5 w-5 text-terracotta shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-semibold text-pine">{pm.label}</p>
                    <p className="text-xs text-stone-500">{pm.desc}</p>
                  </div>
                </button>
              ))}
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="btn-accent mt-6 w-full py-3.5 text-base font-semibold"
            >
              {submitting ? 'Processing reservation & payment...' : `Pay ${formatINR(pricing.total)} & Confirm Booking`}
            </button>

            <p className="mt-3 flex items-center justify-center gap-1.5 text-xs text-stone-500">
              <ShieldCheck className="h-4 w-4 text-emerald-600" />
              Instant reservation confirmation & GST invoice sent via Notification Service (Kafka).
            </p>
          </div>
        </div>

        {/* Right: Summary Card */}
        <div className="lg:col-span-5">
          <div className="card sticky top-24 overflow-hidden">
            <img
              src={category.imageUrl || hotel.imageUrl}
              alt={hotel.name}
              className="h-48 w-full object-cover"
            />
            <div className="p-6 space-y-4">
              <div>
                <p className="text-xs font-medium text-terracotta">{hotel.city}</p>
                <h3 className="font-serif text-2xl font-semibold text-pine">{hotel.name}</h3>
                <p className="text-sm text-stone-600 mt-1">
                  {category.name} · Room {room.roomNumber}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3 rounded-xl bg-sand/60 p-3.5 text-xs">
                <div>
                  <span className="text-stone-500 flex items-center gap-1">
                    <Calendar className="h-3 w-3" /> Check-in
                  </span>
                  <p className="mt-0.5 font-semibold text-pine">{formatDate(checkIn)}</p>
                </div>
                <div>
                  <span className="text-stone-500 flex items-center gap-1">
                    <Calendar className="h-3 w-3" /> Check-out
                  </span>
                  <p className="mt-0.5 font-semibold text-pine">{formatDate(checkOut)}</p>
                </div>
              </div>

              <div className="border-t border-linen pt-4 space-y-2 text-sm">
                <div className="flex justify-between text-stone-600">
                  <span>
                    {formatINR(category.pricePerNight)} × {nights} {nights === 1 ? 'night' : 'nights'}
                  </span>
                  <span>{formatINR(pricing.subtotal)}</span>
                </div>
                <div className="flex justify-between text-stone-600">
                  <span>GST ({Math.round(pricing.taxRate * 100)}%)</span>
                  <span>{formatINR(pricing.taxAmount)}</span>
                </div>
                <div className="flex justify-between border-t border-linen pt-3 text-base font-bold text-pine">
                  <span>Total Payable</span>
                  <span>{formatINR(pricing.total)}</span>
                </div>
              </div>

              <div className="flex items-start gap-2 rounded-lg bg-emerald-50 p-3 text-xs text-emerald-800">
                <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>Free cancellation prior to check-in. Room #{room.roomNumber} is held upon confirmation.</span>
              </div>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
};
