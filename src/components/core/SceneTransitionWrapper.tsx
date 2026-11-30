'use client';

import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useSceneStore } from '@/stores/useSceneStore';

interface SceneTransitionWrapperProps {
  sceneKey: string;
  children: React.ReactNode;
}

export function SceneTransitionWrapper({ sceneKey, children }: SceneTransitionWrapperProps) {
  const reducedMotion = useSceneStore((state) => state.reducedMotion);
  const setTransitionState = useSceneStore((state) => state.setTransitionState);

  return (
    <AnimatePresence
      mode="wait"
      onExitComplete={() => {
        setTransitionState('entering');
      }}
    >
      <motion.div
        key={sceneKey}
        initial={{ opacity: 0, scale: reducedMotion ? 1 : 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: reducedMotion ? 1 : 1.02 }}
        transition={{
          duration: reducedMotion ? 0.2 : 0.6,
          ease: [0.22, 1, 0.36, 1], // cinematic cubic bezier
        }}
        onAnimationComplete={() => {
          setTransitionState('active');
        }}
        className="relative h-full w-full overflow-hidden"
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}
