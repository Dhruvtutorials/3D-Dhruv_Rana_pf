import React from 'react';
import { soundEngine } from '../../audio/soundEngine';
import { useExperienceStore } from '../../store/useExperienceStore';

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

      {/* Waving Avatar + "Cont@ct me" Pill on hover/focus (matches step_37_shot_1) */}
      {atHovered && (
        <div
          className="waving-pill"
          onClick={() => {
            soundEngine.playClick();
            setContactModalOpen(true);
          }}
        >
          <span style={{ fontSize: '1.35rem', lineHeight: 1 }} aria-hidden="true">
            👋
          </span>
          <span>Cont@ct me</span>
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
