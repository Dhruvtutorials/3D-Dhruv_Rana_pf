import React from 'react';
import { PROJECTS, ProjectItem } from '../../data/portfolioData';
import { soundEngine } from '../../audio/soundEngine';
import { useExperienceStore } from '../../store/useExperienceStore';
import { RocketIconSvg } from '../ui/LandmarkIcons';

const CardArtworkSvg: React.FC<{ type: ProjectItem['artworkType'] }> = ({ type }) => {
  switch (type) {
    case 'blockchain':
      return (
        <svg className="cloud-card-bg-pattern" viewBox="0 0 320 420" fill="none">
          <circle cx="160" cy="180" r="95" stroke="#fff" strokeWidth="1.2" strokeDasharray="6 6" />
          <polygon points="160,70 250,122 250,238 160,290 70,238 70,122" stroke="#fff" strokeWidth="1.4" />
          <line x1="70" y1="122" x2="250" y2="238" stroke="#fff" strokeWidth="1" />
          <line x1="250" y1="122" x2="70" y2="238" stroke="#fff" strokeWidth="1" />
        </svg>
      );
    case 'car':
      return (
        <svg className="cloud-card-bg-pattern" viewBox="0 0 320 420" fill="none">
          <path d="M20 300 Q160 190 300 280" stroke="#fff" strokeWidth="2" />
          <path d="M20 330 Q160 220 300 310" stroke="#fff" strokeWidth="1.2" strokeDasharray="8 6" />
          <circle cx="160" cy="145" r="56" stroke="#fff" strokeWidth="1.5" />
          <path d="M126 145 L160 112 L194 145" stroke="#fff" strokeWidth="1.5" />
        </svg>
      );
    case 'wordpress':
      return (
        <svg className="cloud-card-bg-pattern" viewBox="0 0 320 420" fill="none">
          <rect x="40" y="65" width="240" height="230" rx="12" stroke="#fff" strokeWidth="1.4" />
          <line x1="40" y1="105" x2="280" y2="105" stroke="#fff" strokeWidth="1.2" />
          <rect x="64" y="130" width="90" height="75" stroke="#fff" strokeWidth="1.2" />
          <rect x="170" y="130" width="86" height="32" stroke="#fff" strokeWidth="1.2" />
          <rect x="170" y="174" width="86" height="32" stroke="#fff" strokeWidth="1.2" />
        </svg>
      );
    case 'shopify':
      return (
        <svg className="cloud-card-bg-pattern" viewBox="0 0 320 420" fill="none">
          <path d="M90 130 L230 130 L248 295 L72 295 Z" stroke="#fff" strokeWidth="1.5" />
          <path d="M124 130 C124 85 196 85 196 130" stroke="#fff" strokeWidth="1.6" />
          <circle cx="160" cy="212" r="34" stroke="#fff" strokeWidth="1.2" />
        </svg>
      );
    case 'portfolio':
      return (
        <svg className="cloud-card-bg-pattern" viewBox="0 0 320 420" fill="none">
          <path d="M30 90 Q160 40 290 120 T30 260" stroke="#fff" strokeWidth="1.3" />
          <path d="M30 150 Q160 100 290 180 T30 320" stroke="#fff" strokeWidth="1" />
        </svg>
      );
    default:
      return (
        <svg className="cloud-card-bg-pattern" viewBox="0 0 320 420" fill="none">
          <circle cx="160" cy="180" r="88" stroke="#fff" strokeWidth="1.2" />
          <ellipse cx="160" cy="180" rx="125" ry="38" stroke="#fff" strokeWidth="1.2" transform="rotate(-22 160 180)" />
          <ellipse cx="160" cy="180" rx="125" ry="38" stroke="#fff" strokeWidth="1.2" transform="rotate(22 160 180)" />
        </svg>
      );
  }
};

export const CloudProjectsGallery: React.FC = () => {
  const phase = useExperienceStore((s) => s.phase);
  const smoothProgress = useExperienceStore((s) => s.smoothProgress);
  const setActiveProject = useExperienceStore((s) => s.setActiveProject);
  const jumpToProgress = useExperienceStore((s) => s.jumpToProgress);

  if (phase !== 'experience') return null;

  const isVisible = smoothProgress >= 0.61 && smoothProgress <= 0.785;
  if (!isVisible) return null;

  // Map 0.62..0.77 horizontally across the project cards
  const t = Math.min(1, Math.max(0, (smoothProgress - 0.62) / 0.15));
  const translatePct = t * 56;

  const openProject = (proj: ProjectItem) => {
    soundEngine.playClick();
    setActiveProject(proj);
  };

  return (
    <section className="projects-cloud-stage" aria-label="Featured Projects">
      <div
        className="projects-cloud-track"
        style={{
          transform: `translateX(-${translatePct}%)`
        }}
      >
        {PROJECTS.map((proj) => (
          <div key={proj.id} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <article
              className="cloud-project-card"
              style={{ background: proj.cardGradient }}
              onClick={() => openProject(proj)}
            >
              <CardArtworkSvg type={proj.artworkType} />
              <span className="cloud-card-badge">{proj.badgeText}</span>
              <h3 className="cloud-card-title">{proj.title}</h3>
              <div className="cloud-card-subtitle">{proj.subtitle}</div>
              <p className="cloud-card-tagline">{proj.tagline}</p>
            </article>

            <div className="cloud-card-rocket-wrap">
              <button
                type="button"
                className="cloud-rocket-btn"
                title={`Explore ${proj.title}`}
                aria-label={`Open ${proj.title} details`}
                onClick={() => openProject(proj)}
              >
                <RocketIconSvg size={26} />
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="projects-nav-arrows">
        <button
          type="button"
          className="proj-step-btn"
          onClick={() => {
            soundEngine.playClick();
            jumpToProgress(Math.max(0.625, smoothProgress - 0.04));
          }}
        >
          ← Prev
        </button>
        <button
          type="button"
          className="proj-step-btn"
          onClick={() => {
            soundEngine.playClick();
            jumpToProgress(Math.min(0.765, smoothProgress + 0.04));
          }}
        >
          Next →
        </button>
      </div>
    </section>
  );
};
