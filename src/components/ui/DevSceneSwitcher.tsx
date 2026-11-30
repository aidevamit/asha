'use client';

import React, { useState } from 'react';
import { useSceneStore } from '@/stores/useSceneStore';
import { SCENE_SEQUENCE } from '@/config/birthday.config';
import { SceneId } from '@/types';
import { Layers, ChevronDown, ChevronUp, SkipBack, SkipForward, RotateCcw } from 'lucide-react';

export function DevSceneSwitcher() {
  const [collapsed, setCollapsed] = useState(true);
  const currentScene = useSceneStore((state) => state.currentScene);
  const goToScene = useSceneStore((state) => state.goToScene);
  const nextScene = useSceneStore((state) => state.nextScene);
  const prevScene = useSceneStore((state) => state.prevScene);
  const restartExperience = useSceneStore((state) => state.restartExperience);

  return (
    <div className="fixed bottom-4 left-4 z-50 font-sans text-xs select-none">
      <div className="rounded-xl border border-[#D4AF77]/30 bg-[#140E13]/90 backdrop-blur-md shadow-2xl p-2.5 text-white max-w-xs transition-all">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-1.5 font-medium text-[#FFF5E6]">
            <Layers className="h-3.5 w-3.5 text-[#D4AF77]" />
            <span>Dev Navigator</span>
          </div>

          <div className="flex items-center gap-1">
            <button
              onClick={(e) => {
                e.stopPropagation();
                prevScene();
              }}
              title="Previous Scene"
              className="p-1 rounded hover:bg-white/10 text-neutral-400 hover:text-white cursor-pointer"
            >
              <SkipBack className="h-3 w-3" />
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                nextScene();
              }}
              title="Next Scene"
              className="p-1 rounded hover:bg-white/10 text-neutral-400 hover:text-white cursor-pointer"
            >
              <SkipForward className="h-3 w-3" />
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                restartExperience();
              }}
              title="Restart"
              className="p-1 rounded hover:bg-white/10 text-neutral-400 hover:text-white cursor-pointer"
            >
              <RotateCcw className="h-3 w-3" />
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                setCollapsed(!collapsed);
              }}
              className="p-1 rounded hover:bg-white/10 text-neutral-400 hover:text-white ml-1 cursor-pointer"
            >
              {collapsed ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
            </button>
          </div>
        </div>

        {!collapsed && (
          <div className="mt-3 space-y-1 border-t border-white/10 pt-2">
            {SCENE_SEQUENCE.map((scene) => {
              const isActive = currentScene === scene.id;
              return (
                <button
                  key={scene.id}
                  onClick={(e) => {
                    e.stopPropagation();
                    goToScene(scene.id as SceneId);
                  }}
                  className={`w-full text-left px-2 py-1 rounded text-[11px] flex items-center justify-between transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#D4AF77]/25 text-[#FFF5E6] font-semibold border border-[#D4AF77]/40'
                      : 'text-neutral-400 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <span className="truncate">
                    {scene.index + 1}. {scene.title}
                  </span>
                  {scene.is3D && (
                    <span className="text-[9px] px-1 rounded bg-white/10 text-amber-200 ml-1">
                      3D
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
