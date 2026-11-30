'use client';

import React from 'react';
import dynamic from 'next/dynamic';
import { useSceneStore } from '@/stores/useSceneStore';
import { SceneTransitionWrapper } from '@/components/core/SceneTransitionWrapper';
import { ExperienceErrorBoundary } from '@/components/core/ExperienceErrorBoundary';
import { SceneId } from '@/types';

// Dynamic lazy imports for scene components to optimize chunk splitting and memory
const LoadingScene = dynamic(
  () => import('@/components/scenes/01-loading/LoadingScene'),
  { ssr: false }
);
const EntranceScene = dynamic(
  () => import('@/components/scenes/02-entrance/EntranceScene'),
  { ssr: false }
);
const GiftBoxScene = dynamic(
  () => import('@/components/scenes/03-gift-box/GiftBoxScene'),
  { ssr: false }
);
const CakeCandlesScene = dynamic(
  () => import('@/components/scenes/04-cake-candles/CakeCandlesScene'),
  { ssr: false }
);
const PhotoAlbumScene = dynamic(
  () => import('@/components/scenes/05-photo-album/PhotoAlbumScene'),
  { ssr: false }
);
const VideoMessageScene = dynamic(
  () => import('@/components/scenes/06-video-message/VideoMessageScene'),
  { ssr: false }
);
const HandwrittenLetterScene = dynamic(
  () => import('@/components/scenes/07-handwritten-letter/HandwrittenLetterScene'),
  { ssr: false }
);
const GrandFinaleScene = dynamic(
  () => import('@/components/scenes/08-grand-finale/GrandFinaleScene'),
  { ssr: false }
);

const sceneMap: Record<SceneId, React.ComponentType> = {
  loading: LoadingScene,
  entrance: EntranceScene,
  'gift-box': GiftBoxScene,
  'cake-candles': CakeCandlesScene,
  'photo-album': PhotoAlbumScene,
  'video-message': VideoMessageScene,
  'handwritten-letter': HandwrittenLetterScene,
  'grand-finale': GrandFinaleScene,
};

export function SceneController() {
  const currentScene = useSceneStore((state) => state.currentScene);
  const ActiveSceneComponent = sceneMap[currentScene] || LoadingScene;

  return (
    <ExperienceErrorBoundary>
      <SceneTransitionWrapper sceneKey={currentScene}>
        <ActiveSceneComponent />
      </SceneTransitionWrapper>
    </ExperienceErrorBoundary>
  );
}
