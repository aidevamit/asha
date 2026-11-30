'use client';

import React, { useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { Environment } from '@react-three/drei';
import confetti from 'canvas-confetti';
import { UnwrappingBox3D } from '@/components/3d/UnwrappingBox3D';
import {
  FloatingDust,
  FloatingPetals,
  FestiveBalloons,
  FairyLights,
} from '@/components/3d/CinematicEnvironment';
import { birthdayConfig } from '@/config/birthday.config';
import { useSceneStore } from '@/stores/useSceneStore';
import { playCelestialChime } from '@/audio/soundEffects';
import { Sparkles, Gift, ArrowRight, Heart } from 'lucide-react';

export default function GiftBoxScene() {
  const [stage, setStage] = useState<'idle' | 'untying' | 'opening' | 'revealed'>('idle');
  const [isHovered, setIsHovered] = useState(false);
  const nextScene = useSceneStore((state) => state.nextScene);
  const isMobile = useSceneStore((state) => state.isMobile);
  const recipientName = birthdayConfig.recipient.name;

  const handleUnwrap = () => {
    if (stage !== 'idle') return;

    // 1. Untie stage
    setStage('untying');
    playCelestialChime(0.7);

    // 2. Open stage with lid floating up
    setTimeout(() => {
      setStage('opening');
      playCelestialChime(0.9);
    }, 900);

    // 3. Revealed stage with celebratory particle burst
    setTimeout(() => {
      setStage('revealed');
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.55 },
        colors: ['#D4AF77', '#E8B4B8', '#FFF5E6', '#8C4658'],
      });
    }, 2000);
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
          camera={{ position: [0, 0.45, 5.0], fov: isMobile ? 52 : 40 }}
          gl={{
            antialias: true,
            powerPreference: 'high-performance',
            alpha: false,
          }}
          dpr={[1, isMobile ? 1.5 : 2]}
        >
          <color attach="background" args={['#110B10']} />

          {/* Studio Environment HDR */}
          <Environment preset="city" environmentIntensity={0.7} />

          {/* Key Light */}
          <directionalLight
            position={[4.5, 6, 3.5]}
            intensity={2.3}
            color="#FFF4DC"
            castShadow
            shadow-mapSize={[1024, 1024]}
            shadow-bias={-0.0001}
          />

          {/* Fill Light */}
          <directionalLight position={[-4.5, 2.5, -1.5]} intensity={0.9} color="#8C4658" />

          {/* Rim Light */}
          <spotLight
            position={[0, 5.5, -3.5]}
            intensity={3.4}
            color="#E2C38C"
            angle={0.6}
            penumbra={0.8}
          />

          {/* Background Elements */}
          <FestiveBalloons />
          <FairyLights />
          <FloatingPetals />
          <FloatingDust isCinematicActive={stage === 'opening' || stage === 'revealed'} />

          {/* 3D Unwrapping Luxury Gift Box */}
          <UnwrappingBox3D
            stage={stage}
            onClick={handleUnwrap}
            isHovered={isHovered}
          />
        </Canvas>
      </div>

      {/* Cinematic Vignette */}
      <div className="cinematic-vignette absolute inset-0 pointer-events-none" />

      {/* Radial Glow Highlight */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 50% 42%, rgba(212, 175, 119, 0.14) 0%, transparent 60%)',
        }}
      />

      {/* Editorial Content Overlay */}
      <div className="relative z-10 flex h-full w-full flex-col justify-between p-6 sm:p-10 pointer-events-none max-w-5xl mx-auto">
        {/* Top Header Badge */}
        <div className="flex items-center justify-between pt-2">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#D4AF77]/30 bg-[#140E13]/60 px-3.5 py-1.5 text-xs text-[#D4AF77] backdrop-blur-md">
            <Gift className="h-3.5 w-3.5" />
            <span>Scene 3 • Gift Unwrapping</span>
          </div>

          <p className="text-[11px] text-neutral-400 font-mono tracking-wider">
            {stage === 'idle' && 'READY TO UNWRAP'}
            {stage === 'untying' && 'UNTYING RIBBON...'}
            {stage === 'opening' && 'OPENING BOX...'}
            {stage === 'revealed' && 'SURPRISE REVEALED'}
          </p>
        </div>

        {/* Middle Clear Gap for 3D Box Visibility */}
        <div className="flex-1 pointer-events-none" />

        {/* Bottom Interactive Prompt & Story Text */}
        <div className="flex flex-col items-center text-center pb-3 sm:pb-6">
          <div className="pointer-events-auto rounded-3xl border border-white/10 bg-[#160D15]/65 backdrop-blur-xl px-6 sm:px-12 py-5 sm:py-7 shadow-2xl max-w-2xl w-full flex flex-col items-center">
            {stage === 'idle' ? (
              <>
                <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-normal text-[#FFF5E6] tracking-wide mb-2 text-glow">
                  Untie the Ribbon, {recipientName}
                </h2>
                <p className="text-xs sm:text-sm text-[#E8B4B8] font-light max-w-md mb-6 leading-relaxed">
                  Inside this keepsake lies a world of cherished wishes prepared with deepest love.
                </p>

                <button
                  onClick={handleUnwrap}
                  onMouseEnter={() => setIsHovered(true)}
                  onMouseLeave={() => setIsHovered(false)}
                  aria-label="Untie ribbon and open box"
                  className="group relative flex items-center gap-3 rounded-full border border-[#D4AF77]/80 bg-gradient-to-r from-[#D4AF77]/25 via-[#E2C38C]/35 to-[#D4AF77]/25 px-8 sm:px-10 py-3.5 sm:py-4 text-sm sm:text-base font-medium text-[#FFF5E6] backdrop-blur-md transition-all duration-300 hover:scale-105 active:scale-95 glow-champagne cursor-pointer shadow-lg hover:border-[#D4AF77]"
                >
                  <Sparkles className="h-4 w-4 text-[#D4AF77] transition-transform duration-500 group-hover:rotate-45" />
                  <span className="tracking-wide">Untie & Open</span>
                  <ArrowRight className="h-4 w-4 text-[#D4AF77] transition-transform duration-300 group-hover:translate-x-1" />
                </button>
              </>
            ) : stage === 'untying' || stage === 'opening' ? (
              <div className="py-3 flex flex-col items-center gap-3">
                <Sparkles className="h-6 w-6 text-[#D4AF77] animate-spin" style={{ animationDuration: '4s' }} />
                <p className="font-serif text-xl sm:text-2xl text-[#FFF5E6] italic">
                  Unwrapping your surprise...
                </p>
              </div>
            ) : (
              <>
                <div className="inline-flex items-center gap-2 text-amber-200 text-xs tracking-widest uppercase mb-1">
                  <Heart className="h-3.5 w-3.5 text-rose-400 fill-rose-400" />
                  <span>The Gift of Celebration</span>
                </div>

                <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-normal text-[#FFF5E6] tracking-wide mb-2 text-glow">
                  Happy Birthday, {recipientName}!
                </h2>

                <p className="text-xs sm:text-sm text-neutral-300 font-light max-w-md mb-6 leading-relaxed">
                  Now that your surprise has awakened, let us illuminate the celebration with your birthday cake.
                </p>

                <button
                  onClick={nextScene}
                  aria-label="Proceed to birthday cake"
                  className="group relative flex items-center gap-3 rounded-full border border-[#D4AF77]/80 bg-gradient-to-r from-[#D4AF77]/30 via-[#E2C38C]/40 to-[#D4AF77]/30 px-8 sm:px-10 py-3.5 sm:py-4 text-sm sm:text-base font-medium text-[#FFF5E6] backdrop-blur-md transition-all duration-300 hover:scale-105 active:scale-95 glow-champagne cursor-pointer shadow-lg hover:border-[#D4AF77]"
                >
                  <Sparkles className="h-4 w-4 text-[#D4AF77]" />
                  <span className="tracking-wide">Light the Birthday Cake</span>
                  <ArrowRight className="h-4 w-4 text-[#D4AF77] transition-transform duration-300 group-hover:translate-x-1" />
                </button>
              </>
            )}
          </div>

          <p className="mt-4 font-cursive text-base sm:text-lg text-[#D4AF77]/80">
            A celebration as radiant as your heart ♡
          </p>
        </div>
      </div>
    </div>
  );
}
