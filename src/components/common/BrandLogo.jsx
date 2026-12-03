import React from 'react';
import { Link } from 'react-router-dom';
import { ankleLogoDark, ankleLogoWhite, ankleMark } from '../../assets/brandAssets';

export default function BrandLogo({
  to = '/',
  theme = 'light',
  collapsed = false,
  showProductTag = true,
  size = 'md',
}) {
  const logoSrc = theme === 'dark' ? ankleLogoWhite : ankleLogoDark;
  const imgHeight = size === 'lg' ? 'h-9' : size === 'sm' ? 'h-6' : 'h-7';

  const content = collapsed ? (
    <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-white border border-[#EFECE9] shadow-sm">
      <img
        src={ankleMark}
        alt="Ankle Gaming"
        className="w-7 h-7 object-contain"
      />
    </div>
  ) : (
    <div className="flex flex-col items-start gap-1 select-none">
      <img
        src={logoSrc}
        alt="Ankle Gaming — Design Your Future With Us"
        className={`${imgHeight} w-auto object-contain`}
      />
      {showProductTag && (
        <div className="flex items-center gap-1.5 pl-0.5">
          <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#F98748]" />
          <span
            className={`text-[10.5px] font-bold uppercase tracking-[0.14em] ${
              theme === 'dark' ? 'text-zinc-300' : 'text-[#52525B]'
            }`}
          >
            Social Hub
          </span>
        </div>
      )}
    </div>
  );

  if (!to) return content;

  return (
    <Link to={to} className="inline-flex items-center group focus:outline-none">
      {content}
    </Link>
  );
}
