'use client';

import React, { useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { Environment } from '@react-three/drei';
import confetti from 'canvas-confetti';
import { LuxuryCake3D } from '@/components/3d/LuxuryCake3D';
import {
  FloatingDust,
  FloatingPetals,
  FestiveBalloons,
  FairyLights,
} from '@/components/3d/CinematicEnvironment';
import { birthdayConfig } from '@/config/birthday.config';
import { useSceneStore } from '@/stores/useSceneStore';
import { useMicrophoneBlow } from '@/hooks/useMicrophoneBlow';
import { playCelestialChime } from '@/audio/soundEffects';
import { Flame, Mic, Sparkles, ArrowRight, Heart } from 'lucide-react';

export default function CakeCandlesScene() {
  const [candleLit, setCandleLit] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const nextScene = useSceneStore((state) => state.nextScene);
  const isMobile = useSceneStore((state) => state.isMobile);
  const recipientName = birthdayConfig.recipient.name;

  const triggerBlowOut = () => {
    if (!candleLit) return;
    setCandleLit(false);

    // Audio chime effect
    playCelestialChime(0.85);

    // Celebratory confetti shower
    confetti({
      particleCount: 100,
      spread: 80,
      origin: { y: 0.6 },
      colors: ['#D4AF77', '#E8B4B8', '#FFF5E6', '#FFA726'],
    });
  };

  const { isListening, volumeLevel, startListening, stopListening } = useMicrophoneBlow({
    threshold: 0.28,
    onBlowDetected: () => {
      triggerBlowOut();
      stopListening();
    },
  });

  const handleManualBlow = (e: React.MouseEvent) => {
    e.stopPropagation();
    triggerBlowOut();
    stopListening();
  };

  return (
    <div
      className="relative h-screen w-screen overflow-hidden bg-[#110B10] select-none text-[#FFF5E6]"
      style={{ minHeight: '100dvh' }}
    >
      {/* 3D Scene */}
      <div className="absolute inset-0 h-full w-full pointer-events-auto">
        <Canvas
          shadows
          camera={{ position: [0, 0.48, 4.8], fov: isMobile ? 52 : 38 }}
          gl={{
            antialias: true,
            powerPreference: 'high-performance',
            alpha: false,
          }}
          dpr={[1, isMobile ? 1.5 : 2]}
        >
          <color attach="background" args={['#110B10']} />

          {/* HDR Studio Reflections */}
          <Environment preset="city" environmentIntensity={0.65} />

          {/* Warm Key Light */}
          <directionalLight
            position={[4.5, 6.5, 3.5]}
            intensity={2.4}
            color="#FFF4DC"
            castShadow
            shadow-mapSize={[1024, 1024]}
            shadow-bias={-0.0001}
          />

          {/* Soft Deep Rose Fill */}
          <directionalLight position={[-4.5, 2.5, -1.5]} intensity={0.95} color="#8C4658" />

          {/* Golden Rim Highlight */}
          <spotLight
            position={[0, 5.5, -3.5]}
            intensity={3.4}
            color="#E2C38C"
            angle={0.6}
            penumbra={0.8}
          />

          {/* Environmental Ambiance */}
          <FestiveBalloons />
          <FairyLights />
          <FloatingPetals />
          <FloatingDust isCinematicActive={!candleLit} />

          {/* 3D Tiered Birthday Cake */}
          <LuxuryCake3D isCandleLit={candleLit} isHovered={isHovered} />
        </Canvas>
      </div>

      {/* Cinematic Vignette Overlay */}
      <div className="cinematic-vignette absolute inset-0 pointer-events-none" />

      {/* Candle Flame Ambient Warm Glow */}
      <div
        className="absolute inset-0 pointer-events-none transition-opacity duration-1000"
        style={{
          opacity: candleLit ? 1 : 0.2,
          background:
            'radial-gradient(circle at 50% 36%, rgba(255, 167, 38, 0.16) 0%, transparent 58%)',
        }}
      />

      {/* Editorial Content Overlay */}
      <div className="relative z-10 flex h-full w-full flex-col justify-between p-6 sm:p-10 pointer-events-none max-w-5xl mx-auto">
        {/* Top Header Row */}
        <div className="flex items-center justify-between pt-2">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#D4AF77]/30 bg-[#140E13]/60 px-3.5 py-1.5 text-xs text-[#D4AF77] backdrop-blur-md">
            <Flame className="h-3.5 w-3.5 text-amber-300" />
            <span>Scene 4 • Cake & Candle Wish</span>
          </div>

          <p className="text-[11px] text-neutral-400 font-mono tracking-wider">
            {candleLit ? 'MAKE A WISH' : 'WISH FULFILLED'}
          </p>
        </div>

        {/* Middle negative space for 3D Cake visibility */}
        <div className="flex-1 pointer-events-none" />

        {/* Bottom Glassmorphic Card */}
        <div className="flex flex-col items-center text-center pb-3 sm:pb-6">
          <div className="pointer-events-auto rounded-3xl border border-white/10 bg-[#160D15]/65 backdrop-blur-xl px-6 sm:px-12 py-5 sm:py-7 shadow-2xl max-w-2xl w-full flex flex-col items-center">
            {candleLit ? (
              <>
                <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-normal text-[#FFF5E6] tracking-wide mb-2 text-glow">
                  Make a Wish, {recipientName}
                </h2>
                <p className="text-xs sm:text-sm text-[#E8B4B8] font-light max-w-md mb-6 leading-relaxed">
                  Close your eyes, hold your dearest dream in your heart, and blow out your candle flame.
                </p>

                <div className="flex flex-wrap items-center justify-center gap-3">
                  {!isListening ? (
                    <button
                      onClick={startListening}
                      aria-label="Enable microphone to blow"
                      className="group flex items-center gap-2.5 rounded-full border border-white/15 bg-white/5 px-5 py-3 text-xs sm:text-sm font-medium text-[#FFF5E6] backdrop-blur-md transition-all hover:bg-white/10 hover:border-[#D4AF77]/60 active:scale-95 cursor-pointer"
                    >
                      <Mic className="h-4 w-4 text-amber-300" />
                      <span>Blow Into Mic</span>
                    </button>
                  ) : (
                    <div className="flex items-center gap-2 rounded-full border border-green-500/40 bg-green-950/30 px-4 py-2.5 text-xs text-green-300 backdrop-blur-md">
                      <span className="h-2 w-2 rounded-full bg-green-400 animate-pulse" />
                      <span>Listening... Blow now</span>
                      <span className="font-mono text-[10px] text-neutral-400 ml-1">
                        {Math.round(volumeLevel * 100)}%
                      </span>
                    </div>
                  )}

                  <button
                    onClick={handleManualBlow}
                    onMouseEnter={() => setIsHovered(true)}
                    onMouseLeave={() => setIsHovered(false)}
                    aria-label="Click to blow out candle"
                    className="group relative flex items-center gap-2.5 rounded-full border border-[#D4AF77]/80 bg-gradient-to-r from-[#D4AF77]/25 via-[#E2C38C]/35 to-[#D4AF77]/25 px-6 sm:px-8 py-3 sm:py-3.5 text-xs sm:text-sm font-medium text-[#FFF5E6] backdrop-blur-md transition-all duration-300 hover:scale-105 active:scale-95 glow-champagne cursor-pointer shadow-lg hover:border-[#D4AF77]"
                  >
                    <Sparkles className="h-4 w-4 text-[#D4AF77] transition-transform duration-500 group-hover:rotate-45" />
                    <span className="tracking-wide">Blow Out Candle</span>
                  </button>
                </div>
              </>
            ) : (
              <>
                <div className="inline-flex items-center gap-2 text-amber-200 text-xs tracking-widest uppercase mb-1">
                  <Heart className="h-3.5 w-3.5 text-rose-400 fill-rose-400" />
                  <span>Wish Released to the Stars</span>
                </div>

                <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-normal text-[#FFF5E6] tracking-wide mb-2 text-glow">
                  May Every Wish Come True!
                </h2>

                <p className="text-xs sm:text-sm text-neutral-300 font-light max-w-md mb-6 leading-relaxed">
                  Your candle is blown out, and the sweet scent of celebration fills the air. Let us journey through your memory album.
                </p>

                <button
                  onClick={nextScene}
                  aria-label="Open memory photo album"
                  className="group relative flex items-center gap-3 rounded-full border border-[#D4AF77]/80 bg-gradient-to-r from-[#D4AF77]/30 via-[#E2C38C]/40 to-[#D4AF77]/30 px-8 sm:px-10 py-3.5 sm:py-4 text-sm sm:text-base font-medium text-[#FFF5E6] backdrop-blur-md transition-all duration-300 hover:scale-105 active:scale-95 glow-champagne cursor-pointer shadow-lg hover:border-[#D4AF77]"
                >
                  <Sparkles className="h-4 w-4 text-[#D4AF77]" />
                  <span className="tracking-wide">Open Memory Album</span>
                  <ArrowRight className="h-4 w-4 text-[#D4AF77] transition-transform duration-300 group-hover:translate-x-1" />
                </button>
              </>
            )}
          </div>

          <p className="mt-4 font-cursive text-base sm:text-lg text-[#D4AF77]/80">
            A year sweeter and brighter than the last ♡
          </p>
        </div>
      </div>
    </div>
  );
}
