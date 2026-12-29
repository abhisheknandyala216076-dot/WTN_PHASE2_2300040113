import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, FileText, MapPin, Star, XCircle } from 'lucide-react';
import { bookingApi, paymentApi } from '../api/services';
import { getErrorMessage } from '../api/client';
import type { Booking, Payment } from '../types';
import { useToast } from '../context/ToastContext';
import { LoadingSpinner } from '../components/LoadingSpinner';
import { StatusBadge } from '../components/StatusBadge';
import { Modal } from '../components/Modal';
import { formatDate, formatDateTime, formatINR } from '../utils/format';

export const MyBookingsPage: React.FC = () => {
  const { showToast } = useToast();
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [invoiceModal, setInvoiceModal] = useState<{ booking: Booking; payment: Payment | null } | null>(null);

  const loadBookings = () => {
    setLoading(true);
    bookingApi
      .myBookings()
      .then(setBookings)
      .catch((err) => showToast(getErrorMessage(err), 'error'))
      .finally(() => setLoading(false));
  };

  useEffect(loadBookings, []);

  const handleCancel = async (b: Booking) => {
    if (!window.confirm(`Cancel reservation ${b.bookingReference} at ${b.hotelName}?`)) return;
    try {
      await bookingApi.cancel(b.id);
      if (b.paymentStatus === 'PAID') {
        try {
          const p = await paymentApi.byBooking(b.id);
          await paymentApi.refund(p.id);
        } catch {
          // ignore if no payment record
        }
      }
      showToast('Booking cancelled successfully', 'success');
      loadBookings();
    } catch (err) {
      showToast(getErrorMessage(err), 'error');
    }
  };

  const openInvoice = async (b: Booking) => {
    try {
      const p = await paymentApi.byBooking(b.id).catch(() => null);
      setInvoiceModal({ booking: b, payment: p });
    } catch {
      setInvoiceModal({ booking: b, payment: null });
    }
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-terracotta">Travel history</p>
          <h1 className="mt-1 font-serif text-3xl font-semibold text-pine sm:text-4xl">My Bookings</h1>
        </div>
        <Link to="/hotels" className="btn-primary">
          Book Another Stay
        </Link>
      </div>

      <div className="mt-8">
        {loading ? (
          <LoadingSpinner label="Loading your reservations..." />
        ) : bookings.length === 0 ? (
          <div className="card p-14 text-center">
            <h3 className="font-serif text-2xl text-pine">No reservations yet</h3>
            <p className="mt-2 text-sm text-stone-600">
              Start exploring our curated collection of heritage hotels and coastal resorts.
            </p>
            <Link to="/hotels" className="btn-accent mt-5">
              Browse Hotels
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {bookings.map((b) => (
              <div key={b.id} className="card p-6 flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded bg-sand px-2 py-0.5 font-mono text-xs font-semibold text-pine">
                      {b.bookingReference}
                    </span>
                    <StatusBadge status={b.status} />
                    <StatusBadge status={b.paymentStatus} />
                  </div>
                  <h3 className="font-serif text-2xl font-semibold text-pine">{b.hotelName}</h3>
                  <p className="text-sm text-stone-600">
                    {b.categoryName} · Room {b.roomNumber} · {b.guests} guests
                  </p>
                  <div className="flex flex-wrap items-center gap-4 text-xs text-stone-500 pt-1">
                    <span className="flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5 text-terracotta" /> {b.hotelCity}
                    </span>
                    <span className="flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5 text-terracotta" />
                      {formatDate(b.checkInDate)} → {formatDate(b.checkOutDate)} ({b.nights} nights)
                    </span>
                  </div>
                </div>

                <div className="flex flex-col items-start md:items-end gap-3 border-t md:border-t-0 border-linen pt-4 md:pt-0">
                  <div className="md:text-right">
                    <span className="text-[11px] uppercase tracking-wider text-stone-500">Total Amount</span>
                    <p className="text-xl font-bold text-pine">{formatINR(b.totalAmount)}</p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <button onClick={() => openInvoice(b)} className="btn-outline py-1.5 px-3 text-xs">
                      <FileText className="h-3.5 w-3.5" /> Invoice
                    </button>
                    {b.status === 'CHECKED_OUT' && (
                      <Link to={`/hotels/${b.hotelId}`} className="btn-outline py-1.5 px-3 text-xs">
                        <Star className="h-3.5 w-3.5 text-brass" /> Write Review
                      </Link>
                    )}
                    {(b.status === 'PENDING' || b.status === 'CONFIRMED') && (
                      <button
                        onClick={() => handleCancel(b)}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-rose-200 bg-rose-50 px-3 py-1.5 text-xs font-medium text-rose-700 hover:bg-rose-100 transition"
                      >
                        <XCircle className="h-3.5 w-3.5" /> Cancel
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Invoice Modal */}
      <Modal
        open={Boolean(invoiceModal)}
        onClose={() => setInvoiceModal(null)}
        title="Booking Invoice"
        maxWidth="max-w-lg"
      >
        {invoiceModal && (
          <div className="space-y-4 text-sm">
            <div className="flex justify-between border-b border-linen pb-3">
              <div>
                <p className="font-serif text-xl font-semibold text-pine">{invoiceModal.booking.hotelName}</p>
                <p className="text-xs text-stone-500">{invoiceModal.booking.bookingReference}</p>
              </div>
              <StatusBadge status={invoiceModal.booking.paymentStatus} />
            </div>
            <div className="space-y-1.5 text-stone-600">
              <div className="flex justify-between">
                <span>Room</span>
                <span className="font-medium text-pine">
                  {invoiceModal.booking.categoryName} (#{invoiceModal.booking.roomNumber})
                </span>
              </div>
              <div className="flex justify-between">
                <span>Dates</span>
                <span className="font-medium text-pine">
                  {formatDate(invoiceModal.booking.checkInDate)} – {formatDate(invoiceModal.booking.checkOutDate)}
                </span>
              </div>
              {invoiceModal.payment && (
                <>
                  <div className="flex justify-between">
                    <span>Invoice #</span>
                    <span className="font-mono text-pine">{invoiceModal.payment.invoiceNumber}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Transaction Ref</span>
                    <span className="font-mono text-pine">{invoiceModal.payment.transactionRef}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Method / Date</span>
                    <span className="text-pine">
                      {invoiceModal.payment.paymentMethod} · {formatDateTime(invoiceModal.payment.paidAt)}
                    </span>
                  </div>
                </>
              )}
            </div>
            <div className="rounded-xl bg-sand/50 p-4 space-y-1.5">
              <div className="flex justify-between text-stone-600">
                <span>Subtotal ({invoiceModal.booking.nights} nights)</span>
                <span>{formatINR(invoiceModal.booking.subtotal)}</span>
              </div>
              <div className="flex justify-between text-stone-600">
                <span>GST</span>
                <span>{formatINR(invoiceModal.booking.taxAmount)}</span>
              </div>
              <div className="flex justify-between border-t border-linen pt-2 font-bold text-pine text-base">
                <span>Total</span>
                <span>{formatINR(invoiceModal.booking.totalAmount)}</span>
              </div>
            </div>
            <button onClick={() => window.print()} className="btn-primary w-full no-print">
              Print Invoice
            </button>
          </div>
        )}
      </Modal>
    </div>
  );
};
