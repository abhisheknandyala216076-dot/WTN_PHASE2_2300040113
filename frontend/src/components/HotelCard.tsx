import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Star } from 'lucide-react';
import type { Hotel } from '../types';
import { formatINR } from '../utils/format';

interface Props {
  hotel: Hotel;
  checkIn?: string;
  checkOut?: string;
  guests?: number;
}

export const HotelCard: React.FC<Props> = ({ hotel, checkIn, checkOut, guests }) => {
  const params = new URLSearchParams();
  if (checkIn) params.set('checkIn', checkIn);
  if (checkOut) params.set('checkOut', checkOut);
  if (guests) params.set('guests', String(guests));
  const query = params.toString();

  return (
    <Link
      to={`/hotels/${hotel.id}${query ? `?${query}` : ''}`}
      className="group card overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-lg flex flex-col"
    >
      <div className="relative h-56 overflow-hidden bg-sand">
        <img
          src={hotel.imageUrl || 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=900&q=80'}
          alt={hotel.name}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-pine/85 px-2.5 py-1 text-[11px] font-medium text-ivory backdrop-blur-sm">
          <span>{hotel.starRating}-Star</span>
        </div>
        {hotel.averageRating > 0 && (
          <div className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-1 text-xs font-semibold text-pine shadow-sm">
            <Star className="h-3.5 w-3.5 fill-brass text-brass" />
            <span>{hotel.averageRating.toFixed(1)}</span>
            <span className="font-normal text-stone-500">({hotel.reviewCount})</span>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center gap-1 text-xs font-medium text-terracotta">
          <MapPin className="h-3.5 w-3.5" />
          <span>
            {hotel.city}
            {hotel.state ? `, ${hotel.state}` : ''}
          </span>
        </div>
        <h3 className="mt-1.5 font-serif text-xl font-semibold text-pine group-hover:text-terracotta transition-colors">
          {hotel.name}
        </h3>
        <p className="mt-2 line-clamp-2 text-sm text-stone-600 leading-relaxed flex-1">
          {hotel.description}
        </p>

        {hotel.amenities?.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-1.5">
            {hotel.amenities.slice(0, 3).map((a) => (
              <span
                key={a}
                className="rounded-md bg-sand px-2 py-0.5 text-[11px] font-medium text-pine/75"
              >
                {a}
              </span>
            ))}
            {hotel.amenities.length > 3 && (
              <span className="rounded-md bg-sand/60 px-2 py-0.5 text-[11px] text-stone-500">
                +{hotel.amenities.length - 3} more
              </span>
            )}
          </div>
        )}

        <div className="mt-4 flex items-end justify-between border-t border-linen pt-4">
          <div>
            <span className="text-[11px] uppercase tracking-wider text-stone-500">Starting from</span>
            <div className="flex items-baseline gap-1">
              <span className="text-lg font-bold text-pine">{formatINR(hotel.minPricePerNight)}</span>
              <span className="text-xs text-stone-500">/ night</span>
            </div>
          </div>
          <span className="text-xs font-semibold text-terracotta group-hover:underline">
            View Rooms →
          </span>
        </div>
      </div>
    </Link>
  );
};
