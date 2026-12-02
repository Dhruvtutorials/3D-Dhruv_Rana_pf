import React, { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import * as THREE from 'three';
import { useExperienceStore } from '../../store/useExperienceStore';
import { soundEngine } from '../../audio/soundEngine';
import { sampleCameraRig } from './RoadSpline';
import { SkyAndLighting } from './SkyAndLighting';
import { ParisZone } from './ParisZone';
import { LuxembourgAndClouds } from './LuxembourgAndClouds';
import { BrusselsContactZone } from './BrusselsContactZone';
import { CharacterDirector } from './CharacterAndScooter';
import { PostEffects } from './PostEffects';

gsap.registerPlugin(ScrollTrigger);

const SceneDirector: React.FC = () => {
  const scrollProgress = useExperienceStore((s) => s.scrollProgress);
  const smoothProgress = useExperienceStore((s) => s.smoothProgress);
  const scrollVelocity = useExperienceStore((s) => s.scrollVelocity);
  const mouse = useExperienceStore((s) => s.mouse);
  const phase = useExperienceStore((s) => s.phase);
  const jumpTarget = useExperienceStore((s) => s.jumpTarget);
  const jumpNonce = useExperienceStore((s) => s.jumpNonce);
  const setScrollProgress = useExperienceStore((s) => s.setScrollProgress);
  const setSmoothState = useExperienceStore((s) => s.setSmoothState);

  const currentSmoothRef = useRef(0);
  const prevSmoothRef = useRef(0);
  const tweenObjRef = useRef({ p: 0 });
  const camPos = useMemo(() => new THREE.Vector3(), []);
  const camLook = useMemo(() => new THREE.Vector3(), []);

  // GSAP cinematic glide when jumping via top-right menu or milestone dots
  useEffect(() => {
    if (jumpTarget === null || jumpNonce === 0) return;
    tweenObjRef.current.p = currentSmoothRef.current;
    const tween = gsap.to(tweenObjRef.current, {
      p: jumpTarget,
      duration: 1.45,
      ease: 'power3.inOut',
      onUpdate: () => {
        setScrollProgress(tweenObjRef.current.p);
      }
    });
    return () => {
      tween.kill();
    };
  }, [jumpTarget, jumpNonce, setScrollProgress]);

  useFrame(({ camera }, delta) => {
    const target = phase === 'experience' ? scrollProgress : 0;
    const dampFactor = 1 - Math.exp(-5.2 * Math.min(delta, 0.05));
    const nextSmooth = THREE.MathUtils.lerp(currentSmoothRef.current, target, dampFactor);
    const vel = (nextSmooth - prevSmoothRef.current) / Math.max(delta, 0.001);

    prevSmoothRef.current = currentSmoothRef.current;
    currentSmoothRef.current = nextSmooth;

    if (Math.abs(nextSmooth - smoothProgress) > 0.0002 || Math.abs(vel) > 0.0005) {
      setSmoothState(nextSmooth, vel);
    }

    soundEngine.updateMotion(nextSmooth, vel);

    sampleCameraRig(nextSmooth, camPos, camLook);

    // Subtle mouse parallax like reference site
    const px = mouse.x * 0.45;
    const py = mouse.y * 0.28;
    camera.position.set(camPos.x + px, camPos.y + py, camPos.z);
    camera.lookAt(camLook.x + px * 0.35, camLook.y + py * 0.25, camLook.z);
  });

  return (
    <>
      <SkyAndLighting smoothProgress={smoothProgress} />
      <ParisZone />
      <LuxembourgAndClouds smoothProgress={smoothProgress} />
      <BrusselsContactZone smoothProgress={smoothProgress} />
      <CharacterDirector smoothProgress={smoothProgress} velocity={scrollVelocity} />
      <PostEffects />
    </>
  );
};

export const ExperienceCanvas: React.FC = () => {
  const phase = useExperienceStore((s) => s.phase);
  const addScrollDelta = useExperienceStore((s) => s.addScrollDelta);
  const setMouse = useExperienceStore((s) => s.setMouse);
  const activeProject = useExperienceStore((s) => s.activeProject);
  const contactModalOpen = useExperienceStore((s) => s.contactModalOpen);
  const creditsModalOpen = useExperienceStore((s) => s.creditsModalOpen);
  const socialHubOpen = useExperienceStore((s) => s.socialHubOpen);

  const touchYRef = useRef<number | null>(null);

  const modalLocked = Boolean(
    activeProject || contactModalOpen || creditsModalOpen || socialHubOpen
  );

  useEffect(() => {
    const onWheel = (e: WheelEvent) => {
      if (phase !== 'experience' || modalLocked) return;
      e.preventDefault();
      const delta = Math.sign(e.deltaY) * Math.min(Math.abs(e.deltaY), 140) * 0.00024;
      addScrollDelta(delta);
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (phase !== 'experience' || modalLocked) return;
      if (e.key === 'ArrowDown' || e.key === 'PageDown' || e.key === ' ') {
        e.preventDefault();
        addScrollDelta(0.025);
      } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
        e.preventDefault();
        addScrollDelta(-0.025);
      }
    };

    const onTouchStart = (e: TouchEvent) => {
      if (phase !== 'experience' || modalLocked) return;
      touchYRef.current = e.touches[0]?.clientY ?? null;
    };

    const onTouchMove = (e: TouchEvent) => {
      if (phase !== 'experience' || modalLocked || touchYRef.current === null) return;
      const y = e.touches[0]?.clientY ?? touchYRef.current;
      const dy = touchYRef.current - y;
      touchYRef.current = y;
      addScrollDelta(dy * 0.00058);
    };

    const onTouchEnd = () => {
      touchYRef.current = null;
    };

    const onMouseMove = (e: MouseEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = -((e.clientY / window.innerHeight) * 2 - 1);
      setMouse(nx, ny);
    };

    window.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: true });
    window.addEventListener('touchend', onTouchEnd);
    window.addEventListener('mousemove', onMouseMove);

    return () => {
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('touchend', onTouchEnd);
      window.removeEventListener('mousemove', onMouseMove);
    };
  }, [phase, modalLocked, addScrollDelta, setMouse]);

  return (
    <div className="canvas-layer">
      <Canvas
        shadows
        dpr={[1, 2]}
        camera={{ fov: 46, near: 0.1, far: 600, position: [3.1, 2.55, 4.2] }}
        gl={{ antialias: true, toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: 1.05 }}
      >
        <SceneDirector />
      </Canvas>
    </div>
  );
};
