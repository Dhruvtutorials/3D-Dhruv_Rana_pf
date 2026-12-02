import React from 'react';
import { PROJECTS, ProjectItem } from '../../data/portfolioData';
import { soundEngine } from '../../audio/soundEngine';
import { useExperienceStore } from '../../store/useExperienceStore';
import { RocketIconSvg } from '../ui/LandmarkIcons';

const CardArtworkSvg: React.FC<{ type: ProjectItem['artworkType'] }> = ({ type }) => {
  switch (type) {
    case 'blockchain':
      return (
        <svg className="cloud-card-bg-pattern" viewBox="0 0 320 420" fill="none" style={{ opacity: 0.48 }}>
          <defs>
            <radialGradient id="bcGlow" cx="0.5" cy="0.4" r="0.5">
              <stop offset="0%" stopColor="#f3b2d4" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#1d1524" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="320" height="420" fill="url(#bcGlow)" />
          <path d="M-20 80 Q90 40 160 120 T340 100" stroke="#fff" strokeWidth="1" opacity="0.45" />
          <path d="M-20 140 Q90 100 160 180 T340 160" stroke="#fff" strokeWidth="1" opacity="0.35" />
          <circle cx="160" cy="180" r="102" stroke="#fff" strokeWidth="1.2" strokeDasharray="5 5" />
          <polygon points="160,64 256,120 256,240 160,296 64,240 64,120" stroke="#fff" strokeWidth="1.5" />
          <line x1="64" y1="120" x2="256" y2="240" stroke="#fff" strokeWidth="1" />
          <line x1="256" y1="120" x2="64" y2="240" stroke="#fff" strokeWidth="1" />
          <circle cx="160" cy="64" r="6" fill="#fff" />
          <circle cx="256" cy="120" r="6" fill="#fff" />
          <circle cx="64" cy="240" r="6" fill="#fff" />
        </svg>
      );
    case 'car':
      return (
        <svg className="cloud-card-bg-pattern" viewBox="0 0 320 420" fill="none" style={{ opacity: 0.48 }}>
          {/* Topographic route map style matching SAN RITA card in reference */}
          <path d="M10 40 C90 70 110 140 175 150 C240 160 260 220 310 255" stroke="#fff" strokeWidth="2.2" strokeDasharray="8 6" />
          <path d="M-10 190 C70 180 120 230 160 270 C200 310 260 290 330 330" stroke="#fff" strokeWidth="1.4" opacity="0.65" />
          <path d="M20 320 Q160 200 300 290" stroke="#fff" strokeWidth="1.2" opacity="0.5" />
          <circle cx="160" cy="150" r="36" stroke="#c4f3d6" strokeWidth="2" opacity="0.8" />
          <circle cx="160" cy="150" r="14" fill="#fff" opacity="0.8" />
          <circle cx="95" cy="95" r="7" stroke="#fff" strokeWidth="2" />
          <circle cx="245" cy="210" r="7" stroke="#fff" strokeWidth="2" />
        </svg>
      );
    case 'wordpress':
      return (
        <svg className="cloud-card-bg-pattern" viewBox="0 0 320 420" fill="none" style={{ opacity: 0.45 }}>
          <rect x="34" y="45" width="252" height="270" rx="10" stroke="#fff" strokeWidth="1.4" />
          <line x1="34" y1="90" x2="286" y2="90" stroke="#fff" strokeWidth="1.2" />
          <circle cx="58" cy="68" r="6" fill="#fff" />
          <circle cx="78" cy="68" r="6" fill="#fff" opacity="0.6" />
          <rect x="58" y="115" width="104" height="92" stroke="#fff" strokeWidth="1.3" />
          <rect x="176" y="115" width="88" height="40" stroke="#fff" strokeWidth="1.2" />
          <rect x="176" y="167" width="88" height="40" stroke="#fff" strokeWidth="1.2" />
          <path d="M58 242 H264 M58 264 H220 M58 286 H180" stroke="#fff" strokeWidth="1.6" />
        </svg>
      );
    case 'shopify':
      return (
        <svg className="cloud-card-bg-pattern" viewBox="0 0 320 420" fill="none" style={{ opacity: 0.45 }}>
          <path d="M84 128 L236 128 L256 305 L64 305 Z" stroke="#fff" strokeWidth="1.6" />
          <path d="M122 128 C122 80 198 80 198 128" stroke="#fff" strokeWidth="1.8" />
          <circle cx="160" cy="214" r="44" stroke="#fff" strokeWidth="1.4" />
          <path d="M142 214 L156 228 L182 198" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      );
    case 'portfolio':
      return (
        <svg className="cloud-card-bg-pattern" viewBox="0 0 320 420" fill="none" style={{ opacity: 0.45 }}>
          <path d="M20 85 Q160 30 300 115 T20 260" stroke="#fff" strokeWidth="1.5" />
          <path d="M20 145 Q160 90 300 175 T20 320" stroke="#fff" strokeWidth="1.2" />
          <polygon points="160,72 224,185 96,185" stroke="#fff" strokeWidth="1.4" />
        </svg>
      );
    default:
      return (
        <svg className="cloud-card-bg-pattern" viewBox="0 0 320 420" fill="none" style={{ opacity: 0.48 }}>
          <circle cx="160" cy="175" r="94" stroke="#fff" strokeWidth="1.3" />
          <ellipse cx="160" cy="175" rx="134" ry="40" stroke="#fff" strokeWidth="1.3" transform="rotate(-24 160 175)" />
          <ellipse cx="160" cy="175" rx="134" ry="40" stroke="#fff" strokeWidth="1.3" transform="rotate(24 160 175)" />
          <circle cx="160" cy="175" r="18" fill="#fff" opacity="0.35" />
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
