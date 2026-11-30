'use client';

import React, { useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';

interface UnwrappingBox3DProps {
  stage: 'idle' | 'untying' | 'opening' | 'revealed';
  onClick: () => void;
  isHovered: boolean;
}

export function UnwrappingBox3D({ stage, onClick, isHovered }: UnwrappingBox3DProps) {
  const rootRef = useRef<THREE.Group>(null);
  const lidRef = useRef<THREE.Group>(null);
  const bowRef = useRef<THREE.Group>(null);
  const ribbonXRef = useRef<THREE.Mesh>(null);
  const ribbonZRef = useRef<THREE.Mesh>(null);
  const auraLightRef = useRef<THREE.PointLight>(null);
  const floatingWishRef = useRef<THREE.Group>(null);

  // Smooth animation interpolation targets
  const anim = useRef({
    lidY: 0.62,
    lidRotX: 0,
    lidRotZ: 0,
    bowScale: 1,
    ribbonScale: 1,
    boxRotY: -0.35,
    auraIntensity: 0,
    crystalY: 0.2,
    crystalRot: 0,
  });

  useFrame((state, delta) => {
    if (!rootRef.current) return;
    const time = state.clock.getElapsedTime();

    // Stage-driven physics and transform animations
    if (stage === 'idle') {
      const hoverLift = isHovered ? 0.08 : 0;
      rootRef.current.position.y = 0.22 + Math.sin(time * 1.5) * 0.04 + hoverLift;
      anim.current.boxRotY = -0.38 + (state.pointer.x * 0.25) + Math.sin(time * 0.4) * 0.05;
      anim.current.lidY = 0.62;
      anim.current.lidRotX = 0;
      anim.current.bowScale = 1;
      anim.current.ribbonScale = 1;
      anim.current.auraIntensity = 0.2;
    } else if (stage === 'untying') {
      anim.current.bowScale = THREE.MathUtils.damp(anim.current.bowScale, 0.01, 4, delta);
      anim.current.ribbonScale = THREE.MathUtils.damp(anim.current.ribbonScale, 0.01, 3.5, delta);
      anim.current.auraIntensity = THREE.MathUtils.damp(anim.current.auraIntensity, 1.2, 3, delta);
      rootRef.current.position.y = 0.25 + Math.sin(time * 3) * 0.02;
    } else if (stage === 'opening' || stage === 'revealed') {
      anim.current.bowScale = 0;
      anim.current.ribbonScale = 0;
      anim.current.lidY = THREE.MathUtils.damp(anim.current.lidY, 1.75, 2.8, delta);
      anim.current.lidRotX = THREE.MathUtils.damp(anim.current.lidRotX, -0.65, 2.5, delta);
      anim.current.lidRotZ = THREE.MathUtils.damp(anim.current.lidRotZ, 0.25, 2.5, delta);
      anim.current.auraIntensity = THREE.MathUtils.damp(anim.current.auraIntensity, 3.8, 2.5, delta);
      anim.current.crystalY = THREE.MathUtils.damp(anim.current.crystalY, 1.05, 2.2, delta);
      anim.current.crystalRot += delta * 1.2;
    }

    rootRef.current.rotation.y = THREE.MathUtils.damp(
      rootRef.current.rotation.y,
      anim.current.boxRotY,
      3,
      delta
    );

    if (lidRef.current) {
      lidRef.current.position.y = anim.current.lidY;
      lidRef.current.rotation.x = anim.current.lidRotX;
      lidRef.current.rotation.z = anim.current.lidRotZ;
    }

    if (bowRef.current) {
      bowRef.current.scale.setScalar(anim.current.bowScale);
    }
    if (ribbonXRef.current) {
      ribbonXRef.current.scale.y = anim.current.ribbonScale;
    }
    if (ribbonZRef.current) {
      ribbonZRef.current.scale.y = anim.current.ribbonScale;
    }
    if (auraLightRef.current) {
      auraLightRef.current.intensity = anim.current.auraIntensity;
    }
    if (floatingWishRef.current) {
      floatingWishRef.current.position.y = anim.current.crystalY;
      floatingWishRef.current.rotation.y = anim.current.crystalRot;
    }
  });

  return (
    <group ref={rootRef} position={[0, 0.22, 0]} onClick={onClick}>
      {/* 1. Base Box Body */}
      <mesh position={[0, 0, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.4, 1.15, 1.4]} />
        <meshPhysicalMaterial
          color="#1A0F18"
          roughness={0.48}
          metalness={0.12}
          clearcoat={0.2}
          clearcoatRoughness={0.25}
        />
      </mesh>

      {/* Velvet Interior of Box */}
      <mesh position={[0, 0.45, 0]}>
        <boxGeometry args={[1.32, 0.2, 1.32]} />
        <meshStandardMaterial color="#321024" roughness={0.7} />
      </mesh>

      {/* Cross Ribbons on Box Body */}
      <mesh ref={ribbonXRef} position={[0, 0, 0]} castShadow>
        <boxGeometry args={[0.22, 1.16, 1.42]} />
        <meshPhysicalMaterial
          color="#F2DCB3"
          roughness={0.24}
          metalness={0.75}
          clearcoat={0.8}
        />
      </mesh>
      <mesh ref={ribbonZRef} position={[0, 0, 0]} castShadow>
        <boxGeometry args={[1.42, 1.16, 0.22]} />
        <meshPhysicalMaterial
          color="#F2DCB3"
          roughness={0.24}
          metalness={0.75}
          clearcoat={0.8}
        />
      </mesh>

      {/* 2. Telescopic Lid with Bevel and Bow */}
      <group ref={lidRef} position={[0, 0.62, 0]}>
        <mesh castShadow receiveShadow>
          <boxGeometry args={[1.46, 0.26, 1.46]} />
          <meshPhysicalMaterial
            color="#22121F"
            roughness={0.44}
            metalness={0.15}
            clearcoat={0.25}
          />
        </mesh>
        <mesh position={[0, -0.11, 0]}>
          <boxGeometry args={[1.47, 0.025, 1.47]} />
          <meshStandardMaterial color="#D4AF77" roughness={0.2} metalness={0.9} />
        </mesh>

        <group ref={bowRef} position={[0, 0.16, 0]}>
          <mesh castShadow>
            <sphereGeometry args={[0.13, 24, 24]} />
            <meshPhysicalMaterial
              color="#FFF2D6"
              roughness={0.2}
              metalness={0.85}
              clearcoat={1.0}
            />
          </mesh>
          {[
            { pos: [0.18, 0.08, 0.18], rot: [0.35, 0.78, 0.2] },
            { pos: [-0.18, 0.08, -0.18], rot: [-0.35, -0.78, -0.2] },
            { pos: [-0.18, 0.08, 0.18], rot: [-0.35, 0.78, 0.2] },
            { pos: [0.18, 0.08, -0.18], rot: [0.35, -0.78, -0.2] },
          ].map((loop, i) => (
            <mesh
              key={i}
              position={loop.pos as [number, number, number]}
              rotation={loop.rot as [number, number, number]}
              castShadow
            >
              <torusGeometry args={[0.18, 0.05, 20, 36, Math.PI * 1.8]} />
              <meshPhysicalMaterial
                color="#F5E0BA"
                roughness={0.22}
                metalness={0.78}
                clearcoat={0.85}
              />
            </mesh>
          ))}
        </group>
      </group>

      {/* 3. Magical Glowing Crystal Token */}
      <group ref={floatingWishRef} position={[0, 0.2, 0]}>
        <mesh castShadow>
          <octahedronGeometry args={[0.32, 0]} />
          <meshPhysicalMaterial
            color="#FFF2D6"
            emissive="#D4AF77"
            emissiveIntensity={1.4}
            roughness={0.1}
            metalness={0.2}
            transmission={0.85}
            thickness={1.2}
            ior={1.65}
          />
        </mesh>
        <mesh rotation={[Math.PI / 4, 0, 0]}>
          <torusGeometry args={[0.48, 0.02, 16, 48]} />
          <meshStandardMaterial color="#D4AF77" metalness={0.9} roughness={0.15} />
        </mesh>
      </group>

      {/* 4. Inner Radiant Gold Volumetric Light */}
      <pointLight
        ref={auraLightRef}
        position={[0, 0.6, 0]}
        color="#FFE5B4"
        distance={4.5}
        decay={2}
      />

      {/* 5. Contact Shadow */}
      <mesh position={[0, -0.6, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <circleGeometry args={[1.25, 36]} />
        <meshBasicMaterial color="#000000" transparent opacity={0.65} depthWrite={false} />
      </mesh>
    </group>
  );
}
