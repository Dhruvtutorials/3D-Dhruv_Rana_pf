import React, { useEffect } from 'react';
import { useExperienceStore } from '../../store/useExperienceStore';
import { LOADING_HIGHLIGHTS } from '../../data/portfolioData';
import { soundEngine } from '../../audio/soundEngine';
import {
  AtomiumIcon,
  EiffelIcon,
  LoaderScooterSvg,
  MonumentIcon,
  SkylineSilhouetteSvg
} from './LandmarkIcons';

export const LoadingScreen: React.FC = () => {
  const phase = useExperienceStore((s) => s.phase);
  const loadProgress = useExperienceStore((s) => s.loadProgress);
  const setLoadProgress = useExperienceStore((s) => s.setLoadProgress);
  const setPhase = useExperienceStore((s) => s.setPhase);
  const toggleSound = useExperienceStore((s) => s.toggleSound);
  const soundEnabled = useExperienceStore((s) => s.soundEnabled);

  useEffect(() => {
    if (phase !== 'loading') return;
    let current = 0;
    const timer = window.setInterval(() => {
      const step = current < 65 ? 5 : current < 90 ? 3 : 2;
      current = Math.min(100, current + step);
      setLoadProgress(current);
      if (current >= 100) {
        window.clearInterval(timer);
        window.setTimeout(() => {
          setPhase('ready');
        }, 320);
      }
    }, 38);

    return () => window.clearInterval(timer);
  }, [phase, setLoadProgress, setPhase]);

  const handleStart = () => {
    if (!soundEnabled) {
      toggleSound();
      soundEngine.setEnabled(true);
    }
    soundEngine.playClick();
    setPhase('experience');
  };

  const formatted = String(Math.round(loadProgress)).padStart(3, '0');

  return (
    <div className={`loader-screen ${phase === 'experience' ? 'is-hidden' : ''}`}>
      <div className="loader-center">
        {phase === 'loading' ? (
          <>
            <div className="loader-skyline">
              <SkylineSilhouetteSvg className="loader-skyline-svg" />
              <div className="loader-scooter-wrap">
                <LoaderScooterSvg />
              </div>
            </div>
            <div className="loader-counter" aria-label={`Loading ${formatted}%`}>
              {formatted}
            </div>
          </>
        ) : (
          <div className="ready-gate">
            <div className="landmark-strip-wrap" aria-hidden="true">
              <div className="landmark-strip-track" style={{ color: '#4d4d4d' }}>
                <AtomiumIcon size={58} strokeColor="#d2d2d2" />
                <EiffelIcon size={58} strokeColor="#d2d2d2" />
                <MonumentIcon size={58} strokeColor="#d2d2d2" />
                <AtomiumIcon size={58} strokeColor="#d2d2d2" />
                <EiffelIcon size={58} strokeColor="#d2d2d2" />
                <MonumentIcon size={58} strokeColor="#d2d2d2" />
              </div>
            </div>
            <button type="button" className="start-btn" onClick={handleStart}>
              START
            </button>
          </div>
        )}

        <p className="loader-hint">
          For the best experience
          <br />
          Turn your sound on / Switch to desktop
        </p>
      </div>

      <div className="loader-badges" aria-label="Portfolio highlights">
        {LOADING_HIGHLIGHTS.map((item) => (
          <div key={item.bottom} className="loader-badge-item">
            <span className="loader-badge-top">{item.top}</span>
            <span className="loader-badge-bottom">{item.bottom}</span>
          </div>
        ))}
      </div>
    </div>
  );
};
