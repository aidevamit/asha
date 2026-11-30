'use client';

import React from 'react';
import { ExperienceProvider } from '@/components/core/ExperienceProvider';
import { SceneController } from '@/components/core/SceneController';

export function ExperienceContainer() {
  return (
    <ExperienceProvider>
      <main className="relative h-screen w-screen overflow-hidden bg-[#110B10]">
        {/* Dynamic active scene renderer */}
        <SceneController />
      </main>
    </ExperienceProvider>
  );
}
