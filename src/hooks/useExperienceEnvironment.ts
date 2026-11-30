'use client';

import { useEffect } from 'react';
import { useSceneStore } from '@/stores/useSceneStore';
import { checkWebGLSupport } from '@/utils';

export function useExperienceEnvironment() {
  const setHasWebGL = useSceneStore((state) => state.setHasWebGL);
  const setIsMobile = useSceneStore((state) => state.setIsMobile);
  const setReducedMotion = useSceneStore((state) => state.setReducedMotion);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    // WebGL Check
    const webglSupported = checkWebGLSupport();
    setHasWebGL(webglSupported);

    // Mobile Check
    const checkMobile = () => {
      const isMobileQuery = window.matchMedia('(max-width: 768px)').matches;
      const hasTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
      setIsMobile(isMobileQuery || hasTouch);
    };
    checkMobile();

    // Reduced Motion Preference
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(motionQuery.matches);

    const handleMotionChange = (e: MediaQueryListEvent) => {
      setReducedMotion(e.matches);
    };

    const handleResize = () => {
      checkMobile();
    };

    motionQuery.addEventListener('change', handleMotionChange);
    window.addEventListener('resize', handleResize);

    return () => {
      motionQuery.removeEventListener('change', handleMotionChange);
      window.removeEventListener('resize', handleResize);
    };
  }, [setHasWebGL, setIsMobile, setReducedMotion]);
}
