import React from 'react';

export function KpiGridSkeleton({ count = 4 }) {
  const gridCols = count === 5 ? 'xl:grid-cols-5' : 'xl:grid-cols-4';
  return (
    <div className={`grid grid-cols-1 sm:grid-cols-2 ${gridCols} gap-4`}>
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="sociafy-card p-5 space-y-4">
          <div className="flex items-center justify-between">
            <div className="h-3.5 w-28 rounded-full skeleton-shimmer" />
            <div className="w-9 h-9 rounded-full skeleton-shimmer" />
          </div>
          <div className="space-y-2">
            <div className="h-7 w-24 rounded-lg skeleton-shimmer" />
            <div className="h-3 w-20 rounded-full skeleton-shimmer" />
          </div>
        </div>
      ))}
    </div>
  );
}

export function ChartCardSkeleton({ height = 'h-64' }) {
  return (
    <div className="sociafy-card p-5 space-y-4">
      <div className="flex items-center justify-between">
        <div className="h-4 w-40 rounded-full skeleton-shimmer" />
        <div className="h-7 w-24 rounded-full skeleton-shimmer" />
      </div>
      <div className={`w-full ${height} rounded-2xl skeleton-shimmer`} />
    </div>
  );
}
