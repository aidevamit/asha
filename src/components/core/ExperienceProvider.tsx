'use client';

import React, { useSyncExternalStore, useEffect } from 'react';
import { useExperienceEnvironment } from '@/hooks/useExperienceEnvironment';
import { birthdayConfig } from '@/config/birthday.config';
import { audioManager } from '@/audio/audioManager';

interface ExperienceProviderProps {
  children: React.ReactNode;
}

// Client-only hydration helper avoiding setState inside effect
function subscribe() {
  return () => {};
}

export function ExperienceProvider({ children }: ExperienceProviderProps) {
  const isClient = useSyncExternalStore(
    subscribe,
    () => true,
    () => false
  );

  useExperienceEnvironment();

  useEffect(() => {
    // Initialize audio system
    const { src, defaultVolume, loop } = birthdayConfig.media.backgroundMusic;
    audioManager.initBackgroundMusic(src, defaultVolume, loop);

    return () => {
      audioManager.dispose();
    };
  }, []);

  if (!isClient) {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-[#07080D] text-[#F3E5AB]">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-[#D4AF37] border-t-transparent" />
      </div>
    );
  }

  return <>{children}</>;
}
