import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { hotelApi } from '../api/services';
import type { Hotel } from '../types';
import { HotelCard } from '../components/HotelCard';
import { LoadingSpinner } from '../components/LoadingSpinner';
import { getTodayISO } from '../utils/format';

const AMENITY_OPTIONS = ['Free Wi-Fi', 'Pool', 'Spa', 'Breakfast Included', 'Parking', 'Gym', 'Restaurant'];

export const HotelsPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [hotels, setHotels] = useState<Hotel[]>([]);
  const [cities, setCities] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  const [city, setCity] = useState(searchParams.get('city') || '');
  const [q, setQ] = useState(searchParams.get('q') || '');
  const [minStars, setMinStars] = useState<number>(Number(searchParams.get('minStars')) || 0);
  const [maxPrice, setMaxPrice] = useState<number>(Number(searchParams.get('maxPrice')) || 25000);
  const [amenity, setAmenity] = useState(searchParams.get('amenity') || '');
  const [sortBy, setSortBy] = useState(searchParams.get('sortBy') || 'rating');

  const checkIn = searchParams.get('checkIn') || getTodayISO(1);
  const checkOut = searchParams.get('checkOut') || getTodayISO(3);
  const guests = Number(searchParams.get('guests')) || 2;

  useEffect(() => {
    hotelApi.cities().then(setCities).catch(() => {});
  }, []);

  useEffect(() => {
    setLoading(true);
    hotelApi
      .search({
        city: city || undefined,
        q: q || undefined,
        minStars: minStars > 0 ? minStars : undefined,
        maxPrice: maxPrice < 25000 ? maxPrice : undefined,
        amenity: amenity || undefined,
        sortBy,
      })
      .then(setHotels)
      .catch(() => setHotels([]))
      .finally(() => setLoading(false));
  }, [city, q, minStars, maxPrice, amenity, sortBy]);

  const clearFilters = () => {
    setCity('');
    setQ('');
    setMinStars(0);
    setMaxPrice(25000);
    setAmenity('');
    setSortBy('rating');
    setSearchParams({});
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-terracotta">Curated collection</p>
          <h1 className="mt-1 font-serif text-4xl font-semibold text-pine">
            {city ? `Stays in ${city}` : 'All Hotels & Retreats'}
          </h1>
          <p className="mt-1 text-sm text-stone-600">
            Showing {hotels.length} {hotels.length === 1 ? 'property' : 'properties'} · {guests} guests
          </p>
        </div>
        <div className="flex items-center gap-3">
          <label className="text-xs font-medium text-stone-500">Sort by</label>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="input-field w-44 py-2"
          >
            <option value="rating">Guest Rating</option>
            <option value="price_asc">Price: Low to High</option>
            <option value="price_desc">Price: High to Low</option>
            <option value="stars">Star Category</option>
          </select>
        </div>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-12">
        {/* Filter Sidebar */}
        <aside className="lg:col-span-3">
          <div className="card sticky top-24 p-5 space-y-5">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-2 text-sm font-semibold text-pine">
                <SlidersHorizontal className="h-4 w-4 text-terracotta" /> Filters
              </span>
              <button
                onClick={clearFilters}
                className="inline-flex items-center gap-1 text-xs font-medium text-terracotta hover:underline"
              >
                <X className="h-3.5 w-3.5" /> Reset
              </button>
            </div>

            <div>
              <label className="text-xs font-semibold uppercase tracking-wider text-stone-500">Search</label>
              <div className="relative mt-1.5">
                <Search className="absolute left-3 top-2.5 h-4 w-4 text-stone-400" />
                <input
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  placeholder="Hotel name or keyword"
                  className="input-field pl-9"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold uppercase tracking-wider text-stone-500">City</label>
              <select value={city} onChange={(e) => setCity(e.target.value)} className="input-field mt-1.5">
                <option value="">All destinations</option>
                {cities.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-xs font-semibold uppercase tracking-wider text-stone-500">Star Rating</label>
              <div className="mt-2 flex gap-2">
                {[0, 3, 4, 5].map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setMinStars(s)}
                    className={`flex-1 rounded-lg border py-1.5 text-xs font-semibold transition ${
                      minStars === s
                        ? 'border-pine bg-pine text-white'
                        : 'border-linen bg-white text-pine hover:border-pine'
                    }`}
                  >
                    {s === 0 ? 'Any' : `${s}★+`}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between">
                <label className="text-xs font-semibold uppercase tracking-wider text-stone-500">Max Price / Night</label>
                <span className="text-xs font-semibold text-pine">₹{maxPrice.toLocaleString('en-IN')}</span>
              </div>
              <input
                type="range"
                min={2000}
                max={25000}
                step={500}
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="mt-2 w-full accent-terracotta"
              />
            </div>

            <div>
              <label className="text-xs font-semibold uppercase tracking-wider text-stone-500">Amenity</label>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {AMENITY_OPTIONS.map((a) => (
                  <button
                    key={a}
                    type="button"
                    onClick={() => setAmenity((prev) => (prev === a ? '' : a))}
                    className={`rounded-full border px-2.5 py-1 text-[11px] font-medium transition ${
                      amenity === a
                        ? 'border-terracotta bg-terracotta text-white'
                        : 'border-linen bg-sand/40 text-pine/80 hover:border-terracotta'
                    }`}
                  >
                    {a}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </aside>

        {/* Results Grid */}
        <div className="lg:col-span-9">
          {loading ? (
            <LoadingSpinner label="Searching available hotels..." />
          ) : hotels.length === 0 ? (
            <div className="card p-12 text-center">
              <h3 className="font-serif text-2xl text-pine">No matching hotels found</h3>
              <p className="mt-2 text-sm text-stone-600">Try widening your price range or clearing filters.</p>
              <button onClick={clearFilters} className="btn-primary mt-5">
                Show All Hotels
              </button>
            </div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2">
              {hotels.map((hotel) => (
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
    </div>
  );
};
