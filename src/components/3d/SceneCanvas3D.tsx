'use client';

import React from 'react';
import { Canvas } from '@react-three/fiber';
import { useSceneStore } from '@/stores/useSceneStore';

interface SceneCanvas3DProps {
  children: React.ReactNode;
  fallbackNotice?: string;
}

export function SceneCanvas3D({ children, fallbackNotice }: SceneCanvas3DProps) {
  const hasWebGL = useSceneStore((state) => state.hasWebGL);

  if (!hasWebGL) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center text-neutral-400">
        <p className="max-w-md text-sm">
          {fallbackNotice || '3D acceleration is unavailable on this device. Displaying standard visual mode.'}
        </p>
      </div>
    );
  }

  return (
    <div className="absolute inset-0 h-full w-full pointer-events-auto">
      <Canvas
        camera={{ position: [0, 0, 5], fov: 45 }}
        gl={{
          antialias: true,
          powerPreference: 'high-performance',
          alpha: true,
        }}
        dpr={[1, 2]} // Support high-density displays gracefully
      >
        {children}
      </Canvas>
    </div>
  );
}
