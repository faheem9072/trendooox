import React, { useMemo } from 'react';
import { Html } from '@react-three/drei';
import * as THREE from 'three';
import type { ExplodedComponent } from '../../config/products';

interface ProjectorSpotlight3DProps {
  exploded?: boolean;
  explodedProgress?: number;
  selectedComponentId?: string | null;
  onSelectComponent?: (comp: ExplodedComponent | null) => void;
  components: ExplodedComponent[];
  projectionActive?: boolean;
  activeGobo?: string;
  beamIntensity?: number;
  colorTemp?: 'cool' | 'neutral' | 'warm';
}

export const ProjectorSpotlight3D: React.FC<ProjectorSpotlight3DProps> = ({
  exploded = false,
  explodedProgress = 0,
  selectedComponentId = null,
  onSelectComponent,
  components,
  projectionActive = true,
  activeGobo = 'logo',
  beamIntensity = 0.85,
  colorTemp = 'cool',
}) => {
  const currentExplosion = exploded ? Math.max(0.01, explodedProgress) : 0;

  // Luminous Architectural Beam Color based on color temperature
  const beamColor = useMemo(() => {
    switch (colorTemp) {
      case 'warm':
        return '#F5E6D3'; // Warm Ivory / Champagne
      case 'neutral':
        return '#FFFFFF'; // Pure White
      case 'cool':
      default:
        return '#F0F4F8'; // Cool Architectural Daylight
    }
  }, [colorTemp]);

  const materials = useMemo(() => {
    return {
      chassisMat: new THREE.MeshStandardMaterial({
        color: new THREE.Color('#17191B'), // Primary Graphite
        roughness: 0.24,
        metalness: 0.88,
      }),
      finMat: new THREE.MeshStandardMaterial({
        color: new THREE.Color('#131517'), // Deep Anodized Graphite
        roughness: 0.28,
        metalness: 0.84,
      }),
      knurledMat: new THREE.MeshStandardMaterial({
        color: new THREE.Color('#B5A184'), // Champagne Titanium Focus Collar
        roughness: 0.16,
        metalness: 0.96,
      }),
      lensBezelMat: new THREE.MeshStandardMaterial({
        color: new THREE.Color('#1F2225'),
        roughness: 0.15,
        metalness: 0.94,
      }),
      lensGlassMat: new THREE.MeshPhysicalMaterial({
        color: new THREE.Color('#FAFAFA'),
        transmission: 0.98,
        roughness: 0.02,
        ior: 1.52,
        thickness: 0.16,
        transparent: true,
        reflectivity: 0.96,
      }),
      ledCoreMat: new THREE.MeshBasicMaterial({
        color: new THREE.Color('#FFFFFF'),
      }),
      boltMat: new THREE.MeshStandardMaterial({
        color: new THREE.Color('#D8DCDE'), // Brushed 316L Stainless Steel
        roughness: 0.1,
        metalness: 0.99,
      }),
      bracketMat: new THREE.MeshStandardMaterial({
        color: new THREE.Color('#17191B'), // Primary Graphite Bracket
        roughness: 0.28,
        metalness: 0.85,
      }),
      knobMat: new THREE.MeshStandardMaterial({
        color: new THREE.Color('#B5A184'), // Champagne Titanium Wing Nut
        roughness: 0.2,
        metalness: 0.92,
      }),
      cableMat: new THREE.MeshStandardMaterial({
        color: new THREE.Color('#121315'),
        roughness: 0.6,
        metalness: 0.1,
      }),
    };
  }, []);

  const getOffset = (compId: string): [number, number, number] => {
    const comp = components.find((c) => c.id === compId);
    if (!comp) return [0, 0, 0];
    const factor = currentExplosion;
    return [
      comp.explodedOffset[0] * factor,
      comp.explodedOffset[1] * factor,
      comp.explodedOffset[2] * factor,
    ];
  };

  const handleHotspotClick = (e: any, compId: string) => {
    e.stopPropagation();
    const comp = components.find((c) => c.id === compId) || null;
    onSelectComponent?.(comp);
  };

  return (
    <group position={[0, -0.2, 0]} rotation={[0.15, -0.3, 0]}>
      {/* ===================================================
          1. MAIN COOLING CHASSIS (Extruded Ribbed Aluminum)
         =================================================== */}
      <group position={getOffset('cooling_body')}>
        {/* Core Body Box */}
        <mesh material={materials.chassisMat} castShadow receiveShadow>
          <boxGeometry args={[0.94, 1.06, 1.48]} />
        </mesh>

        {/* 18 Longitudinal Extruded Cooling Fins */}
        {/* Top Fins */}
        {[-0.36, -0.24, -0.12, 0, 0.12, 0.24, 0.36].map((x, i) => (
          <mesh
            key={`top-fin-${i}`}
            position={[x, 0.57, 0]}
            material={materials.finMat}
            castShadow
          >
            <boxGeometry args={[0.024, 0.1, 1.45]} />
          </mesh>
        ))}

        {/* Bottom Fins */}
        {[-0.36, -0.24, -0.12, 0, 0.12, 0.24, 0.36].map((x, i) => (
          <mesh
            key={`bot-fin-${i}`}
            position={[x, -0.57, 0]}
            material={materials.finMat}
            castShadow
          >
            <boxGeometry args={[0.024, 0.1, 1.45]} />
          </mesh>
        ))}

        {/* Side Radiating Fins */}
        {[-0.32, -0.16, 0, 0.16, 0.32].map((y, i) => (
          <React.Fragment key={`side-fins-${i}`}>
            <mesh position={[-0.5, y, 0]} material={materials.finMat} castShadow>
              <boxGeometry args={[0.085, 0.024, 1.45]} />
            </mesh>
            <mesh position={[0.5, y, 0]} material={materials.finMat} castShadow>
              <boxGeometry args={[0.085, 0.024, 1.45]} />
            </mesh>
          </React.Fragment>
        ))}

        {/* Rear Multi-Fin Heat Radiator */}
        <group position={[0, 0, -0.8]}>
          <mesh material={materials.chassisMat} castShadow>
            <boxGeometry args={[0.9, 1.02, 0.15]} />
          </mesh>
          {[-0.35, -0.25, -0.15, -0.05, 0.05, 0.15, 0.25, 0.35].map((x, idx) => (
            <mesh key={idx} position={[x, 0, -0.12]} material={materials.finMat}>
              <boxGeometry args={[0.022, 0.96, 0.13]} />
            </mesh>
          ))}
        </group>

        {/* Chrome Hex Bolts */}
        {[
          [-0.41, 0.47, 0.75],
          [0.41, 0.47, 0.75],
          [-0.41, -0.47, 0.75],
          [0.41, -0.47, 0.75],
        ].map((pos, idx) => (
          <mesh
            key={`front-bolt-${idx}`}
            position={pos as [number, number, number]}
            material={materials.boltMat}
          >
            <cylinderGeometry args={[0.024, 0.024, 0.035, 6]} />
          </mesh>
        ))}

        {/* Hotspot */}
        {currentExplosion > 0.4 && (
          <Html position={[0.56, 0.3, 0]} center distanceFactor={6}>
            <button
              onClick={(e) => handleHotspotClick(e, 'cooling_body')}
              className={`group flex items-center gap-1.5 px-3 py-1.5 rounded-full backdrop-blur-md transition-all cursor-pointer ${
                selectedComponentId === 'cooling_body'
                  ? 'bg-gradient-to-r from-[#0052FF] to-[#00F0FF] text-white shadow-[0_0_20px_#00F0FF]'
                  : 'bg-black/85 text-white border border-[rgba(0,240,255,0.5)] hover:border-[#00F0FF]'
              }`}
            >
              <span className="w-2 h-2 rounded-full bg-[#00F0FF]" />
              <span className="text-[10px] font-mono font-bold uppercase whitespace-nowrap">
                Ribbed Body
              </span>
            </button>
          </Html>
        )}
      </group>

      {/* ===================================================
          2. 35W LED CORE & GOBO APERTURE
         =================================================== */}
      <group position={getOffset('led_module')}>
        <mesh position={[0, 0, 0.42]} material={materials.knurledMat}>
          <boxGeometry args={[0.44, 0.44, 0.08]} />
        </mesh>
        <mesh position={[0, 0, 0.47]} material={materials.ledCoreMat}>
          <boxGeometry args={[0.2, 0.2, 0.025]} />
        </mesh>

        <pointLight
          position={[0, 0, 0.58]}
          intensity={projectionActive ? beamIntensity * 8 : 0.4}
          color={beamColor}
          distance={5}
          decay={2}
        />

        {currentExplosion > 0.4 && (
          <Html position={[0, 0.35, 0.45]} center distanceFactor={6}>
            <button
              onClick={(e) => handleHotspotClick(e, 'led_module')}
              className={`group flex items-center gap-1.5 px-3 py-1.5 rounded-full backdrop-blur-md transition-all cursor-pointer ${
                selectedComponentId === 'led_module'
                  ? 'bg-[#B5A184] text-[#17191B] font-bold shadow-[0_4px_16px_rgba(181,161,132,0.45)]'
                  : 'bg-[#17191B]/90 text-[#F3F1EB] border border-[#B5A184]/40 hover:border-[#B5A184]'
              }`}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#B5A184]" />
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider whitespace-nowrap">
                35W Core
              </span>
            </button>
          </Html>
        )}
      </group>

      {/* Gobo Aperture */}
      <group position={getOffset('gobo_holder')}>
        <mesh position={[0, 0, 0.65]} material={materials.knurledMat}>
          <cylinderGeometry args={[0.27, 0.27, 0.02, 32]} />
        </mesh>
        <mesh position={[0, 0, 0.665]} material={materials.lensBezelMat}>
          <circleGeometry args={[0.18, 24]} />
        </mesh>

        {currentExplosion > 0.4 && (
          <Html position={[0, -0.32, 0.65]} center distanceFactor={6}>
            <button
              onClick={(e) => handleHotspotClick(e, 'gobo_holder')}
              className={`group flex items-center gap-1.5 px-3 py-1.5 rounded-full backdrop-blur-md transition-all cursor-pointer ${
                selectedComponentId === 'gobo_holder'
                  ? 'bg-[#B5A184] text-[#17191B] font-bold shadow-[0_4px_16px_rgba(181,161,132,0.45)]'
                  : 'bg-[#17191B]/90 text-[#F3F1EB] border border-[#B5A184]/40 hover:border-[#B5A184]'
              }`}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#B9BEC1]" />
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider whitespace-nowrap">
                Gobo Slot
              </span>
            </button>
          </Html>
        )}
      </group>

      {/* ===================================================
          3. FRONT OPTICAL BARREL & LENS
         =================================================== */}
      <group position={getOffset('focus_barrel')}>
        <mesh
          position={[0, 0, 0.98]}
          rotation={[Math.PI * 0.5, 0, 0]}
          material={materials.lensBezelMat}
          castShadow
        >
          <cylinderGeometry args={[0.37, 0.4, 0.48, 36]} />
        </mesh>

        {/* Silver Diamond-Knurled Ring */}
        <mesh
          position={[0, 0, 0.92]}
          rotation={[Math.PI * 0.5, 0, 0]}
          material={materials.knurledMat}
        >
          <cylinderGeometry args={[0.405, 0.405, 0.13, 36]} />
        </mesh>

        {currentExplosion > 0.4 && (
          <Html position={[0.42, 0, 0.98]} center distanceFactor={6}>
            <button
              onClick={(e) => handleHotspotClick(e, 'focus_barrel')}
              className={`group flex items-center gap-1.5 px-3 py-1.5 rounded-full backdrop-blur-md transition-all cursor-pointer ${
                selectedComponentId === 'focus_barrel'
                  ? 'bg-[#B5A184] text-[#17191B] font-bold shadow-[0_4px_16px_rgba(181,161,132,0.45)]'
                  : 'bg-[#17191B]/90 text-[#F3F1EB] border border-[#B5A184]/40 hover:border-[#B5A184]'
              }`}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#B5A184]" />
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider whitespace-nowrap">
                Focus Ring
              </span>
            </button>
          </Html>
        )}
      </group>

      {/* Front Optical Glass Lens */}
      <group position={getOffset('front_lens')}>
        <mesh
          position={[0, 0, 1.25]}
          rotation={[Math.PI * 0.5, 0, 0]}
          material={materials.lensBezelMat}
        >
          <cylinderGeometry args={[0.38, 0.37, 0.08, 36]} />
        </mesh>

        {/* Optical Glass */}
        <mesh
          position={[0, 0, 1.28]}
          rotation={[Math.PI * 0.5, 0, 0]}
          material={materials.lensGlassMat}
        >
          <cylinderGeometry args={[0.34, 0.35, 0.05, 36]} />
        </mesh>

        {/* Curved Highlight Dome */}
        <mesh
          position={[0, 0, 1.31]}
          rotation={[Math.PI * 0.5, 0, 0]}
          material={materials.lensGlassMat}
        >
          <sphereGeometry args={[0.34, 32, 16, 0, Math.PI * 2, 0, Math.PI * 0.35]} />
        </mesh>

        {currentExplosion > 0.4 && (
          <Html position={[0, 0.45, 1.3]} center distanceFactor={6}>
            <button
              onClick={(e) => handleHotspotClick(e, 'front_lens')}
              className={`group flex items-center gap-1.5 px-3 py-1.5 rounded-full backdrop-blur-md transition-all cursor-pointer ${
                selectedComponentId === 'front_lens'
                  ? 'bg-[#B5A184] text-[#17191B] font-bold shadow-[0_4px_16px_rgba(181,161,132,0.45)]'
                  : 'bg-[#17191B]/90 text-[#F3F1EB] border border-[#B5A184]/40 hover:border-[#B5A184]'
              }`}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#FFFFFF]" />
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider whitespace-nowrap">
                Optical Lens
              </span>
            </button>
          </Html>
        )}
      </group>

      {/* ===================================================
          4. U-BRACKET & BASE FLANGE
         =================================================== */}
      <group position={getOffset('dual_pivot_bracket')}>
        <mesh position={[-0.57, -0.32, 0.05]} material={materials.bracketMat} castShadow>
          <boxGeometry args={[0.045, 0.84, 0.28]} />
        </mesh>
        <mesh position={[0.57, -0.32, 0.05]} material={materials.bracketMat} castShadow>
          <boxGeometry args={[0.045, 0.84, 0.28]} />
        </mesh>
        <mesh position={[0, -0.75, 0.05]} material={materials.bracketMat} castShadow>
          <boxGeometry args={[1.18, 0.045, 0.28]} />
        </mesh>

        {/* Left Knob */}
        <group position={[-0.63, -0.05, 0.05]} rotation={[0, 0, Math.PI * 0.5]}>
          <mesh material={materials.knobMat}>
            <cylinderGeometry args={[0.095, 0.095, 0.07, 24]} />
          </mesh>
          <mesh position={[0, 0.04, 0]} material={materials.knobMat}>
            <boxGeometry args={[0.27, 0.03, 0.06]} />
          </mesh>
        </group>

        {/* Right Knob */}
        <group position={[0.63, -0.05, 0.05]} rotation={[0, 0, Math.PI * 0.5]}>
          <mesh material={materials.knobMat}>
            <cylinderGeometry args={[0.095, 0.095, 0.07, 24]} />
          </mesh>
          <mesh position={[0, 0.04, 0]} material={materials.knobMat}>
            <boxGeometry args={[0.27, 0.03, 0.06]} />
          </mesh>
        </group>

        {currentExplosion > 0.4 && (
          <Html position={[-0.68, -0.4, 0.05]} center distanceFactor={6}>
            <button
              onClick={(e) => handleHotspotClick(e, 'dual_pivot_bracket')}
              className={`group flex items-center gap-1.5 px-3 py-1.5 rounded-full backdrop-blur-md transition-all cursor-pointer ${
                selectedComponentId === 'dual_pivot_bracket'
                  ? 'bg-[#B5A184] text-[#17191B] font-bold shadow-[0_4px_16px_rgba(181,161,132,0.45)]'
                  : 'bg-[#17191B]/90 text-[#F3F1EB] border border-[#B5A184]/40 hover:border-[#B5A184]'
              }`}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#B5A184]" />
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider whitespace-nowrap">
                U-Bracket
              </span>
            </button>
          </Html>
        )}
      </group>

      {/* Base Flange */}
      <group position={getOffset('base_flange')}>
        <mesh position={[0, -0.85, 0.05]} material={materials.bracketMat} castShadow>
          <boxGeometry args={[0.98, 0.045, 0.66]} />
        </mesh>

        {currentExplosion > 0.4 && (
          <Html position={[0, -0.98, 0.05]} center distanceFactor={6}>
            <button
              onClick={(e) => handleHotspotClick(e, 'base_flange')}
              className={`group flex items-center gap-1.5 px-3 py-1.5 rounded-full backdrop-blur-md transition-all cursor-pointer ${
                selectedComponentId === 'base_flange'
                  ? 'bg-[#B5A184] text-[#17191B] font-bold shadow-[0_4px_16px_rgba(181,161,132,0.45)]'
                  : 'bg-[#17191B]/90 text-[#F3F1EB] border border-[#B5A184]/40 hover:border-[#B5A184]'
              }`}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#B9BEC1]" />
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider whitespace-nowrap">
                Base Flange
              </span>
            </button>
          </Html>
        )}
      </group>

      {/* Cable */}
      <group position={getOffset('power_cable')}>
        <mesh
          position={[0, -0.38, -0.88]}
          rotation={[Math.PI * 0.5, 0, 0]}
          material={materials.knobMat}
        >
          <cylinderGeometry args={[0.065, 0.075, 0.14, 16]} />
        </mesh>
        <mesh
          position={[0, -0.58, -0.96]}
          rotation={[0.3, 0, 0]}
          material={materials.cableMat}
        >
          <cylinderGeometry args={[0.04, 0.04, 0.48, 16]} />
        </mesh>
      </group>

      {/* ===================================================
          5. ARCHITECTURAL VOLUMETRIC OPTICAL BEAM & TARGET
         =================================================== */}
      {projectionActive && currentExplosion < 0.25 && (
        <group position={[0, 0, 1.3]}>
          {/* Subtle Outer Volumetric Light Cone */}
          <mesh position={[0, 0, 1.8]} rotation={[Math.PI * 0.5, 0, 0]}>
            <cylinderGeometry args={[0.35, 1.45, 3.6, 36, 1, true]} />
            <meshBasicMaterial
              color={beamColor}
              transparent
              opacity={beamIntensity * 0.22}
              side={THREE.DoubleSide}
              blending={THREE.AdditiveBlending}
              depthWrite={false}
            />
          </mesh>

          {/* Focused Core Beam */}
          <mesh position={[0, 0, 1.5]} rotation={[Math.PI * 0.5, 0, 0]}>
            <cylinderGeometry args={[0.18, 0.82, 3.0, 24, 1, true]} />
            <meshBasicMaterial
              color="#FFFFFF"
              transparent
              opacity={beamIntensity * 0.38}
              side={THREE.DoubleSide}
              blending={THREE.AdditiveBlending}
              depthWrite={false}
            />
          </mesh>

          {/* Virtual Projected Gobo Target Wall (Z = 3.65) */}
          <group position={[0, 0, 3.65]}>
            {/* Luminous Warm Ivory Disc */}
            <mesh>
              <circleGeometry args={[1.45, 48]} />
              <meshBasicMaterial
                color={beamColor}
                transparent
                opacity={beamIntensity * 0.42}
                blending={THREE.AdditiveBlending}
                depthWrite={false}
              />
            </mesh>

            {/* Radiant White Center Disc */}
            <mesh position={[0, 0, 0.01]}>
              <circleGeometry args={[1.0, 36]} />
              <meshBasicMaterial
                color="#FFFFFF"
                transparent
                opacity={beamIntensity * 0.65}
                blending={THREE.AdditiveBlending}
                depthWrite={false}
              />
            </mesh>

            {/* Projected Pattern */}
            <Html position={[0, 0, 0.02]} center transform distanceFactor={5.5}>
              <div className="w-56 h-56 rounded-full flex items-center justify-center pointer-events-none select-none text-center">
                {activeGobo === 'logo' && (
                  <div className="flex flex-col items-center">
                    <img
                      src="/logos/emblem.png"
                      alt="Projected Emblem"
                      className="w-20 h-20 object-contain filter drop-shadow-[0_2px_8px_rgba(181,161,132,0.5)]"
                    />
                    <div className="font-mono font-bold text-sm tracking-[0.25em] text-[#17191B] uppercase mt-2">
                      TRENDOOOX
                    </div>
                    <span className="text-[8px] font-sans font-bold tracking-[0.3em] text-[#B5A184] uppercase">
                      ENJOY THE TREND
                    </span>
                  </div>
                )}

                {activeGobo === 'geometric' && (
                  <div className="w-40 h-40 border-2 border-[#17191B] rotate-45 flex items-center justify-center">
                    <div className="w-24 h-24 border border-[#B5A184] flex items-center justify-center">
                      <div className="w-8 h-8 bg-[#17191B] rounded-full" />
                    </div>
                  </div>
                )}

                {activeGobo === 'advertising' && (
                  <div className="flex flex-col items-center border-y border-[#17191B] py-2 px-6">
                    <span className="font-mono font-bold text-xs tracking-widest text-[#B5A184] uppercase">
                      ARCHITECTURAL
                    </span>
                    <span className="font-sans font-extrabold text-base text-[#17191B] tracking-tight">
                      35W PROJECTION
                    </span>
                    <span className="text-[7.5px] font-bold tracking-widest text-[#85898B] uppercase mt-0.5">
                      PRECISION DIRECTIONAL OPTICS
                    </span>
                  </div>
                )}

                {activeGobo === 'radial' && (
                  <div className="w-44 h-44 rounded-full border border-dashed border-[#17191B] flex items-center justify-center animate-spin">
                    <div className="w-32 h-32 rounded-full border border-[#B5A184] flex items-center justify-center">
                      <div className="w-12 h-12 bg-[#17191B] rounded-full" />
                    </div>
                  </div>
                )}
              </div>
            </Html>
          </group>
        </group>
      )}
    </group>
  );
};
