import React from 'react';
import { Star } from 'lucide-react';

interface Props {
  rating: number;
  size?: 'sm' | 'md' | 'lg';
  interactive?: boolean;
  onChange?: (val: number) => void;
}

export const StarRating: React.FC<Props> = ({ rating, size = 'sm', interactive = false, onChange }) => {
  const sz = size === 'lg' ? 'h-6 w-6' : size === 'md' ? 'h-4 w-4' : 'h-3.5 w-3.5';
  return (
    <div className="inline-flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => {
        const filled = star <= Math.round(rating);
        return (
          <button
            key={star}
            type="button"
            disabled={!interactive}
            onClick={() => onChange?.(star)}
            className={interactive ? 'cursor-pointer hover:scale-110 transition' : 'cursor-default'}
          >
            <Star
              className={`${sz} ${filled ? 'fill-brass text-brass' : 'fill-transparent text-stone-300'}`}
            />
          </button>
        );
      })}
    </div>
  );
};
