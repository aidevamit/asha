'use client';

import React, { useEffect, useState } from 'react';
import { useSceneStore } from '@/stores/useSceneStore';
import { birthdayConfig } from '@/config/birthday.config';
import { playCelestialChime } from '@/audio/soundEffects';
import { Sparkles, ArrowRight, Heart } from 'lucide-react';

export default function LoadingScene() {
  const [progress, setProgress] = useState(15);
  const startExperience = useSceneStore((state) => state.startExperience);
  const setAssetsLoadedRatio = useSceneStore((state) => state.setAssetsLoadedRatio);
  const recipientName = birthdayConfig.recipient.name;

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setAssetsLoadedRatio(1);
          return 100;
        }
        const next = prev + 25;
        setAssetsLoadedRatio(Math.min(1, next / 100));
        return Math.min(100, next);
      });
    }, 180);

    return () => clearInterval(timer);
  }, [setAssetsLoadedRatio]);

  const handleStart = (e: React.MouseEvent) => {
    e.stopPropagation();
    playCelestialChime(0.75);
    startExperience();
  };

  return (
    <div
      className="relative h-screen w-screen overflow-hidden bg-[#110B10] select-none text-[#FFF5E6] flex flex-col items-center justify-center p-6 text-center"
      style={{ minHeight: '100dvh' }}
    >
      {/* Cinematic Vignette */}
      <div className="cinematic-vignette absolute inset-0 pointer-events-none" />

      {/* Atmospheric Ambient Glows */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 50% 45%, rgba(212, 175, 119, 0.15) 0%, transparent 65%)',
        }}
      />
      <div className="absolute top-1/4 -left-20 w-80 h-80 rounded-full bg-[#E8B4B8]/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 -right-20 w-80 h-80 rounded-full bg-[#D4AF77]/5 blur-3xl pointer-events-none" />

      {/* Main Glassmorphic Showcase Box */}
      <div className="relative z-10 max-w-lg w-full rounded-3xl border border-white/10 bg-[#160D15]/80 backdrop-blur-2xl p-8 sm:p-12 shadow-[0_25px_60px_rgba(0,0,0,0.85)] flex flex-col items-center">
        {/* Animated Sacred Emblem */}
        <div className="relative mb-6">
          <div className="absolute -inset-3 rounded-full bg-[#D4AF77]/25 blur-lg animate-pulse" />
          <div className="relative h-20 w-20 rounded-full border border-[#D4AF77]/50 bg-gradient-to-br from-[#2D1B26] to-[#140B12] flex items-center justify-center text-[#D4AF77] shadow-xl">
            <Heart className="h-8 w-8 fill-[#D4AF77]/40 text-[#D4AF77] animate-pulse" />
          </div>
        </div>

        {/* Top Tracking Subtitle */}
        <p className="text-[11px] sm:text-xs uppercase tracking-[0.3em] text-[#D4AF77] font-medium mb-3">
          A Celebration for {recipientName}
        </p>

        {/* Editorial Heading */}
        <h1 className="font-serif text-3xl sm:text-4xl font-normal text-[#FFF5E6] tracking-wide mb-3 text-glow leading-tight">
          Preparing Your Surprise
        </h1>

        <p className="text-xs sm:text-sm text-[#E8B4B8] font-light max-w-sm mb-8 leading-relaxed">
          Assembling high-definition 3D atmospheres, memory keepsakes, and musical soundscapes...
        </p>

        {/* Glowing Progress Track */}
        <div className="w-full max-w-xs h-2 overflow-hidden rounded-full bg-white/10 mb-4 p-[1px] border border-white/5">
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#D4AF77] via-[#FFF5E6] to-[#E8B4B8] transition-all duration-300 ease-out shadow-[0_0_15px_rgba(212,175,119,0.5)]"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Status or Begin Button */}
        <div className="min-h-[48px] flex items-center justify-center">
          {progress === 100 ? (
            <button
              onClick={handleStart}
              aria-label="Begin Experience"
              className="group relative flex items-center gap-2.5 rounded-full border border-[#D4AF77]/80 bg-gradient-to-r from-[#D4AF77]/30 via-[#E2C38C]/40 to-[#D4AF77]/30 px-9 py-3.5 text-sm sm:text-base font-medium text-[#FFF5E6] backdrop-blur-md transition-all duration-300 hover:scale-105 active:scale-95 glow-champagne cursor-pointer shadow-lg hover:border-[#D4AF77]"
            >
              <Sparkles className="h-4 w-4 text-[#D4AF77] transition-transform duration-500 group-hover:rotate-45" />
              <span className="tracking-wide">Begin Experience</span>
              <ArrowRight className="h-4 w-4 text-[#D4AF77] transition-transform duration-300 group-hover:translate-x-1" />
            </button>
          ) : (
            <span className="font-mono text-xs text-neutral-400 tracking-wider">
              {progress}% COMPLETED
            </span>
          )}
        </div>
      </div>

      {/* Delicate Bottom Blessing */}
      <p className="relative z-10 mt-6 font-cursive text-base sm:text-lg text-[#D4AF77]/75">
        Designed with love and magic ♡
      </p>
    </div>
  );
}
