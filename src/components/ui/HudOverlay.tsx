import React from 'react';
import { PROFILE } from '../../data/portfolioData';
import { soundEngine } from '../../audio/soundEngine';
import { SectionId, useExperienceStore } from '../../store/useExperienceStore';
import { AtomiumIcon, CompassIcon, EiffelIcon, MonumentIcon } from './LandmarkIcons';

const NAV_ITEMS: { id: Exclude<SectionId, 'skills'>; label: string; icon: React.ReactNode }[] = [
  { id: 'home', label: 'HOME', icon: <CompassIcon size={44} /> },
  { id: 'about', label: 'ABOUT', icon: <EiffelIcon size={46} /> },
  { id: 'projects', label: 'PROJECTS', icon: <MonumentIcon size={46} /> },
  { id: 'contact', label: 'CONTACT', icon: <AtomiumIcon size={46} /> }
];

const MILESTONES: { id: SectionId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About & Exp' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' }
];

export const HudOverlay: React.FC = () => {
  const phase = useExperienceStore((s) => s.phase);
  const smoothProgress = useExperienceStore((s) => s.smoothProgress);
  const activeSection = useExperienceStore((s) => s.activeSection);
  const menuOpen = useExperienceStore((s) => s.menuOpen);
  const soundEnabled = useExperienceStore((s) => s.soundEnabled);
  const activeProject = useExperienceStore((s) => s.activeProject);
  const contactModalOpen = useExperienceStore((s) => s.contactModalOpen);
  const creditsModalOpen = useExperienceStore((s) => s.creditsModalOpen);
  const socialHubOpen = useExperienceStore((s) => s.socialHubOpen);

  const toggleMenu = useExperienceStore((s) => s.toggleMenu);
  const toggleSound = useExperienceStore((s) => s.toggleSound);
  const jumpToSection = useExperienceStore((s) => s.jumpToSection);

  if (phase !== 'experience') return null;

  const anyModalOpen = Boolean(
    activeProject || contactModalOpen || creditsModalOpen || socialHubOpen
  );

  // Cinematic letterbox bars appear during scooter ride & ascent (0.28..0.63)
  const letterboxActive = smoothProgress > 0.27 && smoothProgress < 0.63 && !anyModalOpen;

  // Hero text visible at Home riverbank (0..0.11)
  const showHero = smoothProgress < 0.11 && !menuOpen;

  // Scroll cue shown across journey when no modal is open and before contact settles
  const showScrollCue = !anyModalOpen && smoothProgress < 0.9;

  const handleSoundToggle = () => {
    const next = !soundEnabled;
    toggleSound();
    soundEngine.setEnabled(next);
    if (next) soundEngine.playClick();
  };

  const handleMenuToggle = () => {
    soundEngine.playClick();
    toggleMenu();
  };

  const handleNavClick = (id: SectionId) => {
    soundEngine.playClick();
    jumpToSection(id);
  };

  const activeNavKey = activeSection === 'skills' ? 'about' : activeSection;

  return (
    <>
      {/* Cinematic letterbox bars during scooter ride */}
      <div className={`letterbox-bar top ${letterboxActive ? 'is-active' : ''}`} />
      <div className={`letterbox-bar bottom ${letterboxActive ? 'is-active' : ''}`} />

      {/* Top-right persistent Menu + Sound + Horizontal Nav Drawer */}
      <aside className="hud-topright" aria-label="Primary navigation">
        <nav className={`hud-nav-drawer ${menuOpen ? 'is-open' : ''}`}>
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`hud-nav-item ${activeNavKey === item.id ? 'is-active' : ''}`}
              onClick={() => handleNavClick(item.id)}
            >
              <span className="hud-nav-icon-box">{item.icon}</span>
              <span className="hud-nav-label">{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="hud-controls-col">
          <button
            type="button"
            className="hud-icon-btn"
            onClick={handleMenuToggle}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          >
            {menuOpen ? (
              <svg width="34" height="28" viewBox="0 0 34 28" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                <line x1="30" y1="14" x2="6" y2="14" />
                <polyline points="14 6 6 14 14 22" />
              </svg>
            ) : (
              <>
                <svg width="32" height="22" viewBox="0 0 32 22" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round">
                  <line x1="2" y1="3" x2="30" y2="3" />
                  <line x1="2" y1="11" x2="30" y2="11" />
                  <line x1="2" y1="19" x2="30" y2="19" />
                </svg>
                <span className="hud-icon-label">menu</span>
              </>
            )}
          </button>

          <button
            type="button"
            className="hud-icon-btn"
            onClick={handleSoundToggle}
            aria-label={soundEnabled ? 'Mute sound' : 'Unmute sound'}
          >
            <div className={`sound-bars ${soundEnabled ? 'is-playing' : 'is-muted'}`}>
              <span className="sound-bar" style={{ height: '14px' }} />
              <span className="sound-bar" style={{ height: '22px' }} />
              <span className="sound-bar" style={{ height: '11px' }} />
            </div>
            <span className="hud-icon-label">sound</span>
          </button>
        </div>
      </aside>

      {/* Left vertical milestone dots */}
      <div className="progress-rail" aria-label="Journey milestones">
        {MILESTONES.map((m) => (
          <button
            key={m.id}
            type="button"
            title={m.label}
            aria-label={`Jump to ${m.label}`}
            className={`progress-dot ${activeSection === m.id ? 'is-active' : ''}`}
            onClick={() => handleNavClick(m.id)}
          />
        ))}
      </div>

      {/* Hero typography floating over sunset riverbank */}
      <header className={`hero-overlay ${showHero ? '' : 'is-hidden'}`}>
        <h1 className="hero-name">{PROFILE.heroTitle}</h1>
        <h2 className="hero-role">{PROFILE.heroSubtitle}</h2>
      </header>

      {/* Scroll cue */}
      <div className={`scroll-cue ${showScrollCue ? '' : 'is-hidden'}`} aria-hidden="true">
        <span>SCR</span>
        <span className="mouse-pill">
          <span className="mouse-wheel-dot" />
        </span>
        <span>LL</span>
      </div>
    </>
  );
};
