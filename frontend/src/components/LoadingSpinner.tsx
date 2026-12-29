import React from 'react';

export const LoadingSpinner: React.FC<{ label?: string }> = ({ label = 'Loading...' }) => (
  <div className="flex flex-col items-center justify-center py-20 gap-3">
    <div className="h-9 w-9 animate-spin rounded-full border-[3px] border-linen border-t-terracotta" />
    <span className="text-sm text-stone-500">{label}</span>
  </div>
);
