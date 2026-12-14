import React from 'react';

export default function BrandLogo({ className = "w-11 h-11" }) {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Samosa Thintava Sireesha Logo"
    >
      <defs>
        <linearGradient id="samosaGold" x1="15" y1="20" x2="85" y2="85" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F59E0B" />
          <stop offset="55%" stopColor="#D97706" />
          <stop offset="100%" stopColor="#92400E" />
        </linearGradient>
        <linearGradient id="badgeBg" x1="0" y1="0" x2="100" y2="100" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#2A1D13" />
          <stop offset="100%" stopColor="#140D08" />
        </linearGradient>
      </defs>

      {/* Rounded Luxury Espresso Badge */}
      <rect x="4" y="4" width="92" height="92" rx="24" fill="url(#badgeBg)" stroke="#D97706" strokeWidth="2.5" />

      {/* Subtle Steam Wisps */}
      <path
        d="M42 23C42 19 45 18 45 14M52 21C52 17 55 16 55 12M61 24C61 20 64 19 64 15"
        stroke="#FCD34D"
        strokeWidth="2.4"
        strokeLinecap="round"
        opacity="0.85"
      />

      {/* Fresh Mint Leaf Accent */}
      <path
        d="M66 35C75 31 82 37 79 46C71 48 64 43 66 35Z"
        fill="#16A34A"
      />
      <path
        d="M67 43L76 37"
        stroke="#DCFCE7"
        strokeWidth="1.5"
        strokeLinecap="round"
      />

      {/* Golden Crispy Samosa Triangle */}
      <path
        d="M50 28C53 28 56 30 58 34L77 67C80 72 76 78 70 78H30C24 78 20 72 23 67L42 34C44 30 47 28 50 28Z"
        fill="url(#samosaGold)"
        stroke="#FDE68A"
        strokeWidth="2"
        strokeLinejoin="round"
      />

      {/* Pastry Fold & Crispy Texture Dots */}
      <path
        d="M27 68C40 65 60 65 73 68"
        stroke="#78350F"
        strokeWidth="2.2"
        strokeLinecap="round"
        opacity="0.65"
      />
      <circle cx="48" cy="47" r="1.8" fill="#FEF3C7" opacity="0.8" />
      <circle cx="55" cy="54" r="1.5" fill="#FEF3C7" opacity="0.7" />
      <circle cx="42" cy="56" r="2" fill="#FEF3C7" opacity="0.75" />
    </svg>
  );
}