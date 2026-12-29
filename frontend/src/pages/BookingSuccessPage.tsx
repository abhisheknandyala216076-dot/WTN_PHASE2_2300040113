import React, { useEffect, useState } from 'react';
import { Link, useLocation, useParams } from 'react-router-dom';
import { CheckCircle2, Printer, ArrowRight, Bell } from 'lucide-react';
import { bookingApi, paymentApi } from '../api/services';
import type { Booking, Payment } from '../types';
import { LoadingSpinner } from '../components/LoadingSpinner';
import { StatusBadge } from '../components/StatusBadge';
import { formatDate, formatDateTime, formatINR } from '../utils/format';

export const BookingSuccessPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const location = useLocation();
  const state = location.state as { booking?: Booking; payment?: Payment } | null;

  const [booking, setBooking] = useState<Booking | null>(state?.booking || null);
  const [payment, setPayment] = useState<Payment | null>(state?.payment || null);
  const [loading, setLoading] = useState(!state?.booking);

  useEffect(() => {
    if (!booking && id) {
      Promise.all([
        bookingApi.getById(Number(id)),
        paymentApi.byBooking(Number(id)).catch(() => null),
      ])
        .then(([b, p]) => {
          setBooking(b);
          setPayment(p);
        })
        .finally(() => setLoading(false));
    }
  }, [id]);

  if (loading) return <LoadingSpinner label="Loading confirmation..." />;
  if (!booking) {
    return (
      <div className="mx-auto max-w-lg px-4 py-20 text-center">
        <h2 className="font-serif text-2xl text-pine">Booking not found</h2>
        <Link to="/my-bookings" className="btn-primary mt-5">Go to My Bookings</Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <div className="text-center no-print">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
          <CheckCircle2 className="h-9 w-9" />
        </div>
        <h1 className="mt-4 font-serif text-3xl font-semibold text-pine sm:text-4xl">
          Reservation Confirmed!
        </h1>
        <p className="mt-2 text-sm text-stone-600">
          Your stay at <strong>{booking.hotelName}</strong> is booked. A confirmation notification has been
          queued via Apache Kafka to <span className="font-medium text-pine">{booking.guestEmail}</span>.
        </p>
      </div>

      {/* Printable Invoice Card */}
      <div className="card mt-8 p-8 space-y-6">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-linen pb-5">
          <div>
            <span className="font-serif text-2xl font-bold text-pine">StayEase Invoice</span>
            <p className="text-xs text-stone-500 mt-1">
              Booking Ref: <strong className="text-pine">{booking.bookingReference}</strong>
            </p>
            {payment && (
              <p className="text-xs text-stone-500">
                Invoice #: <strong className="text-pine">{payment.invoiceNumber}</strong> · Txn: {payment.transactionRef}
              </p>
            )}
          </div>
          <div className="flex items-center gap-2">
            <StatusBadge status={booking.status} />
            <StatusBadge status={booking.paymentStatus} />
          </div>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 text-sm">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-stone-500">Guest</p>
            <p className="mt-1 font-semibold text-pine">{booking.guestName}</p>
            <p className="text-stone-600">{booking.guestEmail}</p>
            {booking.guestPhone && <p className="text-stone-600">{booking.guestPhone}</p>}
          </div>
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-stone-500">Property & Room</p>
            <p className="mt-1 font-semibold text-pine">{booking.hotelName}</p>
            <p className="text-stone-600">{booking.categoryName} · Room {booking.roomNumber}</p>
            <p className="text-stone-600">{booking.hotelCity}</p>
          </div>
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-stone-500">Stay Dates</p>
            <p className="mt-1 font-medium text-pine">
              {formatDate(booking.checkInDate)} → {formatDate(booking.checkOutDate)}
            </p>
            <p className="text-stone-600">{booking.nights} {booking.nights === 1 ? 'night' : 'nights'} · {booking.guests} guests</p>
          </div>
          {payment && (
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-stone-500">Payment</p>
              <p className="mt-1 font-medium text-pine">{payment.paymentMethod.replace('_', ' ')}</p>
              <p className="text-stone-600">Paid {formatDateTime(payment.paidAt)}</p>
            </div>
          )}
        </div>

        <div className="rounded-xl bg-sand/50 p-5 space-y-2 text-sm">
          <div className="flex justify-between text-stone-600">
            <span>Room Charges ({formatINR(booking.pricePerNight)} × {booking.nights} nights)</span>
            <span>{formatINR(booking.subtotal)}</span>
          </div>
          <div className="flex justify-between text-stone-600">
            <span>Taxes & GST</span>
            <span>{formatINR(booking.taxAmount)}</span>
          </div>
          <div className="flex justify-between border-t border-linen pt-3 text-lg font-bold text-pine">
            <span>Total Paid</span>
            <span>{formatINR(booking.totalAmount)}</span>
          </div>
        </div>

        <div className="flex flex-wrap gap-3 pt-2 no-print">
          <button onClick={() => window.print()} className="btn-outline">
            <Printer className="h-4 w-4" /> Print Invoice
          </button>
          <Link to="/notifications" className="btn-outline">
            <Bell className="h-4 w-4" /> View Notifications
          </Link>
          <Link to="/my-bookings" className="btn-primary ml-auto">
            My Bookings <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
};
