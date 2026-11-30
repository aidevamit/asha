'use client';

import React, { useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import { Environment } from '@react-three/drei';
import confetti from 'canvas-confetti';
import { GrandFireworks3D } from '@/components/3d/GrandFireworks3D';
import {
  FloatingDust,
  FloatingPetals,
  FestiveBalloons,
  FairyLights,
} from '@/components/3d/CinematicEnvironment';
import { birthdayConfig } from '@/config/birthday.config';
import { useSceneStore } from '@/stores/useSceneStore';
import { playCelestialChime } from '@/audio/soundEffects';
import {
  Sparkles,
  RotateCcw,
  Heart,
  PartyPopper,
} from 'lucide-react';

export default function GrandFinaleScene() {
  const restartExperience = useSceneStore((state) => state.restartExperience);
  const isMobile = useSceneStore((state) => state.isMobile);
  const finale = birthdayConfig.messages.finalMessage;

  // Trigger grand dual confetti cannons periodically during finale
  useEffect(() => {
    playCelestialChime(0.9);

    const end = Date.now() + 6 * 1000;
    const colors = ['#D4AF77', '#E8B4B8', '#FFF5E6', '#FF4D6D', '#FFD166'];

    const frame = () => {
      confetti({
        particleCount: 3,
        angle: 60,
        spread: 55,
        origin: { x: 0, y: 0.7 },
        colors,
      });
      confetti({
        particleCount: 3,
        angle: 120,
        spread: 55,
        origin: { x: 1, y: 0.7 },
        colors,
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    };
    frame();
  }, []);

  const triggerManualBurst = () => {
    playCelestialChime(0.85);
    confetti({
      particleCount: 100,
      spread: 90,
      origin: { y: 0.5 },
      colors: ['#D4AF77', '#E8B4B8', '#FFF5E6', '#8C4658', '#FFD166'],
    });
  };

  return (
    <div
      className="relative h-screen w-screen overflow-hidden bg-[#110B10] select-none text-[#FFF5E6]"
      style={{ minHeight: '100dvh' }}
    >
      {/* 3D Fireworks Particle Display */}
      <div className="absolute inset-0 h-full w-full pointer-events-auto">
        <Canvas
          camera={{ position: [0, 0.45, 5.0], fov: isMobile ? 54 : 42 }}
          gl={{
            antialias: true,
            powerPreference: 'high-performance',
            alpha: false,
          }}
          dpr={[1, isMobile ? 1.5 : 2]}
        >
          <color attach="background" args={['#110B10']} />
          <Environment preset="city" environmentIntensity={0.65} />

          <ambientLight intensity={0.5} />
          <directionalLight position={[4, 6, 3]} intensity={1.8} color="#FFF4DC" />
          <directionalLight position={[-4, 2, -2]} intensity={0.8} color="#8C4658" />

          {/* Celebratory Atmosphere */}
          <FestiveBalloons />
          <FairyLights />
          <FloatingPetals />
          <FloatingDust isCinematicActive={true} />

          {/* Real-time 3D Particle Fireworks Show */}
          <GrandFireworks3D />
        </Canvas>
      </div>

      {/* Cinematic Vignette */}
      <div className="cinematic-vignette absolute inset-0 pointer-events-none" />

      {/* Radiant Golden Finale Ambient Flare */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 50% 38%, rgba(212, 175, 119, 0.16) 0%, transparent 64%)',
        }}
      />

      {/* Main Foreground Container */}
      <div className="relative z-10 flex h-full w-full flex-col justify-between p-4 sm:p-8 max-w-4xl mx-auto">
        {/* Top Header Badge */}
        <div className="flex items-center justify-between pt-2">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#D4AF77]/30 bg-[#140E13]/60 px-3.5 py-1.5 text-xs text-[#D4AF77] backdrop-blur-md">
            <PartyPopper className="h-3.5 w-3.5 text-amber-300" />
            <span>Scene 8 • Grand Fireworks Finale</span>
          </div>

          <button
            onClick={triggerManualBurst}
            aria-label="Launch fireworks burst"
            className="flex items-center gap-1.5 text-[11px] text-[#D4AF77] hover:text-[#FFF5E6] transition-colors py-1 px-3 rounded-full border border-[#D4AF77]/20 bg-[#140E13]/60 hover:bg-[#D4AF77]/10 cursor-pointer"
          >
            <Sparkles className="h-3 w-3" />
            <span>Launch Fireworks</span>
          </button>
        </div>

        {/* Clear center gap showing real-time 3D fireworks bursts */}
        <div className="flex-1 pointer-events-none" />

        {/* Bottom Grand Finale Celebration Card */}
        <div className="flex flex-col items-center text-center pb-4 sm:pb-8">
          <div className="pointer-events-auto rounded-3xl border border-white/10 bg-[#160D15]/75 backdrop-blur-2xl px-6 sm:px-12 py-6 sm:py-8 shadow-[0_25px_60px_rgba(0,0,0,0.85)] max-w-2xl w-full flex flex-col items-center">
            {/* Heart Emblem */}
            <div className="mb-3 h-12 w-12 rounded-full border border-[#D4AF77]/40 bg-[#D4AF77]/10 flex items-center justify-center text-[#D4AF77] glow-champagne">
              <Heart className="h-6 w-6 fill-[#D4AF77]/50 text-[#D4AF77]" />
            </div>

            {/* Main Grand Birthday Title */}
            <h1 className="font-serif text-3xl sm:text-5xl md:text-6xl font-normal text-[#FFF5E6] tracking-wide mb-2 sm:mb-3 text-glow leading-tight">
              {finale.title}
            </h1>

            {/* Subtitle Message */}
            <p className="text-sm sm:text-base md:text-lg text-[#E8B4B8] font-light max-w-lg mb-2 leading-relaxed">
              {finale.subtitle}
            </p>

            {/* Poetic Cheer */}
            <p className="font-cursive text-xl sm:text-2xl text-[#D4AF77] mb-6">
              {finale.cheer}
            </p>

            {/* Replay Full Experience Button */}
            <button
              onClick={restartExperience}
              aria-label="Replay experience from beginning"
              className="group relative flex items-center gap-2.5 rounded-full border border-[#D4AF77]/80 bg-gradient-to-r from-[#D4AF77]/25 via-[#E2C38C]/35 to-[#D4AF77]/25 px-8 sm:px-10 py-3.5 sm:py-4 text-xs sm:text-sm font-medium text-[#FFF5E6] backdrop-blur-md transition-all duration-300 hover:scale-105 active:scale-95 glow-champagne cursor-pointer shadow-lg hover:border-[#D4AF77]"
            >
              <RotateCcw className="h-4 w-4 text-[#D4AF77] transition-transform duration-500 group-hover:-rotate-90" />
              <span className="tracking-wide">Replay Experience</span>
            </button>
          </div>

          <p className="mt-4 font-cursive text-base sm:text-lg text-[#D4AF77]/80">
            Crafted with all the love in the universe ♡
          </p>
        </div>
      </div>
    </div>
  );
}
