'use client';

import React, { useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment } from '@react-three/drei';
import * as THREE from 'three';
import { LuxuryGiftBox } from '@/components/3d/LuxuryGiftBox';
import {
  FloatingDust,
  FloatingPetals,
  FestiveBalloons,
  FairyLights,
} from '@/components/3d/CinematicEnvironment';
import { birthdayConfig } from '@/config/birthday.config';
import { useSceneStore } from '@/stores/useSceneStore';
import { audioManager } from '@/audio/audioManager';
import { playCelestialChime } from '@/audio/soundEffects';
import { Sparkles, ArrowRight, FastForward } from 'lucide-react';

function CameraRig({ isTransitioning }: { isTransitioning: boolean }) {
  const targetZ = useRef(5.2);

  useFrame((state, delta) => {
    if (isTransitioning) {
      targetZ.current = THREE.MathUtils.damp(targetZ.current, 3.4, 2.5, delta);
      state.camera.position.z = targetZ.current;
      state.camera.position.y = THREE.MathUtils.damp(state.camera.position.y, 0.35, 2.5, delta);
    } else {
      const time = state.clock.getElapsedTime();
      state.camera.position.x = Math.sin(time * 0.35) * 0.06;
      state.camera.position.y = 0.35 + Math.cos(time * 0.4) * 0.04;
    }
  });

  return null;
}

export default function EntranceScene() {
  const nextScene = useSceneStore((state) => state.nextScene);
  const isMuted = useSceneStore((state) => state.isMuted);
  const reducedMotion = useSceneStore((state) => state.reducedMotion);
  const hasWebGL = useSceneStore((state) => state.hasWebGL);
  const isMobile = useSceneStore((state) => state.isMobile);

  const [isTransitioning, setIsTransitioning] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  // GSAP animation targets
  const containerRef = useRef<HTMLDivElement>(null);
  const introRef = useRef<HTMLParagraphElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const line1Ref = useRef<HTMLParagraphElement>(null);
  const line2Ref = useRef<HTMLParagraphElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const footerRef = useRef<HTMLParagraphElement>(null);
  const skipRef = useRef<HTMLButtonElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);

  const { messages } = birthdayConfig;

  useGSAP(
    () => {
      if (reducedMotion) {
        gsap.set(
          [
            introRef.current,
            headingRef.current,
            line1Ref.current,
            line2Ref.current,
            buttonRef.current,
            footerRef.current,
          ],
          { opacity: 1, y: 0 }
        );
        return;
      }

      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      // 0–1s: Fade in from pure darkness
      tl.to(overlayRef.current, {
        opacity: 0,
        duration: 1.2,
        ease: 'power2.inOut',
      });

      // 1–2s: Editorial introduction
      tl.fromTo(
        introRef.current,
        { opacity: 0, y: 12, letterSpacing: '0.4em' },
        { opacity: 0.9, y: 0, letterSpacing: '0.28em', duration: 1.0 },
        '-=0.3'
      );

      // 2–3s: Main Title with subtle focus
      tl.fromTo(
        headingRef.current,
        { opacity: 0, y: 20, filter: 'blur(6px)' },
        { opacity: 1, y: 0, filter: 'blur(0px)', duration: 1.2 },
        '-=0.4'
      );

      // 3–4s: Emotional subtext
      tl.fromTo(
        [line1Ref.current, line2Ref.current],
        { opacity: 0, y: 10 },
        { opacity: 1, y: 0, stagger: 0.2, duration: 0.9 },
        '-=0.4'
      );

      // 4–5s: Floating CTA Button
      tl.fromTo(
        buttonRef.current,
        { opacity: 0, scale: 0.92, y: 12 },
        { opacity: 1, scale: 1, y: 0, duration: 0.9, ease: 'back.out(1.4)' },
        '-=0.3'
      );

      tl.fromTo(footerRef.current, { opacity: 0 }, { opacity: 0.7, duration: 1.0 }, '-=0.5');
      tl.fromTo(skipRef.current, { opacity: 0 }, { opacity: 0.5, duration: 0.8 }, '-=0.6');
    },
    { scope: containerRef, dependencies: [reducedMotion] }
  );

  const handleOpenSurprise = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isTransitioning) return;
    setIsTransitioning(true);

    playCelestialChime(0.85);

    if (!isMuted) {
      audioManager.playMusic();
    }

    if (reducedMotion) {
      nextScene();
      return;
    }

    const tl = gsap.timeline({
      onComplete: () => {
        nextScene();
      },
    });

    tl.to(
      [
        introRef.current,
        headingRef.current,
        line1Ref.current,
        line2Ref.current,
        buttonRef.current,
        footerRef.current,
        skipRef.current,
      ],
      {
        opacity: 0,
        y: -12,
        duration: 0.6,
        stagger: 0.04,
        ease: 'power2.in',
      }
    );

    tl.to(
      overlayRef.current,
      {
        opacity: 1,
        duration: 0.8,
        ease: 'power2.inOut',
      },
      '-=0.2'
    );
  };

  const handleSkip = (e: React.MouseEvent) => {
    e.stopPropagation();
    nextScene();
  };

  return (
    <div
      ref={containerRef}
      className="relative h-screen w-screen overflow-hidden bg-[#110B10] select-none text-[#FFF5E6]"
      style={{ minHeight: '100dvh' }}
    >
      {/* 3D Canvas Photorealistic Scene */}
      {hasWebGL ? (
        <div className="absolute inset-0 h-full w-full pointer-events-auto">
          <Canvas
            shadows
            camera={{ position: [0, 0.35, 5.2], fov: isMobile ? 50 : 38 }}
            gl={{
              antialias: true,
              powerPreference: 'high-performance',
              alpha: false,
            }}
            dpr={[1, isMobile ? 1.5 : 2]}
          >
            <color attach="background" args={['#110B10']} />

            {/* Studio Environment HDR Reflection Map for Realistic Specular Sheen */}
            <Environment preset="city" environmentIntensity={0.65} />

            {/* Studio Key Light: Warm Champagne Sunlight */}
            <directionalLight
              position={[4.5, 6, 3.5]}
              intensity={2.2}
              color="#FFF4DC"
              castShadow
              shadow-mapSize={[1024, 1024]}
              shadow-bias={-0.0001}
            />

            {/* Fill Light: Soft Rose Diffuse */}
            <directionalLight
              position={[-4.5, 2.5, -1.5]}
              intensity={0.9}
              color="#8C4658"
            />

            {/* Back Rim Light: Golden Halo Silhouette */}
            <spotLight
              position={[0, 5.5, -3.5]}
              intensity={3.2}
              color="#E2C38C"
              angle={0.6}
              penumbra={0.8}
            />

            {/* Environment Accents */}
            <FestiveBalloons />
            <FairyLights />
            <FloatingPetals />
            <FloatingDust isCinematicActive={isTransitioning} />

            {/* Central PBR Luxury Gift Box */}
            <LuxuryGiftBox isHovered={isHovered} />

            {/* Smooth Breathing Camera */}
            <CameraRig isTransitioning={isTransitioning} />
          </Canvas>
        </div>
      ) : (
        <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-b from-[#140E13] via-[#22161F] to-[#140E13]">
          <div className="h-44 w-44 rounded-3xl border border-[#D4AF77]/30 bg-[#3A1C28]/60 glow-champagne flex items-center justify-center">
            <Sparkles className="h-14 w-14 text-[#D4AF77] animate-pulse" />
          </div>
        </div>
      )}

      {/* Cinematic Vignette & Ambient Radial Lighting */}
      <div className="cinematic-vignette absolute inset-0 pointer-events-none" />

      {/* Luxury Radial Backlight Beam on Gift Box */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 50% 42%, rgba(212, 175, 119, 0.12) 0%, transparent 58%)',
        }}
      />

      {/* HTML Editorial Overlay */}
      <div className="relative z-10 flex h-full w-full flex-col justify-between p-6 sm:p-10 pointer-events-none max-w-5xl mx-auto">
        {/* Top Header Row */}
        <div className="flex items-center justify-between pt-2">
          <p
            ref={introRef}
            className="text-[10px] sm:text-xs uppercase tracking-[0.28em] text-[#D4AF77] font-medium opacity-0"
          >
            {messages.entranceIntro}
          </p>

          <button
            ref={skipRef}
            onClick={handleSkip}
            aria-label="Skip to gift opening"
            className="pointer-events-auto flex items-center gap-1.5 text-[11px] text-neutral-400 hover:text-[#FFF5E6] transition-colors opacity-0 py-1 px-3 rounded-full hover:bg-white/5 cursor-pointer"
          >
            <span>Skip intro</span>
            <FastForward className="h-3 w-3" />
          </button>
        </div>

        {/* Clear negative space showing the 3D Gift Box floating in the upper-mid center */}
        <div className="flex-1 pointer-events-none" />

        {/* Bottom Hero & Call to Action with Glassmorphism Card */}
        <div className="flex flex-col items-center text-center pb-3 sm:pb-6">
          <div className="pointer-events-auto rounded-3xl border border-white/10 bg-[#160D15]/60 backdrop-blur-xl px-6 sm:px-12 py-5 sm:py-7 shadow-2xl max-w-2xl w-full flex flex-col items-center">
            {/* Main Editorial Heading */}
            <h1
              ref={headingRef}
              className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal text-[#FFF5E6] tracking-wide mb-2 sm:mb-3 text-glow opacity-0 leading-tight"
            >
              {messages.entranceHeading}
            </h1>

            {/* Poetic Supporting Message */}
            <div className="mb-5 sm:mb-6 space-y-0.5">
              <p
                ref={line1Ref}
                className="text-xs sm:text-sm text-[#E8B4B8] font-light tracking-wide opacity-0"
              >
                {messages.entranceSupportingLine1}
              </p>
              <p
                ref={line2Ref}
                className="text-xs sm:text-sm text-neutral-300 font-light tracking-wide opacity-0"
              >
                {messages.entranceSupportingLine2}
              </p>
            </div>

            {/* Primary Action Button */}
            <button
              ref={buttonRef}
              onClick={handleOpenSurprise}
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
              aria-label="Open your surprise gift"
              className="group relative flex items-center gap-3 rounded-full border border-[#D4AF77]/80 bg-gradient-to-r from-[#D4AF77]/25 via-[#E2C38C]/30 to-[#D4AF77]/25 px-8 sm:px-10 py-3.5 sm:py-4 text-sm sm:text-base font-medium text-[#FFF5E6] backdrop-blur-md transition-all duration-300 hover:scale-105 active:scale-95 glow-champagne opacity-0 cursor-pointer shadow-lg hover:border-[#D4AF77]"
            >
              <Sparkles className="h-4 w-4 text-[#D4AF77] transition-transform duration-500 group-hover:rotate-45" />
              <span className="tracking-wide font-medium">{messages.entranceButtonText}</span>
              <ArrowRight className="h-4 w-4 text-[#D4AF77] transition-transform duration-300 group-hover:translate-x-1" />
            </button>
          </div>

          {/* Delicate Footer */}
          <p
            ref={footerRef}
            className="mt-4 font-cursive text-base sm:text-lg text-[#D4AF77]/80 opacity-0"
          >
            {messages.entranceFooter}
          </p>
        </div>
      </div>

      {/* Dark overlay for cinema fade-in/fade-out */}
      <div
        ref={overlayRef}
        className="absolute inset-0 bg-[#110B10] pointer-events-none z-30 opacity-100"
      />
    </div>
  );
}
