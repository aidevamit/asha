'use client';

import React, { useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';

interface BurstParticle {
  origin: [number, number, number];
  velocity: [number, number, number];
  color: string;
  size: number;
}

function generateFireworksData(count: number): [Float32Array, BurstParticle[]] {
  const positions = new Float32Array(count * 3);
  const data: BurstParticle[] = [];

  const burstCenters: [number, number, number][] = [
    [-2.2, 1.8, -1.0],
    [2.4, 2.2, -1.5],
    [0.0, 2.8, -0.5],
    [-1.5, 3.2, -2.0],
    [1.8, 1.4, -2.0],
  ];

  const colors = ['#D4AF77', '#FF7597', '#F3E5AB', '#FFE082', '#FFFFFF', '#FFB6C1'];

  let seed = 7711;
  for (let i = 0; i < count; i++) {
    const center = burstCenters[i % burstCenters.length];
    seed = (seed * 16807) % 2147483647;
    const theta = ((seed - 1) / 2147483646) * Math.PI * 2;
    seed = (seed * 16807) % 2147483647;
    const phi = ((seed - 1) / 2147483646) * Math.PI;
    seed = (seed * 16807) % 2147483647;
    const speed = 0.8 + ((seed - 1) / 2147483646) * 1.6;

    positions[i * 3] = center[0];
    positions[i * 3 + 1] = center[1];
    positions[i * 3 + 2] = center[2];

    data.push({
      origin: [...center],
      velocity: [
        Math.sin(phi) * Math.cos(theta) * speed,
        Math.cos(phi) * speed,
        Math.sin(phi) * Math.sin(theta) * speed,
      ],
      color: colors[i % colors.length],
      size: 0.05 + Math.random() * 0.04,
    });
  }

  return [positions, data];
}

const [INITIAL_FIREWORKS_POS, FIREWORKS_PARTICLES] = generateFireworksData(350);

export function GrandFireworks3D() {
  const pointsRef = useRef<THREE.Points>(null);
  const burstTimes = useRef<Float32Array>(new Float32Array(350));

  useFrame((state, delta) => {
    if (!pointsRef.current) return;
    const positions = pointsRef.current.geometry.attributes.position.array as Float32Array;

    for (let i = 0; i < 350; i++) {
      const idx = i * 3;
      const p = FIREWORKS_PARTICLES[i];

      burstTimes.current[i] += delta * 0.9;
      const t = burstTimes.current[i];

      if (t > 2.4) {
        // Reset particle to origin
        burstTimes.current[i] = 0;
        positions[idx] = p.origin[0];
        positions[idx + 1] = p.origin[1];
        positions[idx + 2] = p.origin[2];
      } else {
        // Explode outward with gentle gravity pull
        positions[idx] = p.origin[0] + p.velocity[0] * t;
        positions[idx + 1] = p.origin[1] + p.velocity[1] * t - (0.5 * 1.8 * t * t);
        positions[idx + 2] = p.origin[2] + p.velocity[2] * t;
      }
    }

    pointsRef.current.geometry.attributes.position.needsUpdate = true;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[INITIAL_FIREWORKS_POS, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.065}
        color="#FFF4DC"
        transparent
        opacity={0.88}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}
