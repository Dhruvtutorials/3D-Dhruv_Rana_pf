import React from 'react';
import { EDUCATION, EXPERIENCE, PROFILE } from '../../data/portfolioData';
import { soundEngine } from '../../audio/soundEngine';
import { AboutTab, useExperienceStore } from '../../store/useExperienceStore';
import { HiBlockTitleSvg } from '../ui/LandmarkIcons';

export const AboutCardStage: React.FC = () => {
  const phase = useExperienceStore((s) => s.phase);
  const smoothProgress = useExperienceStore((s) => s.smoothProgress);
  const aboutTab = useExperienceStore((s) => s.aboutTab);
  const setAboutTab = useExperienceStore((s) => s.setAboutTab);
  const mouse = useExperienceStore((s) => s.mouse);

  if (phase !== 'experience') return null;

  const isVisible = smoothProgress >= 0.135 && smoothProgress <= 0.275;
  const tiltY = -4 + mouse.x * 5;
  const tiltX = 2 + mouse.y * 4;

  const switchTab = (tab: AboutTab) => {
    soundEngine.playClick();
    setAboutTab(tab);
  };

  return (
    <div className="about-card-stage" aria-hidden={!isVisible}>
      <article
        className={`about-glass-card ${isVisible ? '' : 'is-hidden'}`}
        style={{
          transform: `rotateX(${tiltX}deg) rotateY(${tiltY}deg)`
        }}
      >
        <div className="about-hi-title">
          <HiBlockTitleSvg />
        </div>

        <div className="about-tabs" role="tablist" aria-label="About sections">
          {(
            [
              ['bio', 'About'],
              ['experience', 'Experience'],
              ['education', 'Education']
            ] as [AboutTab, string][]
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={aboutTab === id}
              className={`about-tab-btn ${aboutTab === id ? 'is-active' : ''}`}
              onClick={() => switchTab(id)}
            >
              {label}
            </button>
          ))}
        </div>

        {aboutTab === 'bio' && (
          <div className="about-body-text">
            {PROFILE.bioParagraphs.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>
        )}

        {aboutTab === 'experience' && (
          <div className="about-body-text">
            {EXPERIENCE.map((exp) => (
              <div key={exp.company} className="about-mini-card">
                <h4>
                  {exp.role} — {exp.company}
                </h4>
                <div className="about-mini-meta">
                  {exp.period} · {exp.location}
                </div>
                <ul className="about-mini-list">
                  {exp.bullets.slice(0, 3).map((b, i) => (
                    <li key={i}>{b}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}

        {aboutTab === 'education' && (
          <div className="about-body-text">
            {EDUCATION.map((edu) => (
              <div key={edu.degree} className="about-mini-card">
                <h4>{edu.degree}</h4>
                <div className="about-mini-meta">
                  {edu.status} · {edu.institution}
                </div>
                <p style={{ fontSize: '0.83rem', opacity: 0.92 }}>{edu.details}</p>
              </div>
            ))}
          </div>
        )}
      </article>
    </div>
  );
};
