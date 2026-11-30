'use client';

import React, { useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';

interface LuxuryCake3DProps {
  isCandleLit: boolean;
  isHovered?: boolean;
}

interface SmokeItem {
  yOffset: number;
  speed: number;
  drift: number;
  phase: number;
}

function generateSmokeData(count: number): [Float32Array, SmokeItem[]] {
  const pos = new Float32Array(count * 3);
  let seed = 444;
  const list: SmokeItem[] = [];

  for (let i = 0; i < count; i++) {
    seed = (seed * 16807) % 2147483647;
    const r1 = (seed - 1) / 2147483646;
    seed = (seed * 16807) % 2147483647;
    const r2 = (seed - 1) / 2147483646;
    seed = (seed * 16807) % 2147483647;
    const r3 = (seed - 1) / 2147483646;

    list.push({
      yOffset: i * 0.05,
      speed: 0.3 + r1 * 0.4,
      drift: (r2 - 0.5) * 0.2,
      phase: r3 * Math.PI * 2,
    });
  }
  return [pos, list];
}

const [STATIC_SMOKE_POSITIONS, STATIC_SMOKE_DATA] = generateSmokeData(35);

export function LuxuryCake3D({ isCandleLit, isHovered = false }: LuxuryCake3DProps) {
  const rootGroup = useRef<THREE.Group>(null);
  const flameOuterRef = useRef<THREE.Mesh>(null);
  const flameInnerRef = useRef<THREE.Mesh>(null);
  const candleLightRef = useRef<THREE.PointLight>(null);
  const smokePointsRef = useRef<THREE.Points>(null);

  useFrame((state, delta) => {
    if (!rootGroup.current) return;
    const time = state.clock.getElapsedTime();

    // Subtle gentle turntable rotation with responsive parallax
    const hoverLift = isHovered ? 0.06 : 0;
    rootGroup.current.position.y = -0.15 + Math.sin(time * 1.3) * 0.03 + hoverLift;
    rootGroup.current.rotation.y += delta * 0.18 + (state.pointer.x * 0.08 * delta);

    // Candle flame dynamic flicker & dancing
    if (isCandleLit) {
      const flicker1 = Math.sin(time * 24) * 0.06 + Math.cos(time * 38) * 0.04;
      const flicker2 = Math.cos(time * 18) * 0.05;

      if (flameOuterRef.current) {
        flameOuterRef.current.scale.set(
          1 + flicker1 * 0.8,
          1 + Math.sin(time * 16) * 0.12,
          1 + flicker2 * 0.8
        );
        flameOuterRef.current.position.x = Math.sin(time * 12) * 0.015;
      }
      if (flameInnerRef.current) {
        flameInnerRef.current.scale.set(
          1 + flicker2 * 0.5,
          1 + Math.cos(time * 14) * 0.1,
          1 + flicker1 * 0.5
        );
      }
      if (candleLightRef.current) {
        candleLightRef.current.intensity = 2.4 + Math.sin(time * 22) * 0.5 + Math.cos(time * 35) * 0.3;
      }
    } else {
      // Smoke wisps gently rising when flame is blown out
      if (smokePointsRef.current) {
        const positions = smokePointsRef.current.geometry.attributes.position.array as Float32Array;
        STATIC_SMOKE_DATA.forEach((d, i) => {
          const idx = i * 3;
          positions[idx + 1] += d.speed * delta * 0.6;
          positions[idx] = Math.sin(time * 1.5 + d.phase) * d.drift * (positions[idx + 1] * 0.8);
          positions[idx + 2] = Math.cos(time * 1.5 + d.phase) * d.drift * (positions[idx + 1] * 0.8);

          if (positions[idx + 1] > 1.8) {
            positions[idx + 1] = 0;
          }
        });
        smokePointsRef.current.geometry.attributes.position.needsUpdate = true;
      }
    }
  });

  return (
    <group ref={rootGroup} position={[0, -0.15, 0]}>
      {/* 1. Ornate Ceramic/Marble Pedestal Cake Stand */}
      <group position={[0, -0.72, 0]}>
        {/* Base Rim */}
        <mesh receiveShadow>
          <cylinderGeometry args={[1.25, 1.35, 0.08, 48]} />
          <meshPhysicalMaterial
            color="#FFF6EB"
            roughness={0.2}
            metalness={0.15}
            clearcoat={0.6}
          />
        </mesh>
        {/* Fluted Stem */}
        <mesh position={[0, 0.16, 0]}>
          <cylinderGeometry args={[0.26, 0.42, 0.28, 32]} />
          <meshPhysicalMaterial color="#FFF6EB" roughness={0.25} metalness={0.2} />
        </mesh>
        {/* Top Platter */}
        <mesh position={[0, 0.32, 0]} receiveShadow>
          <cylinderGeometry args={[1.52, 1.48, 0.06, 48]} />
          <meshPhysicalMaterial
            color="#FFF6EB"
            roughness={0.18}
            metalness={0.2}
            clearcoat={0.8}
          />
        </mesh>
        {/* Platter Gold Scalloped Edge */}
        <mesh position={[0, 0.32, 0]}>
          <torusGeometry args={[1.51, 0.02, 16, 64]} />
          <meshStandardMaterial color="#D4AF77" metalness={0.9} roughness={0.2} />
        </mesh>
      </group>

      {/* 2. Bottom Tier: Velvet Vanilla & Berry Sponge */}
      <group position={[0, -0.15, 0]}>
        <mesh castShadow receiveShadow>
          <cylinderGeometry args={[1.26, 1.26, 0.58, 48]} />
          <meshPhysicalMaterial
            color="#FFF4E6"
            roughness={0.42}
            metalness={0.05}
            clearcoat={0.15}
          />
        </mesh>
        {/* Gold Leaf Flakes on Lower Tier */}
        <mesh position={[0, 0, 0]}>
          <cylinderGeometry args={[1.265, 1.265, 0.12, 48]} />
          <meshStandardMaterial
            color="#D4AF77"
            roughness={0.22}
            metalness={0.85}
            transparent
            opacity={0.85}
          />
        </mesh>
        {/* Cream Pearls Border around Base */}
        {Array.from({ length: 24 }).map((_, i) => {
          const angle = (i / 24) * Math.PI * 2;
          return (
            <mesh
              key={i}
              position={[Math.cos(angle) * 1.25, -0.26, Math.sin(angle) * 1.25]}
            >
              <sphereGeometry args={[0.045, 16, 16]} />
              <meshStandardMaterial color="#FFF9F0" roughness={0.3} metalness={0.2} />
            </mesh>
          );
        })}
      </group>

      {/* 3. Top Tier: Rose-Tinted Strawberry Ganache */}
      <group position={[0, 0.35, 0]}>
        <mesh castShadow receiveShadow>
          <cylinderGeometry args={[0.88, 0.88, 0.52, 48]} />
          <meshPhysicalMaterial
            color="#F7D7DC"
            roughness={0.35}
            metalness={0.08}
            clearcoat={0.3}
          />
        </mesh>
        {/* Draped Gold Ribbon around Top Tier */}
        <mesh position={[0, -0.14, 0]}>
          <cylinderGeometry args={[0.89, 0.89, 0.05, 48]} />
          <meshStandardMaterial color="#D4AF77" metalness={0.9} roughness={0.18} />
        </mesh>
        {/* Decorative Piping Drops on Top Edge */}
        {Array.from({ length: 18 }).map((_, i) => {
          const angle = (i / 18) * Math.PI * 2;
          return (
            <mesh
              key={i}
              position={[Math.cos(angle) * 0.86, 0.26, Math.sin(angle) * 0.86]}
            >
              <sphereGeometry args={[0.04, 16, 16]} />
              <meshStandardMaterial color="#FFF6EB" roughness={0.25} />
            </mesh>
          );
        })}
      </group>

      {/* 4. Elegant Birthday Candle */}
      <group position={[0, 0.62, 0]}>
        <mesh position={[0, 0.32, 0]} castShadow>
          <cylinderGeometry args={[0.05, 0.05, 0.64, 24]} />
          <meshPhysicalMaterial
            color="#FFF4DC"
            roughness={0.3}
            metalness={0.25}
            clearcoat={0.8}
          />
        </mesh>
        <mesh position={[0, 0.32, 0]}>
          <cylinderGeometry args={[0.052, 0.052, 0.65, 12, 1, true]} />
          <meshStandardMaterial
            color="#D4AF77"
            metalness={0.88}
            roughness={0.2}
            wireframe
          />
        </mesh>
        <mesh position={[0, 0.66, 0]}>
          <cylinderGeometry args={[0.008, 0.008, 0.06, 12]} />
          <meshStandardMaterial color="#332211" roughness={0.9} />
        </mesh>

        {/* Dynamic Candle Flame */}
        {isCandleLit ? (
          <group position={[0, 0.74, 0]}>
            <mesh ref={flameOuterRef}>
              <sphereGeometry args={[0.065, 24, 24]} />
              <meshBasicMaterial color="#FF9020" transparent opacity={0.88} />
            </mesh>
            <mesh ref={flameInnerRef} position={[0, -0.015, 0]}>
              <sphereGeometry args={[0.038, 16, 16]} />
              <meshBasicMaterial color="#FFFFF2" />
            </mesh>
            <pointLight
              ref={candleLightRef}
              color="#FFAF40"
              intensity={2.8}
              distance={4.5}
              decay={2}
            />
          </group>
        ) : (
          <group position={[0, 0.68, 0]}>
            <points ref={smokePointsRef}>
              <bufferGeometry>
                <bufferAttribute
                  attach="attributes-position"
                  args={[STATIC_SMOKE_POSITIONS, 3]}
                />
              </bufferGeometry>
              <pointsMaterial
                size={0.06}
                color="#D0C4C8"
                transparent
                opacity={0.45}
                depthWrite={false}
              />
            </points>
          </group>
        )}
      </group>

      {/* 5. Ambient Base Shadow on Pedestal */}
      <mesh position={[0, -0.73, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <circleGeometry args={[1.4, 32]} />
        <meshBasicMaterial color="#000000" transparent opacity={0.55} depthWrite={false} />
      </mesh>
    </group>
  );
}
