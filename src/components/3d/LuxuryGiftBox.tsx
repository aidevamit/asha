'use client';

import React, { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';

interface LuxuryGiftBoxProps {
  isHovered?: boolean;
}

/**
 * Creates high-res procedural paper texture with micro-embossed luxury grain.
 */
function createLuxuryPaperTexture(): THREE.CanvasTexture {
  const size = 1024;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    // Rich deep obsidian plum / velvet base
    const grad = ctx.createLinearGradient(0, 0, size, size);
    grad.addColorStop(0, '#1E121C');
    grad.addColorStop(0.5, '#170E16');
    grad.addColorStop(1, '#251522');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);

    // Micro noise texture
    const imgData = ctx.getImageData(0, 0, size, size);
    const data = imgData.data;
    let seed = 1234;
    for (let i = 0; i < data.length; i += 4) {
      seed = (seed * 16807) % 2147483647;
      const noise = ((seed - 1) / 2147483646 - 0.5) * 16;
      data[i] = Math.min(255, Math.max(0, data[i] + noise));
      data[i + 1] = Math.min(255, Math.max(0, data[i + 1] + noise * 0.8));
      data[i + 2] = Math.min(255, Math.max(0, data[i + 2] + noise));
    }
    ctx.putImageData(imgData, 0, 0);

    // Subtle metallic stippling
    ctx.fillStyle = 'rgba(212, 175, 119, 0.08)';
    for (let i = 0; i < 500; i++) {
      seed = (seed * 16807) % 2147483647;
      const x = ((seed - 1) / 2147483646) * size;
      seed = (seed * 16807) % 2147483647;
      const y = ((seed - 1) / 2147483646) * size;
      ctx.fillRect(x, y, 1.5, 1.5);
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(2, 2);
  return texture;
}

/**
 * Creates silky satin ribbon texture with shimmering gold thread reflections.
 */
function createSatinRibbonTexture(): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    const grad = ctx.createLinearGradient(0, 0, size, 0);
    grad.addColorStop(0.0, '#C29853');
    grad.addColorStop(0.2, '#E2C38C');
    grad.addColorStop(0.48, '#FFF2D6');
    grad.addColorStop(0.52, '#FFFFFF');
    grad.addColorStop(0.56, '#FFF2D6');
    grad.addColorStop(0.8, '#E2C38C');
    grad.addColorStop(1.0, '#C29853');

    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);

    // Fine satin weave lines
    ctx.fillStyle = 'rgba(255, 255, 255, 0.12)';
    for (let x = 0; x < size; x += 3) {
      ctx.fillRect(x, 0, 1, size);
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  return texture;
}

export function LuxuryGiftBox({ isHovered = false }: LuxuryGiftBoxProps) {
  const groupRef = useRef<THREE.Group>(null);
  const targetRotation = useRef({ x: 0.22, y: -0.45 });

  const { paperTex, ribbonTex } = useMemo(() => {
    if (typeof window === 'undefined') return { paperTex: null, ribbonTex: null };
    return {
      paperTex: createLuxuryPaperTexture(),
      ribbonTex: createSatinRibbonTexture(),
    };
  }, []);

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    const time = state.clock.getElapsedTime();

    // Elegant breathing motion
    const hoverOffset = isHovered ? 0.08 : 0;
    groupRef.current.position.y = 0.28 + Math.sin(time * 1.4) * 0.04 + hoverOffset;

    // Interactive pointer parallax
    targetRotation.current.y = -0.42 + (state.pointer.x * 0.28) + Math.sin(time * 0.4) * 0.05;
    targetRotation.current.x = 0.24 + (-state.pointer.y * 0.18);

    groupRef.current.rotation.y = THREE.MathUtils.damp(
      groupRef.current.rotation.y,
      targetRotation.current.y,
      3.5,
      delta
    );
    groupRef.current.rotation.x = THREE.MathUtils.damp(
      groupRef.current.rotation.x,
      targetRotation.current.x,
      3.5,
      delta
    );
  });

  return (
    <group ref={groupRef} position={[0, 0.28, 0]} rotation={[0.24, -0.42, 0]}>
      {/* 1. Main Gift Box Container with Velvet PBR */}
      <mesh position={[0, 0, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.35, 1.1, 1.35]} />
        <meshPhysicalMaterial
          map={paperTex || undefined}
          color="#1A0F18"
          roughness={0.52}
          metalness={0.08}
          clearcoat={0.15}
          clearcoatRoughness={0.3}
        />
      </mesh>

      {/* 2. Precision Box Lid */}
      <mesh position={[0, 0.58, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.42, 0.26, 1.42]} />
        <meshPhysicalMaterial
          map={paperTex || undefined}
          color="#22121F"
          roughness={0.48}
          metalness={0.1}
          clearcoat={0.2}
          clearcoatRoughness={0.25}
        />
      </mesh>

      {/* 3. Gold Bevel Trim between Lid & Base */}
      <mesh position={[0, 0.46, 0]}>
        <boxGeometry args={[1.43, 0.025, 1.43]} />
        <meshStandardMaterial
          color="#D4AF77"
          roughness={0.2}
          metalness={0.92}
        />
      </mesh>

      {/* 4. Cross Satin Ribbon on Box Body */}
      <mesh position={[0, 0, 0]} castShadow>
        <boxGeometry args={[0.22, 1.11, 1.37]} />
        <meshPhysicalMaterial
          map={ribbonTex || undefined}
          color="#F2DCB3"
          roughness={0.25}
          metalness={0.75}
          clearcoat={0.8}
          clearcoatRoughness={0.2}
        />
      </mesh>
      <mesh position={[0, 0, 0]} castShadow>
        <boxGeometry args={[1.37, 1.11, 0.22]} />
        <meshPhysicalMaterial
          map={ribbonTex || undefined}
          color="#F2DCB3"
          roughness={0.25}
          metalness={0.75}
          clearcoat={0.8}
          clearcoatRoughness={0.2}
        />
      </mesh>

      {/* 5. Cross Satin Ribbon on Box Lid */}
      <mesh position={[0, 0.585, 0]} castShadow>
        <boxGeometry args={[0.225, 0.275, 1.44]} />
        <meshPhysicalMaterial
          map={ribbonTex || undefined}
          color="#FBF0D8"
          roughness={0.22}
          metalness={0.78}
          clearcoat={0.85}
          clearcoatRoughness={0.15}
        />
      </mesh>
      <mesh position={[0, 0.585, 0]} castShadow>
        <boxGeometry args={[1.44, 0.275, 0.225]} />
        <meshPhysicalMaterial
          map={ribbonTex || undefined}
          color="#FBF0D8"
          roughness={0.22}
          metalness={0.78}
          clearcoat={0.85}
          clearcoatRoughness={0.15}
        />
      </mesh>

      {/* 6. Realistic Sculpted Ribbon Bow */}
      <group position={[0, 0.74, 0]}>
        {/* Center Knotted Pearl Brooch */}
        <mesh castShadow>
          <sphereGeometry args={[0.13, 32, 32]} />
          <meshPhysicalMaterial
            color="#FFF4DE"
            roughness={0.18}
            metalness={0.85}
            clearcoat={1.0}
            clearcoatRoughness={0.1}
          />
        </mesh>

        {/* 4 Elegant Arching Ribbon Loops */}
        {[
          { pos: [0.18, 0.1, 0.18], rot: [0.35, 0.78, 0.2] },
          { pos: [-0.18, 0.1, -0.18], rot: [-0.35, -0.78, -0.2] },
          { pos: [-0.18, 0.1, 0.18], rot: [-0.35, 0.78, 0.2] },
          { pos: [0.18, 0.1, -0.18], rot: [0.35, -0.78, -0.2] },
        ].map((loop, i) => (
          <mesh
            key={i}
            position={loop.pos as [number, number, number]}
            rotation={loop.rot as [number, number, number]}
            castShadow
          >
            <torusGeometry args={[0.19, 0.055, 24, 48, Math.PI * 1.85]} />
            <meshPhysicalMaterial
              map={ribbonTex || undefined}
              color="#F5E0BA"
              roughness={0.22}
              metalness={0.75}
              clearcoat={0.9}
              clearcoatRoughness={0.2}
            />
          </mesh>
        ))}

        {/* Delicate Cascading Ribbon Tails */}
        <mesh position={[0.22, -0.12, 0.22]} rotation={[0.45, 0.75, -0.4]} castShadow>
          <planeGeometry args={[0.16, 0.55]} />
          <meshStandardMaterial
            map={ribbonTex || undefined}
            color="#EED6AA"
            roughness={0.3}
            metalness={0.65}
            side={THREE.DoubleSide}
          />
        </mesh>
        <mesh position={[-0.2, -0.12, 0.2]} rotation={[0.45, -0.75, 0.4]} castShadow>
          <planeGeometry args={[0.16, 0.55]} />
          <meshStandardMaterial
            map={ribbonTex || undefined}
            color="#EED6AA"
            roughness={0.3}
            metalness={0.65}
            side={THREE.DoubleSide}
          />
        </mesh>
      </group>

      {/* 7. Realistic Soft Contact Shadow on Platform */}
      <mesh position={[0, -0.58, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <circleGeometry args={[1.2, 48]} />
        <meshBasicMaterial
          color="#000000"
          transparent
          opacity={0.65}
          depthWrite={false}
        />
      </mesh>
    </group>
  );
}
