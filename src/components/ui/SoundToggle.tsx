'use client';

import React from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { useSceneStore } from '@/stores/useSceneStore';
import { audioManager } from '@/audio/audioManager';

export function SoundToggle() {
  const isMuted = useSceneStore((state) => state.isMuted);
  const toggleAudio = useSceneStore((state) => state.toggleAudio);

  const handleToggle = (e: React.MouseEvent) => {
    e.stopPropagation();
    const nextMuted = !isMuted;
    toggleAudio();
    audioManager.setMuted(nextMuted);
    if (!nextMuted) {
      audioManager.playMusic();
    }
  };

  return (
    <button
      onClick={handleToggle}
      aria-label={isMuted ? 'Unmute experience audio' : 'Mute experience audio'}
      className="fixed top-5 right-5 z-50 flex h-11 w-11 items-center justify-center rounded-full border border-[#D4AF77]/30 bg-[#140E13]/60 text-[#FFF5E6] backdrop-blur-md transition-all duration-300 hover:border-[#D4AF77] hover:bg-[#D4AF77]/15 hover:scale-105 active:scale-95 cursor-pointer shadow-lg"
    >
      {isMuted ? (
        <VolumeX className="h-5 w-5 text-neutral-400 transition-colors" />
      ) : (
        <Volume2 className="h-5 w-5 text-[#D4AF77] animate-pulse transition-colors" />
      )}
    </button>
  );
}
