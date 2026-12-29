import React, { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import {
  BedDouble,
  Calendar,
  Check,
  Clock,
  Mail,
  MapPin,
  Maximize2,
  Phone,
  Star,
  Trash2,
  Users,
} from 'lucide-react';
import { bookingApi, hotelApi, reviewApi, roomApi, roomCategoryApi } from '../api/services';
import { getErrorMessage } from '../api/client';
import type { Hotel, RatingSummary, Review, Room, RoomCategory } from '../types';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { LoadingSpinner } from '../components/LoadingSpinner';
import { StarRating } from '../components/StarRating';
import { calcNights, calcTax, formatDate, formatINR, getTodayISO } from '../utils/format';

export const HotelDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const hotelId = Number(id);
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { user, isAuthenticated, isAdmin } = useAuth();
  const { showToast } = useToast();

  const [hotel, setHotel] = useState<Hotel | null>(null);
  const [categories, setCategories] = useState<RoomCategory[]>([]);
  const [rooms, setRooms] = useState<Room[]>([]);
  const [unavailableRoomIds, setUnavailableRoomIds] = useState<number[]>([]);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [ratingSummary, setRatingSummary] = useState<RatingSummary | null>(null);
  const [loading, setLoading] = useState(true);

  const [checkIn, setCheckIn] = useState(searchParams.get('checkIn') || getTodayISO(1));
  const [checkOut, setCheckOut] = useState(searchParams.get('checkOut') || getTodayISO(3));
  const [guests, setGuests] = useState(Number(searchParams.get('guests')) || 2);

  // Review form
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewTitle, setReviewTitle] = useState('');
  const [reviewComment, setReviewComment] = useState('');
  const [submittingReview, setSubmittingReview] = useState(false);

  const nights = useMemo(() => calcNights(checkIn, checkOut), [checkIn, checkOut]);

  useEffect(() => {
    setLoading(true);
    Promise.all([
      hotelApi.getById(hotelId),
      roomCategoryApi.byHotel(hotelId),
      roomApi.byHotel(hotelId),
      reviewApi.byHotel(hotelId),
      reviewApi.summary(hotelId),
    ])
      .then(([h, cats, rms, revs, sum]) => {
        setHotel(h);
        setCategories(cats);
        setRooms(rms);
        setReviews(revs);
        setRatingSummary(sum);
      })
      .catch((err) => showToast(getErrorMessage(err, 'Failed to load hotel details'), 'error'))
      .finally(() => setLoading(false));
  }, [hotelId]);

  useEffect(() => {
    if (checkIn && checkOut && checkOut > checkIn) {
      bookingApi
        .unavailableRoomIds(hotelId, checkIn, checkOut)
        .then(setUnavailableRoomIds)
        .catch(() => setUnavailableRoomIds([]));
    }
  }, [hotelId, checkIn, checkOut]);

  const availableRoomsForCategory = (categoryId: number) =>
    rooms.filter(
      (r) =>
        r.categoryId === categoryId &&
        r.status === 'AVAILABLE' &&
        !unavailableRoomIds.includes(r.id)
    );

  const handleBook = (category: RoomCategory) => {
    if (nights <= 0) {
      showToast('Please select a check-out date after check-in', 'error');
      return;
    }
    const avail = availableRoomsForCategory(category.id);
    if (avail.length === 0) {
      showToast('No rooms available in this category for selected dates', 'error');
      return;
    }
    const chosenRoom = avail[0];
    const params = new URLSearchParams({
      hotelId: String(hotelId),
      roomId: String(chosenRoom.id),
      categoryId: String(category.id),
      checkIn,
      checkOut,
      guests: String(guests),
    });
    if (!isAuthenticated) {
      showToast('Please sign in to complete your reservation', 'info');
      navigate('/login', { state: { from: `/checkout?${params.toString()}` } });
      return;
    }
    navigate(`/checkout?${params.toString()}`);
  };

  const handleReviewSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewComment.trim()) return;
    setSubmittingReview(true);
    try {
      await reviewApi.create({
        hotelId,
        rating: reviewRating,
        title: reviewTitle.trim() || undefined,
        comment: reviewComment.trim(),
      });
      const [revs, sum] = await Promise.all([
        reviewApi.byHotel(hotelId),
        reviewApi.summary(hotelId),
      ]);
      setReviews(revs);
      setRatingSummary(sum);
      setReviewTitle('');
      setReviewComment('');
      setReviewRating(5);
      showToast('Thank you! Your review has been published.', 'success');
    } catch (err) {
      showToast(getErrorMessage(err, 'Could not submit review'), 'error');
    } finally {
      setSubmittingReview(false);
    }
  };

  const handleDeleteReview = async (reviewId: number) => {
    try {
      await reviewApi.remove(reviewId);
      const [revs, sum] = await Promise.all([
        reviewApi.byHotel(hotelId),
        reviewApi.summary(hotelId),
      ]);
      setReviews(revs);
      setRatingSummary(sum);
      showToast('Review deleted', 'success');
    } catch (err) {
      showToast(getErrorMessage(err, 'Could not delete review'), 'error');
    }
  };

  if (loading) return <LoadingSpinner label="Loading property details..." />;
  if (!hotel) {
    return (
      <div className="mx-auto max-w-xl px-4 py-20 text-center">
        <h2 className="font-serif text-3xl text-pine">Hotel not found</h2>
        <Link to="/hotels" className="btn-primary mt-5">
          Back to Hotels
        </Link>
      </div>
    );
  }

  const gallery = [hotel.imageUrl, ...(hotel.galleryUrls || [])].filter(Boolean) as string[];

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Breadcrumb */}
      <div className="text-xs text-stone-500 mb-4">
        <Link to="/hotels" className="hover:text-terracotta">Hotels</Link>
        <span className="mx-2">/</span>
        <Link to={`/hotels?city=${hotel.city}`} className="hover:text-terracotta">{hotel.city}</Link>
        <span className="mx-2">/</span>
        <span className="text-pine font-medium">{hotel.name}</span>
      </div>

      {/* Header */}
      <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <span className="rounded-full bg-pine px-2.5 py-0.5 text-[11px] font-semibold text-ivory">
              {hotel.starRating}-Star Luxury
            </span>
            <span className="flex items-center gap-1 text-xs font-medium text-terracotta">
              <MapPin className="h-3.5 w-3.5" /> {hotel.address}
            </span>
          </div>
          <h1 className="mt-2 font-serif text-3xl font-semibold text-pine sm:text-4xl">{hotel.name}</h1>
        </div>
        {ratingSummary && ratingSummary.totalReviews > 0 && (
          <div className="flex items-center gap-3 rounded-xl border border-linen bg-white px-4 py-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-pine text-sm font-bold text-brass">
              {ratingSummary.averageRating.toFixed(1)}
            </div>
            <div>
              <StarRating rating={ratingSummary.averageRating} size="sm" />
              <p className="text-xs text-stone-500">{ratingSummary.totalReviews} verified reviews</p>
            </div>
          </div>
        )}
      </div>

      {/* Gallery */}
      <div className="mt-6 grid gap-3 md:grid-cols-12 md:h-[400px]">
        <div className="md:col-span-8 overflow-hidden rounded-2xl bg-sand h-72 md:h-full">
          <img
            src={gallery[0]}
            alt={hotel.name}
            className="h-full w-full object-cover"
          />
        </div>
        <div className="md:col-span-4 grid grid-rows-2 gap-3 h-full">
          <div className="overflow-hidden rounded-2xl bg-sand h-40 md:h-full">
            <img
              src={gallery[1] || gallery[0]}
              alt={`${hotel.name} view 2`}
              className="h-full w-full object-cover"
            />
          </div>
          <div className="overflow-hidden rounded-2xl bg-sand h-40 md:h-full">
            <img
              src={gallery[2] || gallery[0]}
              alt={`${hotel.name} view 3`}
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </div>

      {/* About & Policies */}
      <div className="mt-8 grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-8 space-y-6">
          <div>
            <h2 className="font-serif text-2xl font-semibold text-pine">About the Property</h2>
            <p className="mt-3 text-sm leading-relaxed text-stone-600">{hotel.description}</p>
          </div>
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-widest text-terracotta">Amenities</h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {hotel.amenities.map((a) => (
                <span
                  key={a}
                  className="inline-flex items-center gap-1.5 rounded-full border border-linen bg-white px-3.5 py-1.5 text-xs font-medium text-pine"
                >
                  <Check className="h-3.5 w-3.5 text-emerald-600" /> {a}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-4">
          <div className="card p-5 space-y-3 text-sm">
            <h3 className="font-serif text-lg font-semibold text-pine">Property Information</h3>
            <div className="flex items-center gap-2.5 text-stone-600">
              <Clock className="h-4 w-4 text-terracotta" />
              <span>Check-in: <strong className="text-pine">{hotel.checkInTime}</strong> · Check-out: <strong className="text-pine">{hotel.checkOutTime}</strong></span>
            </div>
            {hotel.phone && (
              <div className="flex items-center gap-2.5 text-stone-600">
                <Phone className="h-4 w-4 text-terracotta" />
                <span>{hotel.phone}</span>
              </div>
            )}
            {hotel.email && (
              <div className="flex items-center gap-2.5 text-stone-600">
                <Mail className="h-4 w-4 text-terracotta" />
                <span>{hotel.email}</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Availability Picker & Room Categories */}
      <section id="rooms" className="mt-12">
        <div className="card p-5 flex flex-col gap-4 md:flex-row md:items-end md:justify-between bg-sand/50">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-terracotta">Live inventory</p>
            <h2 className="mt-1 font-serif text-2xl font-semibold text-pine">Select Your Room</h2>
          </div>
          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="text-[11px] font-semibold uppercase text-stone-500 flex items-center gap-1">
                <Calendar className="h-3 w-3" /> Check-in
              </label>
              <input
                type="date"
                value={checkIn}
                min={getTodayISO(0)}
                onChange={(e) => setCheckIn(e.target.value)}
                className="input-field mt-1 py-2 text-xs"
              />
            </div>
            <div>
              <label className="text-[11px] font-semibold uppercase text-stone-500 flex items-center gap-1">
                <Calendar className="h-3 w-3" /> Check-out
              </label>
              <input
                type="date"
                value={checkOut}
                min={checkIn || getTodayISO(1)}
                onChange={(e) => setCheckOut(e.target.value)}
                className="input-field mt-1 py-2 text-xs"
              />
            </div>
            <div>
              <label className="text-[11px] font-semibold uppercase text-stone-500 flex items-center gap-1">
                <Users className="h-3 w-3" /> Guests
              </label>
              <select
                value={guests}
                onChange={(e) => setGuests(Number(e.target.value))}
                className="input-field mt-1 py-2 text-xs"
              >
                {[1, 2, 3, 4].map((n) => (
                  <option key={n} value={n}>{n} {n === 1 ? 'Guest' : 'Guests'}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        <div className="mt-6 space-y-5">
          {categories.length === 0 ? (
            <div className="card p-10 text-center text-sm text-stone-500">
              No room categories configured for this property yet.
            </div>
          ) : (
            categories.map((cat) => {
              const availRooms = availableRoomsForCategory(cat.id);
              const fitsGuests = cat.maxOccupancy >= guests;
              const pricing = calcTax(cat.pricePerNight, Math.max(1, nights));
              return (
                <div key={cat.id} className="card overflow-hidden grid md:grid-cols-12">
                  <div className="md:col-span-4 h-56 md:h-auto bg-sand">
                    <img
                      src={cat.imageUrl || hotel.imageUrl}
                      alt={cat.name}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="md:col-span-5 p-6 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="font-serif text-xl font-semibold text-pine">{cat.name}</h3>
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                            availRooms.length > 0 && fitsGuests
                              ? 'bg-emerald-50 text-emerald-700'
                              : 'bg-rose-50 text-rose-700'
                          }`}
                        >
                          {!fitsGuests
                            ? `Max ${cat.maxOccupancy} guests`
                            : availRooms.length > 0
                            ? `${availRooms.length} left`
                            : 'Sold out'}
                        </span>
                      </div>
                      <p className="mt-2 text-sm text-stone-600 leading-relaxed">{cat.description}</p>
                      <div className="mt-3 flex flex-wrap gap-4 text-xs text-stone-600">
                        {cat.bedType && (
                          <span className="flex items-center gap-1">
                            <BedDouble className="h-3.5 w-3.5 text-terracotta" /> {cat.bedType}
                          </span>
                        )}
                        <span className="flex items-center gap-1">
                          <Users className="h-3.5 w-3.5 text-terracotta" /> Up to {cat.maxOccupancy} guests
                        </span>
                        {cat.areaSqFt && (
                          <span className="flex items-center gap-1">
                            <Maximize2 className="h-3.5 w-3.5 text-terracotta" /> {cat.areaSqFt} sq.ft
                          </span>
                        )}
                      </div>
                    </div>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {cat.amenities.map((a) => (
                        <span key={a} className="rounded bg-sand px-2 py-0.5 text-[11px] text-pine/75">
                          {a}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="md:col-span-3 border-t md:border-t-0 md:border-l border-linen bg-ivory/60 p-6 flex flex-col justify-between">
                    <div>
                      <span className="text-[11px] uppercase tracking-wider text-stone-500">Nightly rate</span>
                      <div className="text-2xl font-bold text-pine">{formatINR(cat.pricePerNight)}</div>
                      <p className="text-xs text-stone-500 mt-1">
                        {Math.max(1, nights)} {nights === 1 ? 'night' : 'nights'}: {formatINR(pricing.subtotal)}
                      </p>
                      <p className="text-[11px] text-stone-500">
                        + {Math.round(pricing.taxRate * 100)}% GST ({formatINR(pricing.taxAmount)})
                      </p>
                      <p className="text-xs font-semibold text-pine mt-1">
                        Total: {formatINR(pricing.total)}
                      </p>
                    </div>
                    <button
                      onClick={() => handleBook(cat)}
                      disabled={availRooms.length === 0 || !fitsGuests || nights <= 0}
                      className="btn-accent mt-4 w-full"
                    >
                      Book Room
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </section>

      {/* Guest Reviews */}
      <section className="mt-14 grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-4 space-y-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-terracotta">Verified feedback</p>
            <h2 className="mt-1 font-serif text-2xl font-semibold text-pine">Guest Reviews</h2>
          </div>

          {ratingSummary && (
            <div className="card p-5">
              <div className="flex items-center gap-4">
                <span className="font-serif text-4xl font-bold text-pine">
                  {ratingSummary.averageRating.toFixed(1)}
                </span>
                <div>
                  <StarRating rating={ratingSummary.averageRating} size="md" />
                  <p className="text-xs text-stone-500 mt-1">{ratingSummary.totalReviews} reviews</p>
                </div>
              </div>
              <div className="mt-4 space-y-2">
                {[5, 4, 3, 2, 1].map((s) => {
                  const count = ratingSummary.distribution?.[s] || 0;
                  const pct = ratingSummary.totalReviews > 0 ? (count / ratingSummary.totalReviews) * 100 : 0;
                  return (
                    <div key={s} className="flex items-center gap-2 text-xs">
                      <span className="w-6 flex items-center gap-0.5 text-stone-600">
                        {s} <Star className="h-3 w-3 fill-brass text-brass" />
                      </span>
                      <div className="flex-1 h-2 rounded-full bg-sand overflow-hidden">
                        <div className="h-full rounded-full bg-brass" style={{ width: `${pct}%` }} />
                      </div>
                      <span className="w-6 text-right text-stone-500">{count}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Review Submission Form */}
          <div className="card p-5">
            <h3 className="font-serif text-lg font-semibold text-pine">Share Your Experience</h3>
            {isAuthenticated ? (
              <form onSubmit={handleReviewSubmit} className="mt-3 space-y-3">
                <div>
                  <label className="text-xs font-medium text-stone-600 block mb-1">Your rating</label>
                  <StarRating rating={reviewRating} size="lg" interactive onChange={setReviewRating} />
                </div>
                <input
                  value={reviewTitle}
                  onChange={(e) => setReviewTitle(e.target.value)}
                  placeholder="Headline (optional)"
                  className="input-field"
                />
                <textarea
                  rows={3}
                  required
                  minLength={5}
                  value={reviewComment}
                  onChange={(e) => setReviewComment(e.target.value)}
                  placeholder="Tell future travellers about your stay..."
                  className="input-field"
                />
                <button type="submit" disabled={submittingReview} className="btn-primary w-full">
                  {submittingReview ? 'Publishing...' : 'Submit Review'}
                </button>
              </form>
            ) : (
              <div className="mt-3">
                <p className="text-sm text-stone-600">Sign in to leave a review for {hotel.name}.</p>
                <Link to="/login" className="btn-outline mt-3 w-full">
                  Sign In to Review
                </Link>
              </div>
            )}
          </div>
        </div>

        <div className="lg:col-span-8 space-y-4">
          {reviews.length === 0 ? (
            <div className="card p-10 text-center text-sm text-stone-500">
              No reviews yet. Be the first to review this property!
            </div>
          ) : (
            reviews.map((rev) => (
              <div key={rev.id} className="card p-5">
                <div className="flex items-start justify-between">
                  <div>
                    <div className="flex items-center gap-2.5">
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-terracotta-soft text-xs font-bold text-terracotta">
                        {rev.userName.charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-pine">{rev.userName}</p>
                        <p className="text-[11px] text-stone-500">{formatDate(rev.createdAt)}</p>
                      </div>
                    </div>
                    <div className="mt-3 flex items-center gap-2">
                      <StarRating rating={rev.rating} size="sm" />
                      {rev.title && <span className="text-sm font-semibold text-pine">{rev.title}</span>}
                    </div>
                    <p className="mt-2 text-sm text-stone-600 leading-relaxed">{rev.comment}</p>
                  </div>
                  {(isAdmin || user?.id === rev.userId) && (
                    <button
                      onClick={() => handleDeleteReview(rev.id)}
                      className="rounded-lg p-1.5 text-stone-400 hover:bg-rose-50 hover:text-rose-600 transition"
                      title="Delete review"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      </section>
    </div>
  );
};
