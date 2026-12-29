import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Calendar, CheckCircle2, MapPin, Search, ShieldCheck, Sparkles, Users } from 'lucide-react';
import { hotelApi } from '../api/services';
import type { Hotel } from '../types';
import { HotelCard } from '../components/HotelCard';
import { LoadingSpinner } from '../components/LoadingSpinner';
import { getTodayISO } from '../utils/format';

const DESTINATIONS = [
  { name: 'Goa', tagline: 'Coastal sanctuaries', img: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=600&q=80' },
  { name: 'Jaipur', tagline: 'Heritage havelis', img: 'https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=600&q=80' },
  { name: 'Udaipur', tagline: 'Lakefront calm', img: 'https://images.unsplash.com/photo-1615836245337-f5b9b2303f10?auto=format&fit=crop&w=600&q=80' },
  { name: 'Manali', tagline: 'Himalayan retreats', img: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=600&q=80' },
];

export const HomePage: React.FC = () => {
  const navigate = useNavigate();
  const [hotels, setHotels] = useState<Hotel[]>([]);
  const [cities, setCities] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  const [city, setCity] = useState('');
  const [checkIn, setCheckIn] = useState(getTodayISO(1));
  const [checkOut, setCheckOut] = useState(getTodayISO(3));
  const [guests, setGuests] = useState(2);

  useEffect(() => {
    Promise.all([hotelApi.search({ sortBy: 'rating' }), hotelApi.cities()])
      .then(([h, c]) => {
        setHotels(h);
        setCities(c);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (city) params.set('city', city);
    if (checkIn) params.set('checkIn', checkIn);
    if (checkOut) params.set('checkOut', checkOut);
    params.set('guests', String(guests));
    navigate(`/hotels?${params.toString()}`);
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-pine">
        <img
          src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1800&q=80"
          alt="Luxury courtyard hotel"
          className="absolute inset-0 h-full w-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-pine/60 via-pine/55 to-pine/90" />

        <div className="relative mx-auto max-w-7xl px-4 pb-24 pt-20 sm:px-6 lg:px-8 lg:pt-28">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-ivory/25 bg-ivory/10 px-3.5 py-1 text-xs font-medium tracking-wider text-brass backdrop-blur-sm uppercase">
              <Sparkles className="h-3.5 w-3.5" /> Thoughtfully Curated Hospitality
            </span>
            <h1 className="mt-5 font-serif text-4xl font-semibold leading-tight text-white sm:text-5xl lg:text-6xl">
              Discover stays that feel like a <span className="italic text-brass">destination</span> of their own.
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-ivory/80 sm:text-lg">
              Browse heritage havelis, coastal villas, and alpine lodges across India with real-time
              room availability, transparent GST billing, and instant reservation confirmations.
            </p>
          </div>

          {/* Floating Search Bar */}
          <form
            onSubmit={handleSearch}
            className="mt-10 grid gap-3 rounded-2xl border border-linen/80 bg-white/95 p-3 shadow-2xl backdrop-blur-md md:grid-cols-12"
          >
            <div className="md:col-span-4 flex flex-col justify-center rounded-xl px-3 py-2 hover:bg-sand/50 transition">
              <label className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-stone-500">
                <MapPin className="h-3.5 w-3.5 text-terracotta" /> Destination
              </label>
              <input
                list="stayease-cities"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="Goa, Jaipur, Udaipur..."
                className="mt-1 w-full bg-transparent text-sm font-medium text-pine placeholder:text-stone-400 focus:outline-none"
              />
              <datalist id="stayease-cities">
                {cities.map((c) => (
                  <option key={c} value={c} />
                ))}
              </datalist>
            </div>

            <div className="md:col-span-2 flex flex-col justify-center rounded-xl border-t md:border-t-0 md:border-l border-linen px-3 py-2 hover:bg-sand/50 transition">
              <label className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-stone-500">
                <Calendar className="h-3.5 w-3.5 text-terracotta" /> Check-in
              </label>
              <input
                type="date"
                value={checkIn}
                min={getTodayISO(0)}
                onChange={(e) => setCheckIn(e.target.value)}
                className="mt-1 w-full bg-transparent text-sm font-medium text-pine focus:outline-none"
              />
            </div>

            <div className="md:col-span-2 flex flex-col justify-center rounded-xl border-t md:border-t-0 md:border-l border-linen px-3 py-2 hover:bg-sand/50 transition">
              <label className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-stone-500">
                <Calendar className="h-3.5 w-3.5 text-terracotta" /> Check-out
              </label>
              <input
                type="date"
                value={checkOut}
                min={checkIn || getTodayISO(1)}
                onChange={(e) => setCheckOut(e.target.value)}
                className="mt-1 w-full bg-transparent text-sm font-medium text-pine focus:outline-none"
              />
            </div>

            <div className="md:col-span-2 flex flex-col justify-center rounded-xl border-t md:border-t-0 md:border-l border-linen px-3 py-2 hover:bg-sand/50 transition">
              <label className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-stone-500">
                <Users className="h-3.5 w-3.5 text-terracotta" /> Guests
              </label>
              <select
                value={guests}
                onChange={(e) => setGuests(Number(e.target.value))}
                className="mt-1 w-full bg-transparent text-sm font-medium text-pine focus:outline-none"
              >
                {[1, 2, 3, 4].map((n) => (
                  <option key={n} value={n}>
                    {n} {n === 1 ? 'Guest' : 'Guests'}
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-2 flex items-stretch">
              <button type="submit" className="btn-accent w-full rounded-xl py-3 text-sm font-semibold">
                <Search className="h-4 w-4" /> Search Stays
              </button>
            </div>
          </form>
        </div>
      </section>

      {/* Destinations Strip */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-terracotta">Explore by city</p>
            <h2 className="mt-1 font-serif text-3xl font-semibold text-pine">Signature Destinations</h2>
          </div>
          <Link to="/hotels" className="text-sm font-medium text-terracotta hover:underline">
            View all hotels →
          </Link>
        </div>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {DESTINATIONS.map((d) => (
            <Link
              key={d.name}
              to={`/hotels?city=${d.name}&checkIn=${checkIn}&checkOut=${checkOut}&guests=${guests}`}
              className="group relative h-64 overflow-hidden rounded-2xl bg-pine shadow-sm"
            >
              <img
                src={d.img}
                alt={d.name}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-pine/85 via-pine/20 to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 text-white">
                <h3 className="font-serif text-2xl font-semibold">{d.name}</h3>
                <p className="text-xs text-ivory/80">{d.tagline}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Hotels */}
      <section className="bg-sand/50 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-terracotta">Guest favourites</p>
              <h2 className="mt-1 font-serif text-3xl font-semibold text-pine">Featured Properties</h2>
            </div>
            <Link to="/hotels" className="text-sm font-medium text-terracotta hover:underline">
              Explore all ({hotels.length}) →
            </Link>
          </div>
          <div className="mt-8">
            {loading ? (
              <LoadingSpinner label="Discovering hotels..." />
            ) : hotels.length === 0 ? (
              <div className="card p-10 text-center">
                <p className="font-serif text-xl text-pine">Backend services are offline</p>
                <p className="mt-2 text-sm text-stone-600">
                  Start the Spring Boot microservices and API Gateway on port 8080 to browse live hotels.
                </p>
              </div>
            ) : (
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {hotels.slice(0, 6).map((hotel) => (
                  <HotelCard
                    key={hotel.id}
                    hotel={hotel}
                    checkIn={checkIn}
                    checkOut={checkOut}
                    guests={guests}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Why StayEase */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-3">
          {[
            {
              icon: CheckCircle2,
              title: 'Real-Time Room Availability',
              desc: 'Date-overlap protection powered by our Booking & Room microservices guarantees zero double-bookings.',
            },
            {
              icon: ShieldCheck,
              title: 'Transparent GST Billing',
              desc: 'Instant itemized invoices computed server-side with automatic 12% / 18% GST slabs and online payment confirmation.',
            },
            {
              icon: Sparkles,
              title: 'Instant Kafka Notifications',
              desc: 'Event-driven confirmation receipts, check-in greetings, and checkout summaries delivered asynchronously via Apache Kafka.',
            },
          ].map((item) => (
            <div key={item.title} className="card p-7">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-terracotta-soft text-terracotta">
                <item.icon className="h-5 w-5" />
              </div>
              <h3 className="mt-4 font-serif text-xl font-semibold text-pine">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-stone-600">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
