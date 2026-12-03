import React from 'react';
import { PLATFORM_META } from '../../data/mockData';

export function PlatformGlyph({ platform, className = 'w-4 h-4' }) {
  switch (platform) {
    case 'instagram':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
          <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
          <circle cx="12" cy="12" r="4.2" />
          <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
        </svg>
      );
    case 'facebook':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
          <path d="M13.6 21v-8.1h2.7l.4-3.2h-3.1V7.6c0-.9.3-1.6 1.6-1.6h1.7V3.1c-.3 0-1.3-.1-2.5-.1-2.5 0-4.1 1.5-4.1 4.2v2.5H7.6v3.2h2.7V21h3.3z" />
        </svg>
      );
    case 'linkedin':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
          <path d="M6.9 8.5a2 2 0 1 1 0-4 2 2 0 0 1 0 4zM5.2 10h3.4v9.5H5.2V10zm5.5 0h3.2v1.3h.1c.5-.8 1.6-1.6 3.2-1.6 3.4 0 4 2.2 4 5.1v4.7h-3.4v-4.2c0-1 0-2.3-1.4-2.3s-1.6 1.1-1.6 2.2v4.3h-3.4V10z" />
        </svg>
      );
    case 'x':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
          <path d="M17.9 3.5h2.9l-6.4 7.3L22 20.5h-5.9l-4.6-6-5.3 6H3.3l6.8-7.8L2.9 3.5H9l4.2 5.5 4.7-5.5zm-1 15.3h1.6L8.2 5.1H6.5l10.4 13.7z" />
        </svg>
      );
    case 'gbp':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
          <path d="M3 9l1.8-5h14.4L21 9" />
          <path d="M3 9a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0" />
          <path d="M5 12v8h14v-8" />
          <path d="M10 20v-5h4v5" />
        </svg>
      );
    default:
      return null;
  }
}

/* Vibrant solid pill matching the Sociafy "Platform Performance Overview" table */
export function PlatformSolidPill({ platform, size = 'md' }) {
  const meta = PLATFORM_META[platform] || PLATFORM_META.instagram;
  const styles = {
    instagram: 'bg-[#F98748] text-white',
    facebook: 'bg-[#58DF74] text-[#0D3B19]',
    x: 'bg-[#E860F0] text-white',
    linkedin: 'bg-[#38B6FF] text-white',
    gbp: 'bg-[#FBBF24] text-[#451A03]',
  };
  const padding = size === 'sm' ? 'px-2.5 py-0.5 text-[11px]' : 'px-3 py-1 text-xs';

  return (
    <span
      className={`inline-flex items-center gap-1.5 font-semibold rounded-lg shadow-xs ${padding} ${
        styles[platform] || styles.instagram
      }`}
    >
      <PlatformGlyph platform={platform} className="w-3.5 h-3.5" />
      <span>{platform === 'gbp' ? 'Google Business' : platform === 'x' ? 'X (Twitter)' : meta.name}</span>
    </span>
  );
}

/* Soft tinted badge for cards, queues & calendar */
export function PlatformBadge({ platform, compact = false }) {
  const meta = PLATFORM_META[platform] || PLATFORM_META.instagram;
  const map = {
    instagram: 'bg-[#FFF1E8] text-[#C2410C] border-[#FDD8C2]',
    facebook: 'bg-[#EAFBF0] text-[#15803D] border-[#C5F2D4]',
    linkedin: 'bg-[#EAF7FF] text-[#0369A1] border-[#BFE6FF]',
    x: 'bg-[#FDF0FE] text-[#A21CAF] border-[#F6CEFA]',
    gbp: 'bg-[#FEF7E6] text-[#B45309] border-[#FDE4AD]',
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border font-semibold ${
        compact ? 'px-2 py-0.5 text-[11px]' : 'px-2.5 py-1 text-xs'
      } ${map[platform] || map.instagram}`}
    >
      <PlatformGlyph platform={platform} className="w-3.5 h-3.5 shrink-0" />
      {!compact && (
        <span>{platform === 'gbp' ? 'Google Business' : platform === 'x' ? 'X' : meta.name}</span>
      )}
    </span>
  );
}

export function PlatformCircleIcon({ platform, size = 'md' }) {
  const dims = size === 'lg' ? 'w-11 h-11' : size === 'sm' ? 'w-7 h-7' : 'w-9 h-9';
  const iconDims = size === 'lg' ? 'w-5 h-5' : size === 'sm' ? 'w-3.5 h-3.5' : 'w-4 h-4';
  const bgMap = {
    instagram: 'bg-gradient-to-br from-[#FA9256] via-[#F45D7F] to-[#E860F0] text-white',
    facebook: 'bg-[#1877F2] text-white',
    linkedin: 'bg-[#0A66C2] text-white',
    x: 'bg-[#18181B] text-white',
    gbp: 'bg-gradient-to-br from-[#38B6FF] to-[#22C55E] text-white',
  };

  return (
    <span className={`inline-flex items-center justify-center rounded-xl shrink-0 shadow-xs ${dims} ${bgMap[platform] || bgMap.instagram}`}>
      <PlatformGlyph platform={platform} className={iconDims} />
    </span>
  );
}
