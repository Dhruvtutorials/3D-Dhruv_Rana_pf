import React, { useRef, useState } from 'react';
import { useExperienceStore } from '../../store/useExperienceStore';

export const VirtualJoystick: React.FC = () => {
  const phase = useExperienceStore((s) => s.phase);
  const addScrollDelta = useExperienceStore((s) => s.addScrollDelta);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const rafRef = useRef<number | null>(null);
  const velocityRef = useRef(0);
  const originRef = useRef<{ x: number; y: number } | null>(null);

  if (phase !== 'experience') return null;

  const stopLoop = () => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    velocityRef.current = 0;
    setOffset({ x: 0, y: 0 });
    originRef.current = null;
  };

  const runLoop = () => {
    if (Math.abs(velocityRef.current) > 0.0001) {
      addScrollDelta(velocityRef.current);
    }
    rafRef.current = requestAnimationFrame(runLoop);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    const rect = e.currentTarget.getBoundingClientRect();
    originRef.current = {
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2
    };
    if (rafRef.current === null) {
      rafRef.current = requestAnimationFrame(runLoop);
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!originRef.current) return;
    const dx = e.clientX - originRef.current.x;
    const dy = e.clientY - originRef.current.y;
    const maxR = 26;
    const dist = Math.hypot(dx, dy);
    const clampedX = dist > maxR ? (dx / dist) * maxR : dx;
    const clampedY = dist > maxR ? (dy / dist) * maxR : dy;
    setOffset({ x: clampedX, y: clampedY });
    // Pushing up or right moves forward along the 3D route
    const drive = (-clampedY + clampedX * 0.4) / maxR;
    velocityRef.current = drive * 0.0032;
  };

  return (
    <div
      className="virtual-joystick"
      aria-label="Virtual scroll joystick"
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={stopLoop}
      onPointerCancel={stopLoop}
    >
      <div
        className="virtual-joystick-knob"
        style={{
          transform: `translate(${offset.x}px, ${offset.y}px)`
        }}
      />
    </div>
  );
};
