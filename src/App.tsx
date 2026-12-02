import React from 'react';
import { ExperienceCanvas } from './components/three/ExperienceCanvas';
import { LoadingScreen } from './components/ui/LoadingScreen';
import { HudOverlay } from './components/ui/HudOverlay';
import { VirtualJoystick } from './components/ui/VirtualJoystick';
import { AboutCardStage } from './components/sections/AboutCardStage';
import { SkillsOverlay } from './components/sections/SkillsOverlay';
import { CloudProjectsGallery } from './components/sections/CloudProjectsGallery';
import { ContactPlazaOverlay } from './components/sections/ContactPlazaOverlay';
import { MauveModals } from './components/sections/MauveModals';

export const App: React.FC = () => {
  return (
    <main className="app-root">
      <ExperienceCanvas />
      <LoadingScreen />
      <HudOverlay />
      <AboutCardStage />
      <SkillsOverlay />
      <CloudProjectsGallery />
      <ContactPlazaOverlay />
      <VirtualJoystick />
      <MauveModals />
    </main>
  );
};

export default App;
