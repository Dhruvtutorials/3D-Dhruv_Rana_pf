import { create } from 'zustand';
import { ProjectItem } from '../data/portfolioData';

export type ExperiencePhase = 'loading' | 'ready' | 'experience';
export type SectionId = 'home' | 'about' | 'skills' | 'projects' | 'contact';
export type AboutTab = 'bio' | 'experience' | 'education';

export const SECTION_TARGETS: Record<Exclude<SectionId, 'skills'>, number> = {
  home: 0.0,
  about: 0.2,
  projects: 0.65,
  contact: 0.96
};

interface ExperienceState {
  phase: ExperiencePhase;
  loadProgress: number;
  scrollProgress: number;
  smoothProgress: number;
  scrollVelocity: number;
  activeSection: SectionId;
  menuOpen: boolean;
  soundEnabled: boolean;
  aboutTab: AboutTab;
  activeProject: ProjectItem | null;
  selectedSkillId: string | null;
  contactModalOpen: boolean;
  creditsModalOpen: boolean;
  socialHubOpen: boolean;
  atHovered: boolean;
  mouse: { x: number; y: number };
  jumpTarget: number | null;
  jumpNonce: number;

  setLoadProgress: (val: number) => void;
  setPhase: (phase: ExperiencePhase) => void;
  setScrollProgress: (val: number) => void;
  addScrollDelta: (delta: number) => void;
  setSmoothState: (smooth: number, velocity: number) => void;
  setMenuOpen: (open: boolean) => void;
  toggleMenu: () => void;
  toggleSound: () => void;
  setAboutTab: (tab: AboutTab) => void;
  setActiveProject: (project: ProjectItem | null) => void;
  setSelectedSkillId: (id: string | null) => void;
  setContactModalOpen: (open: boolean) => void;
  setCreditsModalOpen: (open: boolean) => void;
  setSocialHubOpen: (open: boolean) => void;
  setAtHovered: (hovered: boolean) => void;
  setMouse: (x: number, y: number) => void;
  jumpToSection: (section: SectionId | 'skills') => void;
  jumpToProgress: (progress: number) => void;
  closeAllModals: () => void;
}

export function deriveSection(p: number): SectionId {
  if (p < 0.13) return 'home';
  if (p < 0.34) return 'about';
  if (p < 0.56) return 'skills';
  if (p < 0.84) return 'projects';
  return 'contact';
}

export const useExperienceStore = create<ExperienceState>((set) => ({
  phase: 'loading',
  loadProgress: 0,
  scrollProgress: 0,
  smoothProgress: 0,
  scrollVelocity: 0,
  activeSection: 'home',
  menuOpen: false,
  soundEnabled: false,
  aboutTab: 'bio',
  activeProject: null,
  selectedSkillId: null,
  contactModalOpen: false,
  creditsModalOpen: false,
  socialHubOpen: false,
  atHovered: false,
  mouse: { x: 0, y: 0 },
  jumpTarget: null,
  jumpNonce: 0,

  setLoadProgress: (val) => set({ loadProgress: Math.min(100, Math.max(0, val)) }),
  setPhase: (phase) => set({ phase }),
  setScrollProgress: (val) => {
    const clamped = Math.min(1, Math.max(0, val));
    set({ scrollProgress: clamped });
  },
  addScrollDelta: (delta) =>
    set((state) => {
      const clamped = Math.min(1, Math.max(0, state.scrollProgress + delta));
      return { scrollProgress: clamped };
    }),
  setSmoothState: (smooth, velocity) =>
    set({
      smoothProgress: smooth,
      scrollVelocity: velocity,
      activeSection: deriveSection(smooth)
    }),
  setMenuOpen: (open) => set({ menuOpen: open }),
  toggleMenu: () => set((state) => ({ menuOpen: !state.menuOpen })),
  toggleSound: () => set((state) => ({ soundEnabled: !state.soundEnabled })),
  setAboutTab: (tab) => set({ aboutTab: tab }),
  setActiveProject: (project) =>
    set({ activeProject: project, contactModalOpen: false, creditsModalOpen: false, socialHubOpen: false }),
  setSelectedSkillId: (id) => set({ selectedSkillId: id }),
  setContactModalOpen: (open) =>
    set({ contactModalOpen: open, creditsModalOpen: false, socialHubOpen: false, activeProject: null }),
  setCreditsModalOpen: (open) =>
    set({ creditsModalOpen: open, contactModalOpen: false, socialHubOpen: false, activeProject: null }),
  setSocialHubOpen: (open) =>
    set({ socialHubOpen: open, contactModalOpen: false, creditsModalOpen: false, activeProject: null }),
  setAtHovered: (hovered) => set({ atHovered: hovered }),
  setMouse: (x, y) => set({ mouse: { x, y } }),
  jumpToSection: (section) =>
    set((state) => {
      const target =
        section === 'skills'
          ? 0.46
          : SECTION_TARGETS[section as Exclude<SectionId, 'skills'>];
      return {
        scrollProgress: target,
        jumpTarget: target,
        jumpNonce: state.jumpNonce + 1,
        menuOpen: false,
        activeProject: null,
        contactModalOpen: false,
        creditsModalOpen: false,
        socialHubOpen: false
      };
    }),
  jumpToProgress: (progress) =>
    set((state) => {
      const target = Math.min(1, Math.max(0, progress));
      return {
        scrollProgress: target,
        jumpTarget: target,
        jumpNonce: state.jumpNonce + 1
      };
    }),
  closeAllModals: () =>
    set({
      activeProject: null,
      contactModalOpen: false,
      creditsModalOpen: false,
      socialHubOpen: false
    })
}));
