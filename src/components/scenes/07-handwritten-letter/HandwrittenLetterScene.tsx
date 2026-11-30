'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import confetti from 'canvas-confetti';
import { useSceneStore } from '@/stores/useSceneStore';
import { birthdayConfig } from '@/config/birthday.config';
import { playWaxSealCrack } from '@/audio/waxSound';
import { playCelestialChime } from '@/audio/soundEffects';
import {
  Mail,
  Sparkles,
  ArrowRight,
  Heart,
  Feather,
  Stamp,
  Lock,
} from 'lucide-react';

export default function HandwrittenLetterScene() {
  const [isOpen, setIsOpen] = useState(false);
  const nextScene = useSceneStore((state) => state.nextScene);
  const letter = birthdayConfig.messages.handwrittenLetter;
  const recipientName = birthdayConfig.recipient.name;

  const handleBreakSeal = () => {
    if (isOpen) return;
    playWaxSealCrack(0.7);

    setTimeout(() => {
      setIsOpen(true);
      playCelestialChime(0.65);
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.5 },
        colors: ['#D4AF77', '#8C4658', '#E8B4B8'],
      });
    }, 300);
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
            'radial-gradient(circle at 50% 48%, rgba(212, 175, 119, 0.12) 0%, transparent 65%)',
        }}
      />
      <div className="absolute top-12 left-12 pointer-events-none w-80 h-80 rounded-full bg-[#8C4658]/10 blur-3xl" />
      <div className="absolute bottom-12 right-12 pointer-events-none w-80 h-80 rounded-full bg-[#D4AF77]/10 blur-3xl" />

      {/* Main Container */}
      <div className="relative z-10 flex h-full w-full flex-col justify-between p-4 sm:p-8 max-w-4xl mx-auto overflow-y-auto">
        {/* Top Header Badge */}
        <div className="flex items-center justify-between pt-2">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#D4AF77]/30 bg-[#140E13]/60 px-3.5 py-1.5 text-xs text-[#D4AF77] backdrop-blur-md">
            <Mail className="h-3.5 w-3.5" />
            <span>Scene 7 • Secret Handwritten Letter</span>
          </div>

          <div className="flex items-center gap-2 font-mono text-[11px] text-neutral-400">
            <span>PRIVATE & CONFIDENTIAL</span>
          </div>
        </div>

        {/* Center Parchment Envelope / Letter Area */}
        <div className="flex-1 flex items-center justify-center my-3 sm:my-6 px-2">
          <AnimatePresence mode="wait">
            {!isOpen ? (
              /* Closed Luxury Sealed Envelope */
              <motion.div
                key="envelope"
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.92, y: -20 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="relative w-full max-w-md aspect-[16/11] rounded-3xl p-6 sm:p-8 bg-gradient-to-br from-[#2D1B26] via-[#1E111A] to-[#140B12] border border-[#D4AF77]/40 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.9)] flex flex-col items-center justify-between text-center cursor-pointer group"
                onClick={handleBreakSeal}
              >
                {/* Envelope Flap Accent */}
                <div className="w-full flex items-center justify-between border-b border-[#D4AF77]/20 pb-3">
                  <div className="flex items-center gap-2 text-xs font-serif text-[#D4AF77]/90 tracking-wider">
                    <Feather className="h-4 w-4" />
                    <span>A Letter For {recipientName}</span>
                  </div>
                  <Lock className="h-3.5 w-3.5 text-[#D4AF77]/60" />
                </div>

                {/* Wax Seal Center Button */}
                <div className="relative my-auto flex flex-col items-center py-4">
                  <div className="relative group-hover:scale-110 transition-transform duration-300">
                    {/* Golden Backlight Glow on Seal */}
                    <div className="absolute -inset-2 rounded-full bg-[#D4AF77]/20 blur-md group-hover:bg-[#D4AF77]/40 transition-colors" />

                    {/* Royal Crimson Wax Seal */}
                    <div className="relative h-20 w-20 sm:h-24 sm:w-24 rounded-full bg-gradient-to-br from-[#962638] via-[#751A29] to-[#4F0F1B] border-2 border-[#D4AF77]/60 shadow-[0_10px_25px_rgba(0,0,0,0.6)] flex items-center justify-center text-[#F5E0BA]">
                      <div className="h-16 w-16 sm:h-20 sm:w-20 rounded-full border border-dashed border-[#D4AF77]/40 flex flex-col items-center justify-center">
                        <Stamp className="h-6 w-6 sm:h-7 sm:w-7 text-[#D4AF77] drop-shadow" />
                        <span className="font-serif text-[10px] tracking-widest uppercase mt-0.5 text-[#F3E5AB]">
                          LOVE
                        </span>
                      </div>
                    </div>
                  </div>

                  <p className="mt-4 font-serif text-sm sm:text-base text-[#FFF5E6] font-medium tracking-wide">
                    Tap to Break the Wax Seal
                  </p>
                  <p className="text-xs text-[#E8B4B8] font-light mt-0.5">
                    Written exclusively for your birthday
                  </p>
                </div>

                {/* Envelope Bottom Seal Note */}
                <div className="w-full pt-3 border-t border-white/5 flex items-center justify-center text-xs font-cursive text-[#D4AF77]/80">
                  With eternal fondness ♡
                </div>
              </motion.div>
            ) : (
              /* Unfolded Vintage Parchment Scroll */
              <motion.div
                key="letter"
                initial={{ opacity: 0, scale: 0.94, y: 25 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="relative w-full max-w-2xl rounded-2xl sm:rounded-3xl p-6 sm:p-10 bg-[#FAF7F0] text-[#1E121B] shadow-[0_30px_70px_rgba(0,0,0,0.85)] border border-amber-900/15 overflow-hidden flex flex-col justify-between"
              >
                {/* Vintage Watermark Foil Emblem */}
                <div className="absolute top-6 right-6 flex items-center gap-2 opacity-85 pointer-events-none">
                  <div className="h-10 w-10 rounded-full bg-gradient-to-br from-[#8C4658] to-[#591B2C] border border-[#D4AF77] shadow flex items-center justify-center text-amber-100">
                    <Heart className="h-4 w-4 fill-amber-100/70" />
                  </div>
                </div>

                {/* Parchment Edge Vintage Gradients */}
                <div className="absolute inset-x-0 top-0 h-3 bg-gradient-to-b from-amber-900/10 to-transparent pointer-events-none" />
                <div className="absolute inset-x-0 bottom-0 h-3 bg-gradient-to-t from-amber-900/10 to-transparent pointer-events-none" />

                {/* Salutation */}
                <div className="border-b border-amber-900/15 pb-4 mb-5">
                  <p className="font-serif text-2xl sm:text-3xl font-medium text-[#2A1521] tracking-wide">
                    {letter.salutation}
                  </p>
                  <p className="text-xs font-sans text-neutral-500 mt-0.5 tracking-wider uppercase">
                    A heartfelt birthday dedication
                  </p>
                </div>

                {/* Body Paragraphs */}
                <div className="space-y-4 font-serif text-sm sm:text-base md:text-lg leading-relaxed text-[#351D2A] font-light">
                  {letter.paragraphs.map((p, idx) => (
                    <p key={idx} className="indent-4">
                      {p}
                    </p>
                  ))}
                </div>

                {/* Closing and Signature */}
                <div className="mt-8 pt-5 border-t border-amber-900/15 flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4">
                  <div>
                    {letter.postScript && (
                      <p className="font-serif text-xs sm:text-sm italic text-neutral-600 max-w-sm">
                        {letter.postScript}
                      </p>
                    )}
                  </div>

                  <div className="text-right self-end sm:self-auto">
                    <p className="font-serif text-xs sm:text-sm italic text-neutral-600">
                      {letter.closing}
                    </p>
                    <p className="font-cursive text-2xl sm:text-3xl text-[#8C4658] mt-1 font-normal">
                      {letter.signature}
                    </p>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Footer & Next Scene Button */}
        <div className="flex flex-col items-center gap-3 pb-3 sm:pb-6">
          {isOpen ? (
            <button
              onClick={nextScene}
              aria-label="Proceed to grand fireworks finale"
              className="group relative flex items-center gap-2.5 rounded-full border border-[#D4AF77]/80 bg-gradient-to-r from-[#D4AF77]/25 via-[#E2C38C]/35 to-[#D4AF77]/25 px-8 sm:px-10 py-3.5 sm:py-4 text-xs sm:text-sm font-medium text-[#FFF5E6] backdrop-blur-md transition-all duration-300 hover:scale-105 active:scale-95 glow-champagne cursor-pointer shadow-lg hover:border-[#D4AF77]"
            >
              <Sparkles className="h-4 w-4 text-[#D4AF77]" />
              <span className="tracking-wide">Launch Grand Fireworks Finale</span>
              <ArrowRight className="h-4 w-4 text-[#D4AF77] transition-transform duration-300 group-hover:translate-x-1" />
            </button>
          ) : (
            <p className="font-cursive text-base sm:text-lg text-[#D4AF77]/80">
              A secret message sealed in vintage wax ♡
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
