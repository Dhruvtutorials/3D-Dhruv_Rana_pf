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
  <svg width="215" height="168" viewBox="0 0 220 175" fill="none">
    {/* Wheels */}
    <circle cx="58" cy="144" r="22" fill="#2c2d31" stroke="#b5b5b5" strokeWidth="4" />
    <circle cx="58" cy="144" r="10" fill="#63666f" />
    <circle cx="164" cy="144" r="22" fill="#2c2d31" stroke="#b5b5b5" strokeWidth="4" />
    <circle cx="164" cy="144" r="10" fill="#63666f" />
    {/* Muffler */}
    <rect x="34" y="136" width="38" height="11" rx="5" fill="#46454d" transform="rotate(-12 34 136)" />
    {/* Scooter body */}
    <path
      d="M42 126C42 108 62 104 82 110L116 122L134 72C136 66 144 66 148 72L156 118C168 118 178 126 180 138L142 142L52 142C44 140 42 134 42 126Z"
      fill="#c99374"
    />
    {/* Pastel yellow rear & front fender */}
    <path d="M40 120C44 103 78 103 90 122H42Z" fill="#e6db8f" />
    <path d="M148 122C160 112 182 116 185 130H148Z" fill="#e6db8f" />
    {/* Seat */}
    <path d="M62 101C62 96 96 95 104 102L96 109H64Z" fill="#323139" />
    {/* Headlight + mirror */}
    <ellipse cx="151" cy="75" rx="6" ry="7" fill="#fff6d1" stroke="#856552" strokeWidth="2" />
    <line x1="138" y1="68" x2="136" y2="50" stroke="#42444a" strokeWidth="2.5" />
    <ellipse cx="135" cy="48" rx="4" ry="6" fill="#cfd6de" stroke="#42444a" strokeWidth="1.5" />
    {/* Rider leg + shoe */}
    <path d="M84 100L112 106L119 135L106 138L97 114L78 111Z" fill="#3b5a8a" />
    <path d="M106 138L128 138C132 138 134 142 130 144H105Z" fill="#2c2427" />
    {/* Backpack */}
    <rect x="61" y="54" width="24" height="33" rx="9" fill="#9c725a" transform="rotate(14 61 54)" />
    <rect x="65" y="64" width="12" height="14" rx="4" fill="#825b46" transform="rotate(14 65 64)" />
    {/* Torso sweater */}
    <path d="M77 56C85 48 102 52 105 68L98 102L74 96C72 80 73 66 77 56Z" fill="#5e6575" />
    {/* Arm reaching handlebar */}
    <path d="M90 61L116 74L133 74L131 82L111 84L86 71Z" fill="#6b7282" />
    <circle cx="135" cy="77" r="4.5" fill="#dca98d" />
    {/* Head & Orange Helmet */}
    <circle cx="96" cy="40" r="10.5" fill="#dca98d" />
    <path d="M84 40C84 28 97 24 105 32C102 36 96 36 92 42L87 46C84 44 84 42 84 40Z" fill="#e59348" />
    <path d="M94 28L96 42" stroke="#2f2a2a" strokeWidth="2.5" opacity="0.7" />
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
