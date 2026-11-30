'use client';

import React, { useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';

/**
 * Organic, gently floating champagne gold & blush pink balloons placed in natural studio depth.
 */
const BALLOONS_CONFIG = [
  { pos: [-3.8, 1.8, -3.2], color: '#E8B4B8', scale: 0.75, speed: 0.8, offset: 0.2 },
  { pos: [-4.6, 0.4, -4.5], color: '#D4AF77', scale: 0.9, speed: 0.6, offset: 1.5 },
  { pos: [3.9, 1.9, -3.4], color: '#D4AF77', scale: 0.8, speed: 0.75, offset: 0.9 },
  { pos: [4.7, 0.2, -4.2], color: '#E8B4B8', scale: 0.85, speed: 0.65, offset: 2.1 },
  { pos: [3.2, 3.1, -5.0], color: '#FFF2D6', scale: 0.7, speed: 0.5, offset: 3.0 },
  { pos: [-3.3, 3.0, -4.8], color: '#FFF2D6', scale: 0.72, speed: 0.55, offset: 2.6 },
];

export function FestiveBalloons() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!groupRef.current) return;
    const time = state.clock.getElapsedTime();

    groupRef.current.children.forEach((child, i) => {
      const b = BALLOONS_CONFIG[i];
      if (!b) return;
      child.position.y = b.pos[1] + Math.sin(time * b.speed + b.offset) * 0.12;
      child.rotation.z = Math.sin(time * 0.5 + b.offset) * 0.05;
    });
  });

  return (
    <group ref={groupRef}>
      {BALLOONS_CONFIG.map((b, i) => (
        <group key={i} position={b.pos as [number, number, number]} scale={b.scale}>
          {/* Pearlescent balloon body with soft anisotropic specular reflection */}
          <mesh castShadow receiveShadow>
            <sphereGeometry args={[1.0, 36, 36]} />
            <meshPhysicalMaterial
              color={b.color}
              roughness={0.18}
              metalness={0.45}
              clearcoat={0.9}
              clearcoatRoughness={0.12}
            />
          </mesh>
          {/* Balloon neck */}
          <mesh position={[0, -1.02, 0]}>
            <coneGeometry args={[0.08, 0.12, 16]} />
            <meshStandardMaterial color={b.color} roughness={0.3} metalness={0.3} />
          </mesh>
          {/* Subtle silk string */}
          <line>
            <bufferGeometry>
              <bufferAttribute
                attach="attributes-position"
                args={[new Float32Array([0, -1.05, 0, 0, -3.2, 0]), 3]}
              />
            </bufferGeometry>
            <lineBasicMaterial color="#E8CFA2" transparent opacity={0.25} />
          </line>
        </group>
      ))}
    </group>
  );
}

/**
 * High-aesthetic floating golden stardust and bokeh particles.
 */
function generateStardust(count: number): [Float32Array, Float32Array, Float32Array] {
  const pos = new Float32Array(count * 3);
  const ph = new Float32Array(count);
  const sp = new Float32Array(count);

  let current = 333;
  for (let i = 0; i < count; i++) {
    current = (current * 16807) % 2147483647;
    const r1 = (current - 1) / 2147483646;
    current = (current * 16807) % 2147483647;
    const r2 = (current - 1) / 2147483646;
    current = (current * 16807) % 2147483647;
    const r3 = (current - 1) / 2147483646;

    pos[i * 3] = (r1 - 0.5) * 11;
    pos[i * 3 + 1] = (r2 - 0.5) * 8;
    pos[i * 3 + 2] = (r3 - 0.5) * 7;

    ph[i] = r1 * Math.PI * 2;
    sp[i] = 0.15 + r2 * 0.35;
  }
  return [pos, ph, sp];
}

const STATIC_STARDUST = generateStardust(120);

export function FloatingDust({ isCinematicActive = false }: { isCinematicActive?: boolean }) {
  const pointsRef = useRef<THREE.Points>(null);
  const [positions, phases, speeds] = STATIC_STARDUST;

  useFrame((state, delta) => {
    if (!pointsRef.current) return;
    const time = state.clock.getElapsedTime();
    const posAttr = pointsRef.current.geometry.attributes.position;
    const arr = posAttr.array as Float32Array;
    const mult = isCinematicActive ? 2.5 : 1.0;

    for (let i = 0; i < 120; i++) {
      const idx = i * 3;
      arr[idx + 1] += speeds[i] * delta * 0.3 * mult;
      arr[idx] += Math.sin(time * 0.4 + phases[i]) * 0.0015 * mult;

      if (arr[idx + 1] > 4.2) {
        arr[idx + 1] = -3.8;
      }
    }
    posAttr.needsUpdate = true;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.045}
        color="#F0D6A7"
        transparent
        opacity={isCinematicActive ? 0.95 : 0.65}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}

/**
 * Soft floating rose petals with natural fluttering rotation.
 */
interface PetalData {
  initPos: [number, number, number];
  rotSpeed: [number, number, number];
  fallSpeed: number;
}

function generatePetals(count: number): PetalData[] {
  let current = 555;
  const list: PetalData[] = [];
  for (let i = 0; i < count; i++) {
    current = (current * 16807) % 2147483647;
    const r1 = (current - 1) / 2147483646;
    current = (current * 16807) % 2147483647;
    const r2 = (current - 1) / 2147483646;
    current = (current * 16807) % 2147483647;
    const r3 = (current - 1) / 2147483646;

    list.push({
      initPos: [(r1 - 0.5) * 10, (r2 - 0.5) * 7 + 1, (r3 - 0.5) * 6],
      rotSpeed: [(r1 - 0.5) * 1.2, (r2 - 0.5) * 1.4, (r3 - 0.5) * 0.8],
      fallSpeed: 0.18 + r1 * 0.22,
    });
  }
  return list;
}

const STATIC_PETALS = generatePetals(18);

export function FloatingPetals() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    const time = state.clock.getElapsedTime();

    groupRef.current.children.forEach((child, i) => {
      const p = STATIC_PETALS[i];
      if (!p) return;
      child.position.y -= p.fallSpeed * delta * 0.6;
      child.position.x += Math.sin(time * 0.6 + i) * 0.003;

      child.rotation.x += p.rotSpeed[0] * delta;
      child.rotation.y += p.rotSpeed[1] * delta;
      child.rotation.z += p.rotSpeed[2] * delta;

      if (child.position.y < -3.5) {
        child.position.y = 3.8;
      }
    });
  });

  return (
    <group ref={groupRef}>
      {STATIC_PETALS.map((p, i) => (
        <mesh key={i} position={p.initPos} scale={0.09}>
          <sphereGeometry args={[1.0, 12, 12]} />
          <meshStandardMaterial
            color="#9C3B53"
            roughness={0.6}
            metalness={0.05}
            transparent
            opacity={0.7}
          />
        </mesh>
      ))}
    </group>
  );
}

/**
 * Hanging warm fairy lights illuminating background depths.
 */
const LIGHT_POSITIONS: [number, number, number][] = [
  [-4.2, 2.8, -2.8],
  [-2.8, 2.5, -2.5],
  [-1.4, 2.9, -2.9],
  [0.0, 2.6, -2.7],
  [1.4, 3.0, -2.8],
  [2.8, 2.5, -2.5],
  [4.2, 2.9, -2.8],
];

export function FairyLights() {
  return (
    <group>
      {LIGHT_POSITIONS.map((pos, i) => (
        <group key={i} position={pos}>
          <mesh>
            <sphereGeometry args={[0.04, 16, 16]} />
            <meshBasicMaterial color="#FFF5DB" />
          </mesh>
          <pointLight color="#FFE3A8" intensity={0.45} distance={3.0} />
        </group>
      ))}
    </group>
  );
}
