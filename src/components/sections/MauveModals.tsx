import React, { useState } from 'react';
import {
  ALL_CORE_SKILLS,
  CREDITS_TOOLS,
  EDUCATION,
  EXPERIENCE,
  PROFILE
} from '../../data/portfolioData';
import { soundEngine } from '../../audio/soundEngine';
import { useExperienceStore } from '../../store/useExperienceStore';
import { SkylineSilhouetteSvg } from '../ui/LandmarkIcons';

export const MauveModals: React.FC = () => {
  const activeProject = useExperienceStore((s) => s.activeProject);
  const contactModalOpen = useExperienceStore((s) => s.contactModalOpen);
  const creditsModalOpen = useExperienceStore((s) => s.creditsModalOpen);
  const socialHubOpen = useExperienceStore((s) => s.socialHubOpen);
  const closeAllModals = useExperienceStore((s) => s.closeAllModals);

  const [formName, setFormName] = useState('');
  const [formEmail, setFormEmail] = useState('');
  const [formSubject, setFormSubject] = useState('');
  const [formMessage, setFormMessage] = useState('');
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [sentNotice, setSentNotice] = useState<string | null>(null);

  const isOpen = Boolean(
    activeProject || contactModalOpen || creditsModalOpen || socialHubOpen
  );
  if (!isOpen) return null;

  const handleClose = () => {
    soundEngine.playClick();
    setSentNotice(null);
    closeAllModals();
  };

  const handleCopy = (label: string, value: string) => {
    soundEngine.playClick();
    navigator.clipboard?.writeText(value).catch(() => {});
    setCopiedField(label);
    window.setTimeout(() => setCopiedField(null), 1800);
  };

  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    soundEngine.playClick();
    const subject = encodeURIComponent(
      formSubject.trim() || `Portfolio Inquiry from ${formName || 'Visitor'}`
    );
    const body = encodeURIComponent(
      `Name: ${formName}\nEmail: ${formEmail}\n\n${formMessage}`
    );
    window.open(`mailto:${PROFILE.email}?subject=${subject}&body=${body}`, '_blank');
    setSentNotice('Email client opened with your pre-filled message!');
  };

  const handleWhatsAppSubmit = () => {
    soundEngine.playClick();
    const text = encodeURIComponent(
      `Hi Dhruv! I'm ${formName || 'a visitor'}${formEmail ? ` (${formEmail})` : ''}. ${
        formSubject ? `[${formSubject}] ` : ''
      }${formMessage || 'I explored your 3D portfolio and would love to connect!'}`
    );
    window.open(`https://wa.me/919870098180?text=${text}`, '_blank', 'noopener,noreferrer');
    setSentNotice('Opening WhatsApp chat...');
  };

  return (
    <div
      className="mauve-modal-backdrop"
      role="dialog"
      aria-modal="true"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleClose();
      }}
    >
      <button
        type="button"
        className="mauve-modal-close"
        aria-label="Close modal"
        onClick={handleClose}
      >
        ✕
      </button>

      <div className="mauve-modal-panel">
        <SkylineSilhouetteSvg className="loader-skyline-svg" />

        {/* PROJECT DETAIL MODAL */}
        {activeProject && (
          <div className="mauve-modal-grid">
            <div>
              <div style={{ fontSize: '0.78rem', letterSpacing: '0.2em', opacity: 0.85, marginBottom: 6 }}>
                {activeProject.badgeText} · {activeProject.year}
              </div>
              <h3 className="mauve-heading">{activeProject.title}</h3>
              <p style={{ fontSize: '1.05rem', fontWeight: 500, marginBottom: 12 }}>
                {activeProject.subtitle}
              </p>
              <p style={{ fontSize: '0.95rem', lineHeight: 1.65, opacity: 0.94, marginBottom: 18 }}>
                {activeProject.description}
              </p>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                {activeProject.liveUrl && (
                  <a
                    href={activeProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mauve-btn"
                  >
                    Launch Live Site ↗
                  </a>
                )}
                {activeProject.reportUrl && (
                  <a
                    href={activeProject.reportUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mauve-btn"
                  >
                    Project Report (PDF) ↗
                  </a>
                )}
              </div>
            </div>

            <div>
              <h3 className="mauve-heading">Architecture & Highlights</h3>
              {activeProject.highlights.map((h, i) => (
                <div key={i} className="mauve-list-line">
                  {h}
                </div>
              ))}

              <div style={{ display: 'flex', gap: 16, marginTop: 18, flexWrap: 'wrap' }}>
                {activeProject.metrics.map((m) => (
                  <div
                    key={m.label}
                    style={{
                      padding: '10px 16px',
                      border: '1px solid rgba(255,255,255,0.4)',
                      background: 'rgba(255,255,255,0.1)'
                    }}
                  >
                    <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.05rem' }}>
                      {m.value}
                    </div>
                    <div style={{ fontSize: '0.75rem', opacity: 0.85 }}>{m.label}</div>
                  </div>
                ))}
              </div>

              <div className="skill-chip-row" style={{ marginTop: 18 }}>
                {activeProject.tech.map((t) => (
                  <span key={t} className="skill-chip">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* CONTACT MODAL (@) */}
        {contactModalOpen && (
          <div className="mauve-modal-grid">
            <div>
              <h3 className="mauve-heading">Cont@ct {PROFILE.name}</h3>
              <p style={{ fontSize: '0.96rem', lineHeight: 1.6, marginBottom: 18 }}>
                {PROFILE.title} · {PROFILE.location}. Open to creative web projects, WordPress/Shopify builds, and full-stack software engineering roles.
              </p>

              <div className="mauve-list-line">
                <strong>Email:</strong>{' '}
                <a className="mauve-link" href={`mailto:${PROFILE.email}`}>
                  {PROFILE.email}
                </a>{' '}
                <button
                  type="button"
                  onClick={() => handleCopy('email', PROFILE.email)}
                  style={{
                    marginLeft: 8,
                    background: 'rgba(255,255,255,0.15)',
                    border: '1px solid rgba(255,255,255,0.4)',
                    color: '#fff',
                    fontSize: '0.72rem',
                    padding: '2px 8px',
                    cursor: 'pointer'
                  }}
                >
                  {copiedField === 'email' ? 'Copied!' : 'Copy'}
                </button>
              </div>

              <div className="mauve-list-line">
                <strong>Phone / WhatsApp:</strong>{' '}
                <a className="mauve-link" href={`tel:${PROFILE.phone}`}>
                  {PROFILE.phone}
                </a>{' '}
                <button
                  type="button"
                  onClick={() => handleCopy('phone', PROFILE.phone)}
                  style={{
                    marginLeft: 8,
                    background: 'rgba(255,255,255,0.15)',
                    border: '1px solid rgba(255,255,255,0.4)',
                    color: '#fff',
                    fontSize: '0.72rem',
                    padding: '2px 8px',
                    cursor: 'pointer'
                  }}
                >
                  {copiedField === 'phone' ? 'Copied!' : 'Copy'}
                </button>
              </div>

              <div className="mauve-list-line">
                <strong>LinkedIn:</strong>{' '}
                <a
                  className="mauve-link"
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  linkedin.com/in/dhruvrana26602
                </a>
              </div>

              <div className="mauve-list-line">
                <strong>Classic Portfolio:</strong>{' '}
                <a
                  className="mauve-link"
                  href={PROFILE.portfolioUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  dhruvtutorials.github.io/DhruvRana
                </a>
              </div>

              <div style={{ display: 'flex', gap: 10, marginTop: 20, flexWrap: 'wrap' }}>
                <a
                  href={PROFILE.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mauve-btn"
                >
                  WhatsApp Chat ↗
                </a>
                <a
                  href={PROFILE.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mauve-btn"
                >
                  View / Print CV ↗
                </a>
              </div>
            </div>

            <div>
              <h3 className="mauve-heading">Send a Message</h3>
              <form onSubmit={handleEmailSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                <input
                  className="contact-form-input"
                  type="text"
                  placeholder="Your Name"
                  value={formName}
                  onChange={(e) => setFormName(e.target.value)}
                  required
                />
                <input
                  className="contact-form-input"
                  type="email"
                  placeholder="Your Email"
                  value={formEmail}
                  onChange={(e) => setFormEmail(e.target.value)}
                  required
                />
                <input
                  className="contact-form-input"
                  type="text"
                  placeholder="Subject (e.g. Web Project / Collaboration)"
                  value={formSubject}
                  onChange={(e) => setFormSubject(e.target.value)}
                />
                <textarea
                  className="contact-form-input"
                  rows={4}
                  placeholder="Tell me about your project or opportunity..."
                  value={formMessage}
                  onChange={(e) => setFormMessage(e.target.value)}
                  required
                />
                <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                  <button type="submit" className="mauve-btn">
                    Send via Email ↗
                  </button>
                  <button type="button" className="mauve-btn" onClick={handleWhatsAppSubmit}>
                    Send via WhatsApp ↗
                  </button>
                </div>
                {sentNotice && (
                  <p style={{ fontSize: '0.84rem', color: '#e2f7e8' }}>{sentNotice}</p>
                )}
              </form>
            </div>
          </div>
        )}

        {/* SOCIAL & PORTFOLIO HUB MODAL (X) */}
        {socialHubOpen && (
          <div className="mauve-modal-grid">
            <div>
              <h3 className="mauve-heading">Portfolio & Links</h3>
              <div className="mauve-list-line">
                <strong>Primary Portfolio:</strong>{' '}
                <a
                  className="mauve-link"
                  href={PROFILE.portfolioUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  https://dhruvtutorials.github.io/DhruvRana/
                </a>
              </div>
              <div className="mauve-list-line">
                <strong>LinkedIn:</strong>{' '}
                <a
                  className="mauve-link"
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  linkedin.com/in/dhruvrana26602
                </a>
              </div>
              <div className="mauve-list-line">
                <strong>Resume PDF:</strong>{' '}
                <a
                  className="mauve-link"
                  href={PROFILE.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Dhruvrana_Resume.pdf
                </a>
              </div>
              <div className="mauve-list-line">
                <strong>Instant WhatsApp:</strong>{' '}
                <a
                  className="mauve-link"
                  href={PROFILE.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {PROFILE.phone}
                </a>
              </div>
            </div>

            <div>
              <h3 className="mauve-heading">Experience & Skills</h3>
              <div className="mauve-list-line">
                <strong>Current Role:</strong> {EXPERIENCE[0].role} – {EXPERIENCE[0].company}
              </div>
              <div className="mauve-list-line">
                <strong>Education:</strong> {EDUCATION[1].degree} ({EDUCATION[1].status}) ·{' '}
                {EDUCATION[0].degree} ({EDUCATION[0].status}, {EDUCATION[0].institution})
              </div>
              <div className="skill-chip-row" style={{ marginTop: 14 }}>
                {ALL_CORE_SKILLS.map((skill) => (
                  <span key={skill} className="skill-chip">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* CREDITS MODAL (©) - exact reference structure */}
        {creditsModalOpen && (
          <div className="mauve-modal-grid">
            <div>
              <h3 className="mauve-heading">Credits</h3>
              <p style={{ fontSize: '0.96rem', marginBottom: 14, opacity: 0.92 }}>
                Tools and technologies powering this 3D portfolio experience
              </p>
              {CREDITS_TOOLS.map((tool) => (
                <div key={tool.name} className="mauve-list-line">
                  <strong>{tool.name}</strong>{' '}
                  <span style={{ opacity: 0.8 }}>({tool.note})</span>
                </div>
              ))}
            </div>

            <div>
              <h3 className="mauve-heading">Profile</h3>
              <p style={{ fontSize: '0.96rem', lineHeight: 1.65, marginBottom: 14 }}>
                Crafted for <strong>{PROFILE.name}</strong> — {PROFILE.title}.
              </p>
              <div className="mauve-list-line">
                <strong>Education:</strong> BCA Completed – 2024 · MCA Pursuing – L.J. University
              </div>
              <div className="mauve-list-line">
                <strong>Experience:</strong> WordPress Developer – Badiya Brand
              </div>
              <div className="mauve-list-line">
                <strong>Core Stack:</strong> {ALL_CORE_SKILLS.join(', ')}
              </div>
              <div className="mauve-list-line">
                <strong>Portfolio:</strong>{' '}
                <a
                  className="mauve-link"
                  href={PROFILE.portfolioUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {PROFILE.portfolioUrl}
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
