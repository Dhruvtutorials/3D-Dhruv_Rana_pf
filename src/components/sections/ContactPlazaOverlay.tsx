import React from 'react';
import { soundEngine } from '../../audio/soundEngine';
import { useExperienceStore } from '../../store/useExperienceStore';

const WavingAvatarBustSvg: React.FC = () => (
  <svg width="78" height="82" viewBox="0 0 90 96" fill="none" style={{ marginTop: -34, flexShrink: 0 }}>
    <defs>
      <linearGradient id="bustSweater" x1="20" y1="45" x2="75" y2="94" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#9aa0ab" />
        <stop offset="100%" stopColor="#656b76" />
      </linearGradient>
    </defs>
    {/* Sweater shoulders & chest */}
    <path d="M18 92C20 68 30 56 48 56C66 56 76 68 78 92H18Z" fill="url(#bustSweater)" />
    {/* White shirt collar */}
    <path d="M38 56L48 64L58 56L54 50H42L38 56Z" fill="#f3f3f5" />
    {/* Raised waving arm & hand */}
    <path d="M22 72L14 48L24 44L32 66Z" fill="#7c828f" />
    <circle cx="17" cy="37" r="8.5" fill="#dba385" />
    <rect x="11" y="25" width="3" height="10" rx="1.5" fill="#dba385" />
    <rect x="15" y="23" width="3" height="11" rx="1.5" fill="#dba385" />
    <rect x="19" y="24" width="3" height="10" rx="1.5" fill="#dba385" />
    <rect x="23" y="27" width="2.8" height="8.5" rx="1.4" fill="#dba385" />
    {/* Neck & head */}
    <rect x="43" y="45" width="10" height="11" rx="4" fill="#d1987b" />
    <ellipse cx="48" cy="33" rx="12" ry="14.5" fill="#dba385" />
    {/* Hair */}
    <path d="M36 30C36 18 60 18 60 30C57 24 39 24 36 30Z" fill="#2c211d" />
    {/* Friendly smile & eyes */}
    <circle cx="43.5" cy="31" r="1.4" fill="#2c211d" />
    <circle cx="52.5" cy="31" r="1.4" fill="#2c211d" />
    <path d="M43.5 38C45.5 40.5 50.5 40.5 52.5 38" stroke="#854b3d" strokeWidth="1.6" strokeLinecap="round" />
  </svg>
);

export const ContactPlazaOverlay: React.FC = () => {
  const phase = useExperienceStore((s) => s.phase);
  const smoothProgress = useExperienceStore((s) => s.smoothProgress);
  const atHovered = useExperienceStore((s) => s.atHovered);
  const setAtHovered = useExperienceStore((s) => s.setAtHovered);
  const setContactModalOpen = useExperienceStore((s) => s.setContactModalOpen);
  const setCreditsModalOpen = useExperienceStore((s) => s.setCreditsModalOpen);
  const setSocialHubOpen = useExperienceStore((s) => s.setSocialHubOpen);
  const activeProject = useExperienceStore((s) => s.activeProject);
  const contactModalOpen = useExperienceStore((s) => s.contactModalOpen);
  const creditsModalOpen = useExperienceStore((s) => s.creditsModalOpen);
  const socialHubOpen = useExperienceStore((s) => s.socialHubOpen);

  if (phase !== 'experience') return null;

  const anyModal = Boolean(activeProject || contactModalOpen || creditsModalOpen || socialHubOpen);
  const isVisible = smoothProgress >= 0.89 && !anyModal;
  if (!isVisible) return null;

  return (
    <section className="contact-icons-overlay" aria-label="Contact actions">
      {/* @ Contact Trigger */}
      <button
        type="button"
        className="contact-float-zone contact-zone-at"
        aria-label="Open Contact Form"
        onMouseEnter={() => setAtHovered(true)}
        onMouseLeave={() => setAtHovered(false)}
        onClick={() => {
          soundEngine.playClick();
          setContactModalOpen(true);
        }}
      >
        <span className="contact-glyph at">@</span>
      </button>

      {/* Waving Developer Bust + "Cont@ct me" Mauve Pill (matches step_37_shot_1) */}
      {atHovered && (
        <div
          className="waving-pill"
          onMouseEnter={() => setAtHovered(true)}
          onMouseLeave={() => setAtHovered(false)}
          onClick={() => {
            soundEngine.playClick();
            setContactModalOpen(true);
          }}
        >
          <WavingAvatarBustSvg />
          <span style={{ fontWeight: 400, letterSpacing: '0.04em' }}>Cont@ct me</span>
        </div>
      )}

      {/* X Portfolio & Social Hub Trigger */}
      <button
        type="button"
        className="contact-float-zone contact-zone-x"
        aria-label="Open Social & Portfolio Links"
        onClick={() => {
          soundEngine.playClick();
          setSocialHubOpen(true);
        }}
      >
        <span className="contact-glyph x">X</span>
      </button>

      {/* © Credits & Tech Stack Trigger */}
      <button
        type="button"
        className="contact-float-zone contact-zone-c"
        aria-label="Open Credits & Tech Stack"
        onClick={() => {
          soundEngine.playClick();
          setCreditsModalOpen(true);
        }}
      >
        <span className="contact-glyph c">©</span>
      </button>
    </section>
  );
};
