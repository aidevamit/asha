'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useSceneStore } from '@/stores/useSceneStore';
import { birthdayConfig } from '@/config/birthday.config';
import { playCelestialChime } from '@/audio/soundEffects';
import {
  MessageSquareHeart,
  Sparkles,
  ArrowRight,
  Heart,
  Quote,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';

export default function VideoMessageScene() {
  const [activeTab, setActiveTab] = useState(0);
  const nextScene = useSceneStore((state) => state.nextScene);
  const recipientName = birthdayConfig.recipient.name;
  const senderName = birthdayConfig.sender.name;
  const birthdayWishes = birthdayConfig.messages.birthdayWishes;

  const handleNextWish = () => {
    playCelestialChime(0.5);
    setActiveTab((prev) => (prev + 1) % birthdayWishes.length);
  };

  const handlePrevWish = () => {
    playCelestialChime(0.5);
    setActiveTab((prev) => (prev - 1 + birthdayWishes.length) % birthdayWishes.length);
  };

  return (
    <div
      className="relative h-screen w-screen overflow-hidden bg-[#110B10] select-none text-[#FFF5E6]"
      style={{ minHeight: '100dvh' }}
    >
      {/* Cinematic Vignette */}
      <div className="cinematic-vignette absolute inset-0 pointer-events-none" />

      {/* Atmospheric Ambient Glows */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 50% 45%, rgba(212, 175, 119, 0.12) 0%, transparent 65%)',
        }}
      />
      <div className="absolute top-1/4 -left-20 w-80 h-80 rounded-full bg-[#E8B4B8]/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 -right-20 w-80 h-80 rounded-full bg-[#D4AF77]/5 blur-3xl pointer-events-none" />

      {/* Main Container */}
      <div className="relative z-10 flex h-full w-full flex-col justify-between p-4 sm:p-8 max-w-4xl mx-auto">
        {/* Header Bar */}
        <div className="flex items-center justify-between pt-2">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#D4AF77]/30 bg-[#140E13]/60 px-3.5 py-1.5 text-xs text-[#D4AF77] backdrop-blur-md">
            <MessageSquareHeart className="h-3.5 w-3.5" />
            <span>Scene 6 • Heartfelt Birthday Messages</span>
          </div>

          <div className="flex items-center gap-2 font-mono text-[11px] text-neutral-400">
            <span>DEDICATED TO {recipientName.toUpperCase()}</span>
          </div>
        </div>

        {/* Center Editorial Glass Card with Sliding Text Wishes */}
        <div className="flex-1 flex items-center justify-center my-4 px-2">
          <div className="relative w-full max-w-2xl rounded-3xl border border-white/10 bg-[#160D15]/75 backdrop-blur-2xl p-6 sm:p-10 shadow-[0_20px_50px_rgba(0,0,0,0.8)] flex flex-col justify-between min-h-[360px] sm:min-h-[420px]">
            {/* Top Quote Icon & Subtitle */}
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div className="flex items-center gap-2">
                <Quote className="h-6 w-6 text-[#D4AF77]/70" />
                <span className="font-serif text-sm sm:text-base text-[#E8B4B8] tracking-wide">
                  Words from the Heart
                </span>
              </div>

              <div className="flex items-center gap-1.5 font-mono text-xs text-[#D4AF77]">
                <span>{activeTab + 1}</span>
                <span className="text-neutral-500">/</span>
                <span className="text-neutral-500">{birthdayWishes.length}</span>
              </div>
            </div>

            {/* Dynamic Animated Text Wish */}
            <div className="flex-1 flex items-center justify-center py-6 sm:py-8 px-2 text-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, y: 15, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -15, scale: 0.98 }}
                  transition={{ duration: 0.45, ease: 'easeOut' }}
                  className="flex flex-col items-center"
                >
                  <div className="mb-4 h-10 w-10 rounded-full border border-[#D4AF77]/30 bg-[#D4AF77]/10 flex items-center justify-center text-[#D4AF77]">
                    <Heart className="h-5 w-5 fill-[#D4AF77]/40 text-[#D4AF77]" />
                  </div>

                  <p className="font-serif text-xl sm:text-2xl md:text-3xl font-light text-[#FFF5E6] leading-relaxed tracking-wide max-w-xl text-glow">
                    &ldquo;{birthdayWishes[activeTab]}&rdquo;
                  </p>

                  <p className="mt-5 font-cursive text-lg sm:text-xl text-[#D4AF77]/90">
                    Always with you, {senderName}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Bottom Card Controls */}
            <div className="flex items-center justify-between border-t border-white/10 pt-4">
              <button
                onClick={handlePrevWish}
                aria-label="Previous wish"
                className="group flex items-center gap-1.5 text-xs text-neutral-300 hover:text-[#FFF5E6] transition-colors cursor-pointer py-1.5 px-3 rounded-full hover:bg-white/5"
              >
                <ChevronLeft className="h-4 w-4 transition-transform group-hover:-translate-x-0.5 text-[#D4AF77]" />
                <span className="hidden sm:inline">Previous Message</span>
              </button>

              {/* Dots */}
              <div className="flex items-center gap-1.5">
                {birthdayWishes.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => {
                      playCelestialChime(0.5);
                      setActiveTab(i);
                    }}
                    aria-label={`Jump to message ${i + 1}`}
                    className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                      activeTab === i
                        ? 'w-6 bg-[#D4AF77]'
                        : 'w-2 bg-white/20 hover:bg-white/40'
                    }`}
                  />
                ))}
              </div>

              <button
                onClick={handleNextWish}
                aria-label="Next wish"
                className="group flex items-center gap-1.5 text-xs text-neutral-300 hover:text-[#FFF5E6] transition-colors cursor-pointer py-1.5 px-3 rounded-full hover:bg-white/5"
              >
                <span className="hidden sm:inline">Next Message</span>
                <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 text-[#D4AF77]" />
              </button>
            </div>
          </div>
        </div>

        {/* Footer & Next Scene Button */}
        <div className="flex flex-col items-center gap-3 pb-3 sm:pb-6">
          <button
            onClick={nextScene}
            aria-label="Read Secret Handwritten Letter"
            className="group relative flex items-center gap-2.5 rounded-full border border-[#D4AF77]/80 bg-gradient-to-r from-[#D4AF77]/25 via-[#E2C38C]/35 to-[#D4AF77]/25 px-8 sm:px-10 py-3.5 sm:py-4 text-xs sm:text-sm font-medium text-[#FFF5E6] backdrop-blur-md transition-all duration-300 hover:scale-105 active:scale-95 glow-champagne cursor-pointer shadow-lg hover:border-[#D4AF77]"
          >
            <Sparkles className="h-4 w-4 text-[#D4AF77]" />
            <span className="tracking-wide">Read Secret Handwritten Letter</span>
            <ArrowRight className="h-4 w-4 text-[#D4AF77] transition-transform duration-300 group-hover:translate-x-1" />
          </button>

          <p className="font-cursive text-base sm:text-lg text-[#D4AF77]/80">
            Every line written with warmth and admiration ♡
          </p>
        </div>
      </div>
    </div>
  );
}
