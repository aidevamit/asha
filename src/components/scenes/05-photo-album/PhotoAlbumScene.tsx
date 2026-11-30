'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'motion/react';
import { useSceneStore } from '@/stores/useSceneStore';
import { birthdayConfig } from '@/config/birthday.config';
import { playPageTurnSound } from '@/audio/pageSound';
import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  MapPin,
  Calendar,
  ArrowRight,
} from 'lucide-react';

export default function PhotoAlbumScene() {
  const [currentPage, setCurrentPage] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const nextScene = useSceneStore((state) => state.nextScene);
  const photos = birthdayConfig.media.album;
  const recipientName = birthdayConfig.recipient.name;

  const handleNextPage = () => {
    if (currentPage < photos.length - 1) {
      setDirection(1);
      playPageTurnSound(0.6);
      setCurrentPage((prev) => prev + 1);
    }
  };

  const handlePrevPage = () => {
    if (currentPage > 0) {
      setDirection(-1);
      playPageTurnSound(0.6);
      setCurrentPage((prev) => prev - 1);
    }
  };

  const currentPhoto = photos[currentPage];

  return (
    <div
      className="relative h-screen w-screen overflow-hidden bg-[#110B10] select-none text-[#FFF5E6]"
      style={{ minHeight: '100dvh' }}
    >
      {/* Cinematic Vignette */}
      <div className="cinematic-vignette absolute inset-0 pointer-events-none" />

      {/* Ambient Warm Golden Spotlight on Album */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 50% 48%, rgba(212, 175, 119, 0.12) 0%, transparent 65%)',
        }}
      />

      <div className="absolute top-10 left-10 pointer-events-none w-72 h-72 rounded-full bg-[#E8B4B8]/5 blur-3xl animate-pulse" />
      <div className="absolute bottom-10 right-10 pointer-events-none w-80 h-80 rounded-full bg-[#D4AF77]/5 blur-3xl animate-pulse" />

      {/* Layout Grid */}
      <div className="relative z-10 flex h-full w-full flex-col justify-between p-4 sm:p-6 max-w-5xl mx-auto">
        {/* Header Bar */}
        <div className="flex items-center justify-between pt-2">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#D4AF77]/30 bg-[#140E13]/60 px-3.5 py-1.5 text-xs text-[#D4AF77] backdrop-blur-md">
            <BookOpen className="h-3.5 w-3.5" />
            <span>Scene 5 • Memory Keepsake Album</span>
          </div>

          <div className="flex items-center gap-2 font-mono text-[11px] text-neutral-400">
            <span>MEMORIES FOR {recipientName.toUpperCase()}</span>
          </div>
        </div>

        {/* Center Physical Leather-Bound Memory Album */}
        <div className="flex-1 flex items-center justify-center my-2 px-2">
          <div className="relative w-full max-w-2xl h-[480px] sm:h-[520px] rounded-2xl sm:rounded-3xl p-3 sm:p-4 bg-gradient-to-br from-[#2D1A25] via-[#1D1018] to-[#12080F] border border-[#D4AF77]/40 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.85)] flex flex-col justify-between">
            {/* Album Spine Details */}
            <div className="absolute left-2.5 top-0 bottom-0 w-2 rounded bg-gradient-to-b from-[#D4AF77]/40 via-[#F3E5AB]/60 to-[#D4AF77]/40 pointer-events-none opacity-80" />
            <div className="absolute left-6 top-0 bottom-0 w-[1px] bg-white/10 pointer-events-none" />

            {/* Inner Parchment Page with Animated Page-Turn */}
            <div className="relative flex-1 rounded-xl sm:rounded-2xl bg-[#F8F5EE] text-[#1E141C] p-3 sm:p-5 ml-3 sm:ml-5 overflow-hidden flex flex-col justify-between shadow-inner">
              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={currentPhoto?.id || currentPage}
                  custom={direction}
                  initial={{
                    opacity: 0,
                    rotateY: direction > 0 ? 18 : -18,
                    x: direction > 0 ? 35 : -35,
                  }}
                  animate={{ opacity: 1, rotateY: 0, x: 0 }}
                  exit={{
                    opacity: 0,
                    rotateY: direction > 0 ? -18 : 18,
                    x: direction > 0 ? -35 : 35,
                  }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="flex-1 flex flex-col justify-between h-full"
                >
                  {/* Decorative Washi Tape Corner */}
                  <div
                    className="absolute -top-2 left-8 w-20 h-5 -rotate-6 shadow-sm border border-black/5 z-20 pointer-events-none"
                    style={{ background: 'rgba(212, 175, 119, 0.45)' }}
                  />

                  {/* Top Header Location & Date */}
                  <div className="flex items-center justify-between text-xs font-serif text-neutral-600 border-b border-neutral-300/60 pb-1.5 mb-2">
                    <span className="flex items-center gap-1.5 font-medium tracking-wide">
                      <MapPin className="h-3.5 w-3.5 text-[#8C4658]" />
                      {currentPhoto?.location}
                    </span>
                    <span className="flex items-center gap-1.5 font-sans text-[11px] text-neutral-500">
                      <Calendar className="h-3 w-3" />
                      {currentPhoto?.date}
                    </span>
                  </div>

                  {/* Crystal-Clear Image Polaroid Frame */}
                  <div className="relative flex-1 w-full rounded-xl overflow-hidden bg-black/5 border border-black/10 shadow-sm flex items-center justify-center">
                    {currentPhoto?.src ? (
                      <div className="relative w-full h-full">
                        <Image
                          src={currentPhoto.src}
                          alt={currentPhoto.caption || 'Memory photo'}
                          fill
                          priority
                          className="object-contain p-1 rounded-xl"
                          sizes="(max-width: 768px) 100vw, 650px"
                        />
                      </div>
                    ) : (
                      <div className="text-center text-neutral-400">
                        <Sparkles className="h-8 w-8 mx-auto mb-2 text-[#D4AF77]" />
                        <p className="text-xs">No image loaded</p>
                      </div>
                    )}
                  </div>

                  {/* Caption & Handwritten Note */}
                  <div className="mt-2.5 pt-1.5 border-t border-neutral-300/50 flex flex-col items-center text-center">
                    <p className="font-serif text-sm sm:text-base font-normal text-[#1E141C] italic">
                      &ldquo;{currentPhoto?.caption}&rdquo;
                    </p>
                    <div className="w-full flex items-center justify-between mt-1 text-[11px]">
                      <span className="font-cursive text-sm text-[#8C4658]">
                        A memory etched with love ♡
                      </span>
                      <span className="font-mono text-neutral-400">
                        {currentPage + 1} / {photos.length}
                      </span>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Bottom Pagination & Advance Controls */}
        <div className="flex flex-col items-center gap-2.5 pb-2">
          {photos.length > 1 && (
            <div className="flex items-center gap-4">
              <button
                onClick={handlePrevPage}
                disabled={currentPage === 0}
                aria-label="Previous Memory"
                className="group flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full border border-white/15 bg-[#160D15]/80 text-[#FFF5E6] backdrop-blur-md transition-all hover:border-[#D4AF77] hover:bg-[#D4AF77]/20 disabled:opacity-30 disabled:pointer-events-none cursor-pointer"
              >
                <ChevronLeft className="h-5 w-5 transition-transform group-hover:-translate-x-0.5" />
              </button>

              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-white/10 bg-[#160D15]/60 backdrop-blur-md">
                {photos.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => {
                      setDirection(i > currentPage ? 1 : -1);
                      playPageTurnSound(0.5);
                      setCurrentPage(i);
                    }}
                    aria-label={`Jump to page ${i + 1}`}
                    className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                      currentPage === i
                        ? 'w-5 bg-[#D4AF77]'
                        : 'w-2 bg-white/20 hover:bg-white/40'
                    }`}
                  />
                ))}
              </div>

              <button
                onClick={handleNextPage}
                disabled={currentPage === photos.length - 1}
                aria-label="Next Memory"
                className="group flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full border border-white/15 bg-[#160D15]/80 text-[#FFF5E6] backdrop-blur-md transition-all hover:border-[#D4AF77] hover:bg-[#D4AF77]/20 disabled:opacity-30 disabled:pointer-events-none cursor-pointer"
              >
                <ChevronRight className="h-5 w-5 transition-transform group-hover:translate-x-0.5" />
              </button>
            </div>
          )}

          {/* Advance to Next Scene */}
          <button
            onClick={nextScene}
            aria-label="Proceed to personal messages"
            className="group relative flex items-center gap-2 rounded-full border border-[#D4AF77]/80 bg-gradient-to-r from-[#D4AF77]/25 via-[#E2C38C]/35 to-[#D4AF77]/25 px-7 py-3 text-xs sm:text-sm font-medium text-[#FFF5E6] backdrop-blur-md transition-all duration-300 hover:scale-105 active:scale-95 glow-champagne cursor-pointer shadow-lg hover:border-[#D4AF77]"
          >
            <Sparkles className="h-4 w-4 text-[#D4AF77]" />
            <span className="tracking-wide">Read Heartfelt Birthday Messages</span>
            <ArrowRight className="h-4 w-4 text-[#D4AF77] transition-transform duration-300 group-hover:translate-x-1" />
          </button>
        </div>
      </div>
    </div>
  );
}
