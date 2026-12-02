import React from 'react';
import { ALL_CORE_SKILLS, SKILL_GROUPS } from '../../data/portfolioData';
import { soundEngine } from '../../audio/soundEngine';
import { useExperienceStore } from '../../store/useExperienceStore';

export const SkillsOverlay: React.FC = () => {
  const phase = useExperienceStore((s) => s.phase);
  const smoothProgress = useExperienceStore((s) => s.smoothProgress);
  const selectedSkillId = useExperienceStore((s) => s.selectedSkillId);
  const setSelectedSkillId = useExperienceStore((s) => s.setSelectedSkillId);

  if (phase !== 'experience') return null;

  const isVisible = smoothProgress >= 0.38 && smoothProgress <= 0.565;
  if (!isVisible) return null;

  const localT = (smoothProgress - 0.38) / (0.565 - 0.38);
  const activeGroup = SKILL_GROUPS.find((g) => g.id === selectedSkillId);

  const handleToggle = (id: string) => {
    soundEngine.playClick();
    setSelectedSkillId(selectedSkillId === id ? null : id);
  };

  return (
    <section className="skills-stage" aria-label="Technical Skills">
      <div className="skills-stack">
        {SKILL_GROUPS.map((group, idx) => {
          const threshold = idx * 0.12;
          const visibleLine = localT >= threshold;
          return (
            <button
              key={group.id}
              type="button"
              className={`skill-line-btn ${selectedSkillId === group.id ? 'is-selected' : ''}`}
              style={{
                opacity: visibleLine ? (selectedSkillId && selectedSkillId !== group.id ? 0.58 : 1) : 0,
                transform: visibleLine ? 'translateY(0)' : 'translateY(14px)'
              }}
              onClick={() => handleToggle(group.id)}
            >
              {group.headline}
            </button>
          );
        })}

        {activeGroup ? (
          <div className="skill-detail-popover">
            <div style={{ fontWeight: 500, color: '#f7d5e7', marginBottom: 4 }}>
              {activeGroup.sublabel}
            </div>
            <p>{activeGroup.detail}</p>
            <div className="skill-chip-row">
              {activeGroup.items.map((item) => (
                <span key={item} className="skill-chip">
                  {item}
                </span>
              ))}
            </div>
          </div>
        ) : (
          <div className="skill-chip-row" style={{ marginTop: 8 }}>
            {ALL_CORE_SKILLS.map((skill) => (
              <span key={skill} className="skill-chip">
                {skill}
              </span>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
