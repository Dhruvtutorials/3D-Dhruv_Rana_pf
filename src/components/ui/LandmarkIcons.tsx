import React from 'react';

export const CompassIcon: React.FC<{ size?: number }> = ({ size = 48 }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
    <circle cx="32" cy="32" r="20" stroke="currentColor" strokeWidth="2.4" />
    <circle cx="32" cy="32" r="14" stroke="currentColor" strokeWidth="1.4" opacity="0.6" />
    <polygon points="32,8 36,28 56,32 36,36 32,56 28,36 8,32 28,28" fill="currentColor" />
    <circle cx="32" cy="32" r="3.5" fill="#2c1d28" stroke="currentColor" strokeWidth="1.5" />
  </svg>
);

export const EiffelIcon: React.FC<{ size?: number; strokeColor?: string }> = ({
  size = 50,
  strokeColor
}) => (
  <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
    <path
      d="M32 5L30.5 19L27.5 34L20 55H25.5C27 49 29 46 32 46C35 46 37 49 38.5 55H44L36.5 34L33.5 19L32 5Z"
      fill={strokeColor ? 'rgba(255,255,255,0.2)' : 'currentColor'}
      stroke={strokeColor || 'currentColor'}
      strokeWidth={strokeColor ? '1.8' : '0'}
      strokeLinejoin="round"
    />
    <rect x="27" y="25" width="10" height="2.4" fill="currentColor" />
    <rect x="24" y="36" width="16" height="2.6" fill="currentColor" />
    <line x1="16" y1="56" x2="48" y2="56" stroke="currentColor" strokeWidth="2" />
  </svg>
);

export const MonumentIcon: React.FC<{ size?: number; strokeColor?: string }> = ({
  size = 50,
  strokeColor
}) => (
  <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
    <circle cx="32" cy="11" r="5" stroke="currentColor" strokeWidth="2.4" />
    <path
      d="M27 17L28 11M37 17L36 11M29 22H35L36 39L38 54H26L28 39L29 22Z"
      fill={strokeColor ? 'rgba(255,255,255,0.2)' : 'currentColor'}
      stroke="currentColor"
      strokeWidth="2"
      strokeLinejoin="round"
    />
    <line x1="20" y1="56" x2="44" y2="56" stroke="currentColor" strokeWidth="2" />
  </svg>
);

export const AtomiumIcon: React.FC<{ size?: number; strokeColor?: string }> = ({
  size = 50,
  strokeColor
}) => (
  <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
    <line x1="32" y1="12" x2="32" y2="52" stroke="currentColor" strokeWidth="2" />
    <line x1="15" y1="22" x2="49" y2="42" stroke="currentColor" strokeWidth="2" />
    <line x1="49" y1="22" x2="15" y2="42" stroke="currentColor" strokeWidth="2" />
    <line x1="15" y1="22" x2="32" y2="12" stroke="currentColor" strokeWidth="1.8" />
    <line x1="49" y1="22" x2="32" y2="12" stroke="currentColor" strokeWidth="1.8" />
    <line x1="15" y1="42" x2="32" y2="52" stroke="currentColor" strokeWidth="1.8" />
    <line x1="49" y1="42" x2="32" y2="52" stroke="currentColor" strokeWidth="1.8" />
    <line x1="15" y1="22" x2="15" y2="42" stroke="currentColor" strokeWidth="1.8" />
    <line x1="49" y1="22" x2="49" y2="42" stroke="currentColor" strokeWidth="1.8" />
    <line x1="20" y1="56" x2="27" y2="42" stroke="currentColor" strokeWidth="2.2" />
    <line x1="44" y1="56" x2="37" y2="42" stroke="currentColor" strokeWidth="2.2" />
    {[
      [32, 12],
      [32, 32],
      [32, 52],
      [15, 22],
      [49, 22],
      [15, 42],
      [49, 42]
    ].map(([cx, cy], i) => (
      <circle
        key={i}
        cx={cx}
        cy={cy}
        r="4.5"
        fill={strokeColor || '#ffffff'}
        stroke="currentColor"
        strokeWidth="1.8"
      />
    ))}
  </svg>
);

export const LoaderScooterSvg: React.FC = () => (
  <svg width="230" height="176" viewBox="0 0 230 180" fill="none">
    <defs>
      <linearGradient id="tanBody" x1="40" y1="70" x2="180" y2="145" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#d9a07e" />
        <stop offset="100%" stopColor="#b07658" />
      </linearGradient>
      <linearGradient id="yellowCowl" x1="40" y1="100" x2="185" y2="135" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#efe6a3" />
        <stop offset="100%" stopColor="#cbbd70" />
      </linearGradient>
      <linearGradient id="sweaterGrad" x1="70" y1="45" x2="120" y2="105" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#6b7385" />
        <stop offset="100%" stopColor="#414754" />
      </linearGradient>
      <linearGradient id="helmetGrad" x1="84" y1="24" x2="106" y2="48" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#f5ae5b" />
        <stop offset="100%" stopColor="#d1772c" />
      </linearGradient>
      <radialGradient id="groundShadow" cx="0.5" cy="0.5" r="0.5">
        <stop offset="0%" stopColor="#999999" stopOpacity="0.45" />
        <stop offset="100%" stopColor="#e4e4e4" stopOpacity="0" />
      </radialGradient>
    </defs>

    {/* Ground shadow */}
    <ellipse cx="112" cy="166" rx="82" ry="8" fill="url(#groundShadow)" />

    {/* Wheels with outer rim highlight */}
    <circle cx="58" cy="144" r="22" fill="#28292d" stroke="#c8c8c8" strokeWidth="3.5" />
    <circle cx="58" cy="144" r="11" fill="#707580" />
    <circle cx="58" cy="144" r="4" fill="#3a3d45" />

    <circle cx="166" cy="144" r="22" fill="#28292d" stroke="#c8c8c8" strokeWidth="3.5" />
    <circle cx="166" cy="144" r="11" fill="#707580" />
    <circle cx="166" cy="144" r="4" fill="#3a3d45" />

    {/* Muffler */}
    <rect x="33" y="136" width="40" height="11" rx="5.5" fill="#414048" transform="rotate(-12 33 136)" />

    {/* Scooter body */}
    <path
      d="M42 126C42 108 62 104 82 110L116 122L135 72C137 66 145 66 149 72L157 118C169 118 179 126 181 138L142 142L52 142C44 140 42 134 42 126Z"
      fill="url(#tanBody)"
    />
    {/* Pastel yellow fenders */}
    <path d="M39 120C44 102 79 102 91 122H42Z" fill="url(#yellowCowl)" />
    <path d="M149 122C161 112 183 116 186 130H149Z" fill="url(#yellowCowl)" />
    {/* Seat */}
    <path d="M62 101C62 95 96 94 105 102L96 109H64Z" fill="#2b2a31" />
    {/* Headlight + mirror */}
    <ellipse cx="152" cy="75" rx="6" ry="7.2" fill="#fff7d4" stroke="#856552" strokeWidth="2" />
    <line x1="139" y1="68" x2="137" y2="50" stroke="#42444a" strokeWidth="2.5" />
    <ellipse cx="136" cy="48" rx="4.2" ry="6.2" fill="#d7dfe8" stroke="#42444a" strokeWidth="1.5" />

    {/* Rider leg & shoe */}
    <path d="M84 100L112 106L119 135L106 138L97 114L78 111Z" fill="#32507d" />
    <path d="M106 138L129 138C133 138 135 142 130 144H105Z" fill="#241e20" />

    {/* Shaded Backpack */}
    <rect x="61" y="53" width="24" height="34" rx="10" fill="#9c725a" transform="rotate(14 61 53)" />
    <rect x="65" y="64" width="12" height="14" rx="4" fill="#7d5642" transform="rotate(14 65 64)" />

    {/* Torso sweater */}
    <path d="M77 56C85 48 102 52 105 68L98 102L74 96C72 80 73 66 77 56Z" fill="url(#sweaterGrad)" />
    <path d="M90 61L117 74L134 74L132 82L111 84L86 71Z" fill="#687082" />
    <circle cx="136" cy="77" r="4.5" fill="#dca98d" />

    {/* Head & Orange Helmet */}
    <circle cx="96" cy="40" r="10.5" fill="#dca98d" />
    <path d="M84 40C84 27 98 24 106 32C102 36 96 36 92 42L87 46C84 44 84 42 84 40Z" fill="url(#helmetGrad)" />
    <path d="M94 27L96 42" stroke="#2a2425" strokeWidth="2.5" opacity="0.75" />
  </svg>
);

export const SkylineSilhouetteSvg: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} viewBox="0 0 600 150" fill="none" preserveAspectRatio="none">
    <path
      d="M0 148V115H24V96H48V112H62V82H95V106H118V66L134 52L148 66V102H172V44L185 18L198 44V102H224V72H260V108H286V56H328V105H354V82H388V112H412V68H458V106H482V84H526V110H556V90H584V115H600V148H0Z"
      fill="url(#skyGrad)"
    />
    <defs>
      <linearGradient id="skyGrad" x1="0" y1="0" x2="600" y2="0" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#d8d8d8" stopOpacity="0" />
        <stop offset="25%" stopColor="#bdbdbd" stopOpacity="0.8" />
        <stop offset="50%" stopColor="#b0b0b0" stopOpacity="0.95" />
        <stop offset="75%" stopColor="#bdbdbd" stopOpacity="0.8" />
        <stop offset="100%" stopColor="#d8d8d8" stopOpacity="0" />
      </linearGradient>
    </defs>
  </svg>
);

export const HiBlockTitleSvg: React.FC = () => (
  <svg width="268" height="44" viewBox="0 0 268 44" fill="none" aria-label="Hi!">
    {/* Stylized wide geometric H matching reference */}
    <rect x="0" y="6" width="44" height="32" fill="#ffffff" />
    <rect x="44" y="19" width="68" height="6" fill="#ffffff" />
    <rect x="112" y="6" width="44" height="32" fill="#ffffff" />
    {/* i */}
    <rect x="172" y="6" width="32" height="7" fill="#ffffff" />
    <rect x="172" y="16" width="32" height="22" fill="#ffffff" />
    {/* ! */}
    <rect x="220" y="6" width="36" height="22" fill="#ffffff" />
    <rect x="220" y="32" width="36" height="6" fill="#ffffff" />
  </svg>
);

export const RocketIconSvg: React.FC<{ size?: number }> = ({ size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" />
    <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" />
    <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0" />
    <path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" />
  </svg>
);
