import { create } from 'zustand';
import { SceneId, TransitionState } from '@/types';
import { birthdayConfig } from '@/config/birthday.config';

interface SceneState {
  currentScene: SceneId;
  targetScene: SceneId | null;
  transitionState: TransitionState;
  completedScenes: Set<SceneId>;
  isMuted: boolean;
  volume: number;
  isAudioPlaying: boolean;
  reducedMotion: boolean;
  hasWebGL: boolean;
  isMobile: boolean;
  assetsLoadedRatio: number;
  isExperienceStarted: boolean;
  isInteractionComplete: boolean;

  // Actions
  goToScene: (sceneId: SceneId) => void;
  nextScene: () => void;
  prevScene: () => void;
  setTransitionState: (state: TransitionState) => void;
  markSceneCompleted: (sceneId: SceneId) => void;
  setInteractionComplete: (complete: boolean) => void;
  restartExperience: () => void;

  // Audio Actions
  toggleAudio: () => void;
  setMuted: (muted: boolean) => void;
  setVolume: (volume: number) => void;
  setAudioPlaying: (isPlaying: boolean) => void;

  // Environment & Prefs Actions
  setReducedMotion: (reduced: boolean) => void;
  setHasWebGL: (hasWebGL: boolean) => void;
  setIsMobile: (isMobile: boolean) => void;
  setAssetsLoadedRatio: (ratio: number) => void;
  startExperience: () => void;
}

const enabledScenes = birthdayConfig.scenes.enabledScenes;
const initialScene = enabledScenes[0] || 'loading';

export const useSceneStore = create<SceneState>((set, get) => ({
  currentScene: initialScene,
  targetScene: null,
  transitionState: 'active',
  completedScenes: new Set<SceneId>(),
  isMuted: !birthdayConfig.theme.enableSoundByDefault,
  volume: birthdayConfig.media.backgroundMusic.defaultVolume,
  isAudioPlaying: false,
  reducedMotion: false,
  hasWebGL: true,
  isMobile: false,
  assetsLoadedRatio: 0,
  isExperienceStarted: false,
  isInteractionComplete: false,

  goToScene: (sceneId: SceneId) => {
    const { currentScene } = get();
    if (currentScene === sceneId) return;

    // Immediately update currentScene for responsive, bug-free scene switching
    set({
      currentScene: sceneId,
      targetScene: null,
      transitionState: 'active',
      isInteractionComplete: false,
    });
  },

  nextScene: () => {
    const { currentScene } = get();
    const currentIndex = enabledScenes.indexOf(currentScene);
    if (currentIndex >= 0 && currentIndex < enabledScenes.length - 1) {
      const nextId = enabledScenes[currentIndex + 1];
      get().goToScene(nextId);
    }
  },

  prevScene: () => {
    const { currentScene } = get();
    const currentIndex = enabledScenes.indexOf(currentScene);
    if (currentIndex > 0) {
      const prevId = enabledScenes[currentIndex - 1];
      get().goToScene(prevId);
    }
  },

  setTransitionState: (transitionState: TransitionState) => {
    set({ transitionState });
  },

  markSceneCompleted: (sceneId: SceneId) => {
    set((state) => {
      const nextSet = new Set(state.completedScenes);
      nextSet.add(sceneId);
      return { completedScenes: nextSet };
    });
  },

  setInteractionComplete: (isInteractionComplete: boolean) => {
    set({ isInteractionComplete });
  },

  restartExperience: () => {
    set({
      currentScene: enabledScenes[0] || 'loading',
      targetScene: null,
      transitionState: 'active',
      completedScenes: new Set<SceneId>(),
      isInteractionComplete: false,
    });
  },

  toggleAudio: () => {
    set((state) => ({ isMuted: !state.isMuted }));
  },

  setMuted: (isMuted: boolean) => {
    set({ isMuted });
  },

  setVolume: (volume: number) => {
    set({ volume: Math.max(0, Math.min(1, volume)) });
  },

  setAudioPlaying: (isAudioPlaying: boolean) => {
    set({ isAudioPlaying });
  },

  setReducedMotion: (reducedMotion: boolean) => {
    set({ reducedMotion });
  },

  setHasWebGL: (hasWebGL: boolean) => {
    set({ hasWebGL });
  },

  setIsMobile: (isMobile: boolean) => {
    set({ isMobile });
  },

  setAssetsLoadedRatio: (ratio: number) => {
    set({ assetsLoadedRatio: Math.max(0, Math.min(1, ratio)) });
  },

  startExperience: () => {
    set({ isExperienceStarted: true });
    get().nextScene();
  },
}));
