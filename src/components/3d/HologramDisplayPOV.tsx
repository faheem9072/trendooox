import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import * as THREE from 'three';

export type HologramPresetType = 'planet' | 'watch' | 'logo' | 'crystal';

interface HologramDisplayPOVProps {
  activePreset: HologramPresetType;
  intensity?: number; // 0 (hidden) to 1 (full brilliance)
  rpm?: number;
}

/**
 * Spectacular POV Volumetric Hologram Emitter
 * Visually anchored to the spinning 4-blade LED fan:
 * - Radial POV scanline disc rotating in synchronization with the blades.
 * - Vertical conical light projection beams tethering the hologram to the motor hub.
 * - 4 High-fidelity holographic subjects (Planet Core, Swiss Chronograph Watch, TRENDOOOX Crest, Cyber Crystal).
 * - Subtle scanline phosphor flicker and volumetric particle sparks.
 */
export const HologramDisplayPOV: React.FC<HologramDisplayPOVProps> = ({
  activePreset = 'planet',
  intensity = 1.0,
  rpm = 1200,
}) => {
  const masterGroupRef = useRef<THREE.Group>(null);
  const scanDiscRef = useRef<THREE.Mesh>(null);
  const subjectGroupRef = useRef<THREE.Group>(null);
  const particleFieldRef = useRef<THREE.Points>(null);
  const tourbillonRef = useRef<THREE.Group>(null);

  // Dynamic particle cloud surrounding the hologram
  const [particlePositions, particleColors] = useMemo(() => {
    const count = 180;
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const cCyan = new THREE.Color('#38BDF8');
    const cGold = new THREE.Color('#B5A184');
    const cWhite = new THREE.Color('#FFFFFF');

    for (let i = 0; i < count; i++) {
      const radius = 0.5 + Math.random() * 1.2;
      const theta = Math.random() * Math.PI * 2;
      const phi = (Math.random() - 0.5) * Math.PI;

      pos[i * 3] = radius * Math.cos(phi) * Math.cos(theta);
      pos[i * 3 + 1] = radius * Math.cos(phi) * Math.sin(theta);
      pos[i * 3 + 2] = radius * Math.sin(phi);

      const choice = Math.random();
      const c = choice < 0.5 ? cCyan : choice < 0.85 ? cGold : cWhite;
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
    }
    return [pos, col];
  }, []);

  // Frame animation loop
  useFrame((state, delta) => {
    const time = state.clock.getElapsedTime();

    if (scanDiscRef.current && rpm > 100) {
      scanDiscRef.current.rotation.z += (rpm / 60) * Math.PI * 2 * delta;
    }

    if (subjectGroupRef.current) {
      subjectGroupRef.current.rotation.y = time * 0.45;
      subjectGroupRef.current.position.y = Math.sin(time * 1.5) * 0.04;
    }

    if (particleFieldRef.current) {
      particleFieldRef.current.rotation.y += delta * 0.15;
      particleFieldRef.current.rotation.x = Math.sin(time * 0.5) * 0.1;
    }

    if (tourbillonRef.current) {
      tourbillonRef.current.rotation.z += delta * 6.0;
    }
  });

  if (intensity <= 0.01) return null;

  return (
    <group ref={masterGroupRef} position={[0, 0, 0.45]}>
      {/* ===================================================
          1. PHYSICAL LIGHT TETHER: VERTICAL PROJECTION CONE
          (Connects the floating hologram directly to the fan disc)
         =================================================== */}
      <group position={[0, 0, -0.22]} rotation={[Math.PI * 0.5, 0, 0]}>
        {/* Soft Conical Light Beam Volume */}
        <mesh>
          <cylinderGeometry args={[0.95, 0.35, 0.48, 36, 1, true]} />
          <meshBasicMaterial
            color="#38BDF8"
            transparent
            opacity={0.10 * intensity}
            side={THREE.DoubleSide}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
          />
        </mesh>
      </group>

      {/* Persistence of Vision (POV) Scan Disc */}
      <mesh ref={scanDiscRef} position={[0, 0, -0.02]}>
        <ringGeometry args={[0.2, 1.85, 64]} />
        <meshBasicMaterial
          color="#38BDF8"
          transparent
          opacity={0.08 * intensity}
          side={THREE.DoubleSide}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>

      {/* Micro-sparkle floating particle field */}
      <points ref={particleFieldRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[particlePositions, 3]} />
          <bufferAttribute attach="attributes-color" args={[particleColors, 3]} />
        </bufferGeometry>
        <pointsMaterial
          size={0.035}
          vertexColors
          transparent
          opacity={0.75 * intensity}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </points>

      {/* ===================================================
          2. THE HOLOGRAPHIC SUBJECT (4 SELECTABLE MODES)
         =================================================== */}
      <group ref={subjectGroupRef}>
        {/* -------------------------------------------------
            MODE 1: CELESTIAL CORE (Rotating 3D Planet)
           ------------------------------------------------- */}
        {activePreset === 'planet' && (
          <group scale={1.1}>
            {/* Luminous Atmospheric Corona */}
            <mesh>
              <sphereGeometry args={[0.62, 36, 36]} />
              <meshBasicMaterial
                color="#0066FF"
                transparent
                opacity={0.35 * intensity}
                blending={THREE.AdditiveBlending}
                depthWrite={false}
              />
            </mesh>

            {/* Planet Core Wireframe Geodesic Mesh */}
            <mesh>
              <sphereGeometry args={[0.55, 32, 32]} />
              <meshBasicMaterial
                color="#38BDF8"
                wireframe
                transparent
                opacity={0.75 * intensity}
                blending={THREE.AdditiveBlending}
              />
            </mesh>

            {/* Inner Glowing Core */}
            <mesh>
              <sphereGeometry args={[0.42, 24, 24]} />
              <meshBasicMaterial
                color="#FFFFFF"
                transparent
                opacity={0.45 * intensity}
                blending={THREE.AdditiveBlending}
              />
            </mesh>

            {/* Orbital Equatorial Ring */}
            <mesh rotation={[Math.PI * 0.35, 0, 0]}>
              <torusGeometry args={[0.92, 0.015, 16, 72]} />
              <meshBasicMaterial
                color="#B5A184"
                transparent
                opacity={0.85 * intensity}
                blending={THREE.AdditiveBlending}
              />
            </mesh>

            {/* Polar Meridian Arc */}
            <mesh rotation={[-Math.PI * 0.25, Math.PI * 0.3, 0]}>
              <torusGeometry args={[1.08, 0.010, 16, 72]} />
              <meshBasicMaterial
                color="#38BDF8"
                transparent
                opacity={0.65 * intensity}
                blending={THREE.AdditiveBlending}
              />
            </mesh>

            {/* Satellite Beacon */}
            <mesh position={[0.95, 0.32, 0.15]}>
              <sphereGeometry args={[0.035, 16, 16]} />
              <meshBasicMaterial
                color="#FFFFFF"
                blending={THREE.AdditiveBlending}
              />
            </mesh>
          </group>
        )}

        {/* -------------------------------------------------
            MODE 2: LUXURY CHRONOGRAPH WATCH (As in actual video!)
           ------------------------------------------------- */}
        {activePreset === 'watch' && (
          <group scale={1.05} rotation={[0, -Math.PI * 0.15, 0]}>
            {/* Outer Fluted Gold Bezel */}
            <mesh>
              <torusGeometry args={[0.62, 0.045, 24, 64]} />
              <meshBasicMaterial
                color="#B5A184"
                transparent
                opacity={0.9 * intensity}
                blending={THREE.AdditiveBlending}
              />
            </mesh>

            {/* Sapphire Crystal Dial Rim */}
            <mesh position={[0, 0, 0.03]}>
              <ringGeometry args={[0.48, 0.58, 48]} />
              <meshBasicMaterial
                color="#38BDF8"
                transparent
                opacity={0.7 * intensity}
                blending={THREE.AdditiveBlending}
                side={THREE.DoubleSide}
              />
            </mesh>

            {/* Skeleton Chapter Ring (Hour Indices) */}
            {[...Array(12)].map((_, i) => {
              const ang = (i / 12) * Math.PI * 2;
              return (
                <mesh
                  key={i}
                  position={[Math.cos(ang) * 0.52, Math.sin(ang) * 0.52, 0.04]}
                  rotation={[0, 0, ang]}
                >
                  <boxGeometry args={[0.02, 0.08, 0.01]} />
                  <meshBasicMaterial
                    color="#FFFFFF"
                    transparent
                    opacity={0.95 * intensity}
                    blending={THREE.AdditiveBlending}
                  />
                </mesh>
              );
            })}

            {/* Watch Hands */}
            <mesh position={[0, 0.15, 0.06]} rotation={[0, 0, -Math.PI * 0.2]}>
              <boxGeometry args={[0.022, 0.34, 0.01]} />
              <meshBasicMaterial color="#B5A184" blending={THREE.AdditiveBlending} />
            </mesh>
            <mesh position={[0, 0.22, 0.07]} rotation={[0, 0, Math.PI * 0.35]}>
              <boxGeometry args={[0.014, 0.48, 0.01]} />
              <meshBasicMaterial color="#FFFFFF" blending={THREE.AdditiveBlending} />
            </mesh>

            {/* Rotating Tourbillon Escapement at 6 o'clock */}
            <group ref={tourbillonRef} position={[0, -0.28, 0.05]}>
              <mesh>
                <ringGeometry args={[0.11, 0.13, 24]} />
                <meshBasicMaterial color="#B5A184" blending={THREE.AdditiveBlending} />
              </mesh>
              <mesh>
                <boxGeometry args={[0.22, 0.012, 0.01]} />
                <meshBasicMaterial color="#38BDF8" blending={THREE.AdditiveBlending} />
              </mesh>
              <mesh rotation={[0, 0, Math.PI * 0.5]}>
                <boxGeometry args={[0.22, 0.012, 0.01]} />
                <meshBasicMaterial color="#38BDF8" blending={THREE.AdditiveBlending} />
              </mesh>
            </group>

            {/* Floating Gold Dust Sparkle Ring (Matching video frame 3) */}
            <mesh rotation={[Math.PI * 0.45, 0, 0]}>
              <torusGeometry args={[0.88, 0.02, 16, 64]} />
              <meshBasicMaterial
                color="#B5A184"
                transparent
                opacity={0.65 * intensity}
                blending={THREE.AdditiveBlending}
              />
            </mesh>
          </group>
        )}

        {/* -------------------------------------------------
            MODE 3: TRENDOOOX BRAND MONOGRAM CREST (As in video!)
           ------------------------------------------------- */}
        {activePreset === 'logo' && (
          <group scale={1.15}>
            {/* Triple Concentric Electronic Blue Arcs */}
            {[
              { r: 0.38, w: 0.035, col: '#0066FF' },
              { r: 0.56, w: 0.032, col: '#38BDF8' },
              { r: 0.76, w: 0.028, col: '#B5A184' },
            ].map((ring, idx) => (
              <mesh key={idx} rotation={[0, 0, Math.PI * 0.2]}>
                <ringGeometry args={[ring.r - ring.w, ring.r + ring.w, 48, 1, -Math.PI * 0.4, Math.PI * 1.6]} />
                <meshBasicMaterial
                  color={ring.col}
                  transparent
                  opacity={0.85 * intensity}
                  side={THREE.DoubleSide}
                  blending={THREE.AdditiveBlending}
                />
              </mesh>
            ))}

            {/* Radiant Kinetic Laser Light Spikes (As in video frame 4) */}
            {[...Array(16)].map((_, i) => {
              const a = (i / 16) * Math.PI * 2;
              return (
                <mesh
                  key={i}
                  position={[Math.cos(a) * 0.96, Math.sin(a) * 0.96, 0]}
                  rotation={[0, 0, a]}
                >
                  <boxGeometry args={[0.22, 0.008, 0.01]} />
                  <meshBasicMaterial
                    color={i % 2 === 0 ? '#38BDF8' : '#B5A184'}
                    transparent
                    opacity={0.75 * intensity}
                    blending={THREE.AdditiveBlending}
                  />
                </mesh>
              );
            })}

            {/* 3D Floating Typography */}
            <Html position={[0, -0.68, 0.08]} center transform distanceFactor={5.5}>
              <div className="flex flex-col items-center pointer-events-none select-none text-center">
                <div className="font-mono font-black text-sm tracking-[0.35em] text-[#FFFFFF] bg-[#111315]/95 px-4 py-1.5 rounded-lg border border-[#38BDF8]/60 shadow-[0_0_24px_rgba(56,189,248,0.5)]">
                  <span>TRENDOOOX</span>
                </div>
                <div className="text-[8px] font-mono tracking-[0.4em] font-bold text-[#B5A184] uppercase mt-1.5 drop-shadow">
                  ENJOY THE TREND
                </div>
              </div>
            </Html>
          </group>
        )}

        {/* -------------------------------------------------
            MODE 4: CYBER POLYHEDRON CRYSTAL
           ------------------------------------------------- */}
        {activePreset === 'crystal' && (
          <group scale={1.2}>
            {/* Outer Faceted Hologram Icosahedron */}
            <mesh>
              <icosahedronGeometry args={[0.58, 0]} />
              <meshBasicMaterial
                color="#38BDF8"
                wireframe
                transparent
                opacity={0.85 * intensity}
                blending={THREE.AdditiveBlending}
              />
            </mesh>

            {/* Inner Floating Energy Crystal */}
            <mesh rotation={[Math.PI * 0.25, Math.PI * 0.25, 0]}>
              <octahedronGeometry args={[0.36, 0]} />
              <meshBasicMaterial
                color="#FFFFFF"
                transparent
                opacity={0.7 * intensity}
                blending={THREE.AdditiveBlending}
              />
            </mesh>

            {/* Orbiting Quantum Sensor Ring */}
            <mesh rotation={[Math.PI * 0.35, Math.PI * 0.2, 0]}>
              <torusGeometry args={[0.95, 0.012, 16, 64]} />
              <meshBasicMaterial
                color="#B5A184"
                transparent
                opacity={0.8 * intensity}
                blending={THREE.AdditiveBlending}
              />
            </mesh>
          </group>
        )}
      </group>
    </group>
  );
};
