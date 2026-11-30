import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import * as THREE from 'three';
import type { ExplodedComponent } from '../../config/products';

interface HologramFan3DProps {
  rpm?: number;
  exploded?: boolean;
  explodedProgress?: number;
  selectedComponentId?: string | null;
  onSelectComponent?: (comp: ExplodedComponent | null) => void;
  components?: ExplodedComponent[];
  showHolo?: boolean;
  holoMode?: string;
  isSpinning?: boolean;
}

/**
 * Photorealistic 4-Blade Holographic Fan (Commercial Ad Standard)
 * Faithfully engineered to match uploaded photographs and operating video:
 * - Symmetrical 90° X-wing configuration.
 * - Solid structural root bracket with countersunk 316L stainless socket head cap screws.
 * - Precision stepped blade shoulder transitioning into aerodynamic obsidian composite arms.
 * - Recessed centerline track featuring individual micro-LED phosphor dies (visible up close!).
 * - Beveled champagne titanium perimeter chamfers catching rim specular highlights.
 * - CNC lathe-turned drive hub with anisotropic machined finish, 8 perimeter fasteners, and center chronograph medallion.
 * - Multi-pass directional motion blur ghost rotors and luminous radial persistence sweeps when spinning!
 * - Mechanical exploded view with smooth component separation and coordinate-anchored leader lines.
 */
export const HologramFan3D: React.FC<HologramFan3DProps> = ({
  rpm = 0,
  exploded = false,
  explodedProgress = 0,
  selectedComponentId = null,
  onSelectComponent,
  components = [],
}) => {
  const rotorRef = useRef<THREE.Group>(null);
  const ghostRotor1Ref = useRef<THREE.Group>(null);
  const ghostRotor2Ref = useRef<THREE.Group>(null);
  const ghostRotor3Ref = useRef<THREE.Group>(null);

  // High-End PBR Materials calibrated for luxury studio commercial lighting
  const materials = useMemo(() => {
    return {
      // Obsidian Anodized Aerospace Aluminum / Carbon Composite
      bladeChassisMat: new THREE.MeshStandardMaterial({
        color: new THREE.Color('#111315'),
        roughness: 0.22,
        metalness: 0.86,
      }),
      // Champagne Titanium Chamfer Edge
      titaniumTrimMat: new THREE.MeshStandardMaterial({
        color: new THREE.Color('#B5A184'),
        roughness: 0.12,
        metalness: 0.98,
      }),
      // Brushed 316L Stainless Steel Fasteners (Lathe finish)
      fastenerMat: new THREE.MeshStandardMaterial({
        color: new THREE.Color('#D8DCDE'),
        roughness: 0.08,
        metalness: 0.99,
      }),
      // CNC Drive Hub (Matte Obsidian with subtle sheen)
      hubChassisMat: new THREE.MeshStandardMaterial({
        color: new THREE.Color('#141618'),
        roughness: 0.18,
        metalness: 0.92,
      }),
      // Recessed LED Channel (Dark polycarbonate bed)
      ledChannelMat: new THREE.MeshStandardMaterial({
        color: new THREE.Color('#0A0C0E'),
        roughness: 0.4,
        metalness: 0.2,
      }),
      // Unlit Micro-LED Diodes (Phosphor-yellow micro chips visible in standby!)
      ledUnlitMat: new THREE.MeshStandardMaterial({
        color: new THREE.Color('#E6D5AC'),
        roughness: 0.3,
        metalness: 0.1,
      }),
      // Active Luminous Micro-LED Emitter (Daylight 6500K with high bloom emission)
      ledLitMat: new THREE.MeshBasicMaterial({
        color: new THREE.Color('#FFFFFF'),
      }),
      // Soft Frosted Polycarbonate Diffuser Strip
      diffuserMat: new THREE.MeshStandardMaterial({
        color: new THREE.Color('#F0ECE1'),
        roughness: 0.15,
        metalness: 0.05,
        transparent: true,
        opacity: 0.88,
      }),
      // Copper Electromagnetic Stator Windings
      copperCoilMat: new THREE.MeshStandardMaterial({
        color: new THREE.Color('#C97D50'),
        roughness: 0.2,
        metalness: 0.92,
      }),
      // Matte Black FR4 Multi-Layer PCB
      pcbMat: new THREE.MeshStandardMaterial({
        color: new THREE.Color('#161A1D'),
        roughness: 0.35,
        metalness: 0.3,
      }),
      // Motion Blur Ghost Blade Material (Additive blending for persistence of vision)
      motionBlurMat: new THREE.MeshBasicMaterial({
        color: new THREE.Color('#B5A184'),
        transparent: true,
        opacity: 0.12,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      }),
      // Luminous Persistence Light Sweep (Simulates spinning LED light sheet)
      persistenceSheetMat: new THREE.MeshBasicMaterial({
        color: new THREE.Color('#4DA6FF'),
        transparent: true,
        opacity: 0.18,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      }),
    };
  }, []);

  const currentExplosion = exploded ? Math.max(0.01, explodedProgress) : 0;
  const normalizedRpm = Math.max(0, rpm);

  // Real-time animation loop for high-speed rotation and motion-blur phasing
  useFrame((_, delta) => {
    if (rotorRef.current) {
      if (currentExplosion < 0.08) {
        const rotRadPerSec = (normalizedRpm / 60) * Math.PI * 2;
        rotorRef.current.rotation.z += rotRadPerSec * delta;

        // Trailing ghost rotors for photorealistic persistence of vision motion blur
        if (ghostRotor1Ref.current) {
          ghostRotor1Ref.current.rotation.z = rotorRef.current.rotation.z - (normalizedRpm / 1200) * 0.12;
        }
        if (ghostRotor2Ref.current) {
          ghostRotor2Ref.current.rotation.z = rotorRef.current.rotation.z - (normalizedRpm / 1200) * 0.24;
        }
        if (ghostRotor3Ref.current) {
          ghostRotor3Ref.current.rotation.z = rotorRef.current.rotation.z - (normalizedRpm / 1200) * 0.36;
        }
      } else {
        // When exploded, ease smoothly into a 45° X-pose
        rotorRef.current.rotation.z = THREE.MathUtils.lerp(
          rotorRef.current.rotation.z,
          Math.PI / 4,
          delta * 4
        );
      }
    }
  });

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

  // Pre-generate positions for 28 individual micro-LED phosphor dies per blade
  const ledPositions = useMemo(() => {
    const list: number[] = [];
    // From inner arm shoulder (y = -0.45) to tip (y = 0.70)
    for (let i = 0; i < 28; i++) {
      const y = -0.42 + i * 0.040;
      list.push(y);
    }
    return list;
  }, []);

  /**
   * Renders one of the 4 precision-sculpted aerodynamic arms:
   * - Cast root bracket with countersunk fastener pockets.
   * - Stepped shoulder matching the physical reference photos.
   * - Recessed channel with individual micro-LED phosphor dies.
   * - Frosted diffuser cover strip.
   * - Champagne titanium chamfer perimeter trim.
   * - Aerodynamic curved winglet tip cap.
   */
  const renderMasterBlade = (
    compId: string,
    nodeName: string,
    angleRad: number,
    label: string,
    isGhost = false,
    _opacity = 1
  ) => {
    const offset = getOffset(compId);
    const isSelected = selectedComponentId === compId;

    return (
      <group
        key={compId + (isGhost ? '_ghost' : '')}
        name={nodeName}
        position={offset}
        rotation={[0, 0, angleRad]}
      >
        <group position={[0, 0.95, 0]}>
          {/* Main Aerofoil Arm in Obsidian Black Anodized Composite */}
          <mesh
            name={`${nodeName}_Arm`}
            material={isGhost ? materials.motionBlurMat : materials.bladeChassisMat}
            castShadow={!isGhost}
            receiveShadow={!isGhost}
          >
            <boxGeometry args={[0.130, 1.48, 0.024]} />
          </mesh>

          {/* Stepped Shoulder: Wider Cast Aluminum Root (As in physical product photos) */}
          <mesh
            name={`${nodeName}_RootBracket`}
            position={[0, -0.62, 0.005]}
            material={isGhost ? materials.motionBlurMat : materials.bladeChassisMat}
            castShadow={!isGhost}
            receiveShadow={!isGhost}
          >
            <boxGeometry args={[0.185, 0.28, 0.034]} />
          </mesh>

          {/* Beveled Champagne Titanium Chamfer Edge along Stepped Shoulder */}
          <mesh
            name={`${nodeName}_TitaniumChamfer`}
            position={[0, -0.62, 0.018]}
            material={isGhost ? materials.motionBlurMat : materials.titaniumTrimMat}
          >
            <boxGeometry args={[0.192, 0.286, 0.008]} />
          </mesh>

          {/* Longitudinal Beveled Edges catching rim light glints */}
          <mesh
            name={`${nodeName}_SideBevelLeft`}
            position={[-0.066, 0.12, 0.003]}
            material={isGhost ? materials.motionBlurMat : materials.titaniumTrimMat}
          >
            <boxGeometry args={[0.006, 1.22, 0.016]} />
          </mesh>
          <mesh
            name={`${nodeName}_SideBevelRight`}
            position={[0.066, 0.12, 0.003]}
            material={isGhost ? materials.motionBlurMat : materials.titaniumTrimMat}
          >
            <boxGeometry args={[0.006, 1.22, 0.016]} />
          </mesh>

          {/* 316L Stainless Socket Head Cap Screws (Countersunk into blade root) */}
          {!isGhost && (
            <>
              <mesh
                name={`${nodeName}_Screw_A`}
                position={[-0.054, -0.66, 0.026]}
                material={materials.fastenerMat}
              >
                <cylinderGeometry args={[0.014, 0.014, 0.018, 6]} />
              </mesh>
              <mesh
                name={`${nodeName}_Screw_B`}
                position={[0.054, -0.66, 0.026]}
                material={materials.fastenerMat}
              >
                <cylinderGeometry args={[0.014, 0.014, 0.018, 6]} />
              </mesh>
            </>
          )}

          {/* Recessed Centerline LED Bed Channel */}
          <mesh
            name={`${nodeName}_LEDChannel`}
            position={[0, 0.04, 0.013]}
            material={materials.ledChannelMat}
          >
            <boxGeometry args={[0.026, 1.48, 0.006]} />
          </mesh>

          {/* Individual Micro-LED Phosphor Chips (Visible when stationary / standby!) */}
          {!isGhost && (
            <group position={[0, 0.04, 0.017]}>
              {ledPositions.map((yPos, idx) => (
                <mesh
                  key={idx}
                  position={[0, yPos, 0]}
                  material={normalizedRpm > 150 ? materials.ledLitMat : materials.ledUnlitMat}
                >
                  <boxGeometry args={[0.014, 0.014, 0.004]} />
                </mesh>
              ))}
            </group>
          )}

          {/* Frosted Polycarbonate Optical Diffuser Lens Strip */}
          <mesh
            name={`${nodeName}_Diffuser`}
            position={[0, 0.04, 0.021]}
            material={normalizedRpm > 150 ? materials.ledLitMat : materials.diffuserMat}
          >
            <boxGeometry args={[0.020, 1.48, 0.004]} />
          </mesh>

          {/* Aerodynamic Winglet Tip Cap */}
          <mesh
            name={`${nodeName}_WingletTip`}
            position={[0, 0.74, 0]}
            material={isGhost ? materials.motionBlurMat : materials.bladeChassisMat}
          >
            <cylinderGeometry args={[0.065, 0.065, 0.024, 24]} />
          </mesh>
          <mesh
            name={`${nodeName}_TipBevel`}
            position={[0, 0.74, 0.007]}
            material={isGhost ? materials.motionBlurMat : materials.titaniumTrimMat}
          >
            <cylinderGeometry args={[0.067, 0.067, 0.010, 24]} />
          </mesh>
        </group>

        {/* 3D Dynamic Coordinate Hotspot with Leader Line in Exploded Mode */}
        {currentExplosion > 0.35 && !isGhost && (
          <Html position={[0, 1.25, 0.15]} center distanceFactor={6}>
            <div className="flex flex-col items-center">
              <button
                onClick={(e) => handleHotspotClick(e, compId)}
                className={`group flex items-center gap-2 px-3.5 py-1.5 rounded-full backdrop-blur-xl transition-all cursor-pointer shadow-xl ${
                  isSelected
                    ? 'bg-[#B5A184] text-[#17191B] font-bold shadow-[0_4px_20px_rgba(181,161,132,0.5)]'
                    : 'bg-[#17191B]/95 text-[#F3F1EB] border border-[#B5A184]/40 hover:border-[#B5A184]'
                }`}
              >
                <span className={`w-2 h-2 rounded-full ${isSelected ? 'bg-[#17191B]' : 'bg-[#B5A184]'}`} />
                <span className="text-[10px] font-mono font-bold uppercase tracking-widest whitespace-nowrap">
                  {label}
                </span>
              </button>
              {/* Hairline 3D Leader Line to Anchor */}
              <div className="w-[1px] h-6 bg-gradient-to-b from-[#B5A184]/60 to-transparent mt-1" />
            </div>
          </Html>
        )}
      </group>
    );
  };

  return (
    <group name="HologramFan_Master" position={[0, 0, 0]}>
      {/* ===================================================
          1. ROTATING ASSEMBLY & MULTI-PASS MOTION BLUR
         =================================================== */}

      {/* Primary Physical Rotor */}
      <group ref={rotorRef} name="Rotor_Assembly">
        {renderMasterBlade('blade_top_right', 'Blade_01_TopRight', Math.PI * 0.25, 'Blade 01 · Alpha')}
        {renderMasterBlade('blade_bottom_right', 'Blade_02_BottomRight', Math.PI * 0.75, 'Blade 02 · Beta')}
        {renderMasterBlade('blade_bottom_left', 'Blade_03_BottomLeft', Math.PI * 1.25, 'Blade 03 · Gamma')}
        {renderMasterBlade('blade_top_left', 'Blade_04_TopLeft', Math.PI * 1.75, 'Blade 04 · Delta')}

        {/* Central Drive Hub (CNC Anodized Aluminum with Lathe Rings) */}
        <group name="Hub_Cap" position={getOffset('hub_cap')}>
          {/* Main Cylindrical CNC Hub Bell */}
          <mesh material={materials.hubChassisMat} castShadow receiveShadow>
            <cylinderGeometry args={[0.44, 0.46, 0.17, 48]} />
          </mesh>

          {/* Concentric Champagne Titanium Dial Ring */}
          <mesh position={[0, 0, 0.088]} material={materials.titaniumTrimMat}>
            <torusGeometry args={[0.40, 0.012, 16, 64]} />
          </mesh>

          {/* Stator Face Plate */}
          <mesh position={[0, 0, 0.096]} material={materials.hubChassisMat}>
            <cylinderGeometry args={[0.25, 0.27, 0.045, 40]} />
          </mesh>

          {/* Chronograph Style Center Medallion */}
          <mesh position={[0, 0, 0.122]} material={materials.titaniumTrimMat}>
            <cylinderGeometry args={[0.082, 0.082, 0.02, 32]} />
          </mesh>
          <mesh position={[0, 0, 0.134]} material={materials.fastenerMat}>
            <cylinderGeometry args={[0.048, 0.048, 0.01, 32]} />
          </mesh>

          {/* 8 Perimeter Fastener Hex Bolts (2 for each arm root clamp) */}
          {[
            Math.PI * 0.22, Math.PI * 0.28,
            Math.PI * 0.72, Math.PI * 0.78,
            Math.PI * 1.22, Math.PI * 1.28,
            Math.PI * 1.72, Math.PI * 1.78,
          ].map((ang, i) => (
            <mesh
              key={i}
              name={`Hub_Bolt_${i + 1}`}
              position={[Math.cos(ang) * 0.33, Math.sin(ang) * 0.33, 0.096]}
              rotation={[0, 0, ang]}
              material={materials.fastenerMat}
            >
              <cylinderGeometry args={[0.015, 0.015, 0.024, 6]} />
            </mesh>
          ))}

          {/* Hub Hotspot Callout in Exploded Mode */}
          {currentExplosion > 0.35 && (
            <Html position={[0, 0, 0.25]} center distanceFactor={6}>
              <div className="flex flex-col items-center">
                <button
                  onClick={(e) => handleHotspotClick(e, 'hub_cap')}
                  className={`group flex items-center gap-2 px-3.5 py-1.5 rounded-full backdrop-blur-xl transition-all cursor-pointer shadow-xl ${
                    selectedComponentId === 'hub_cap'
                      ? 'bg-[#B5A184] text-[#17191B] font-bold shadow-[0_4px_20px_rgba(181,161,132,0.5)]'
                      : 'bg-[#17191B]/95 text-[#F3F1EB] border border-[#B5A184]/40 hover:border-[#B5A184]'
                  }`}
                >
                  <span className="w-2 h-2 rounded-full bg-[#B5A184]" />
                  <span className="text-[10px] font-mono font-bold uppercase tracking-widest whitespace-nowrap">
                    CNC Drive Hub
                  </span>
                </button>
                <div className="w-[1px] h-6 bg-gradient-to-b from-[#B5A184]/60 to-transparent mt-1" />
              </div>
            </Html>
          )}
        </group>
      </group>

      {/* Multi-Pass Directional Motion Blur (Ghost Rotors Active During Spin-up) */}
      {normalizedRpm > 250 && currentExplosion < 0.1 && (
        <>
          <group ref={ghostRotor1Ref} name="GhostRotor_Pass1">
            {renderMasterBlade('blade_top_right', 'Ghost1_01', Math.PI * 0.25, '', true, 0.4)}
            {renderMasterBlade('blade_bottom_right', 'Ghost1_02', Math.PI * 0.75, '', true, 0.4)}
            {renderMasterBlade('blade_bottom_left', 'Ghost1_03', Math.PI * 1.25, '', true, 0.4)}
            {renderMasterBlade('blade_top_left', 'Ghost1_04', Math.PI * 1.75, '', true, 0.4)}
          </group>
          <group ref={ghostRotor2Ref} name="GhostRotor_Pass2">
            {renderMasterBlade('blade_top_right', 'Ghost2_01', Math.PI * 0.25, '', true, 0.25)}
            {renderMasterBlade('blade_bottom_right', 'Ghost2_02', Math.PI * 0.75, '', true, 0.25)}
            {renderMasterBlade('blade_bottom_left', 'Ghost2_03', Math.PI * 1.25, '', true, 0.25)}
            {renderMasterBlade('blade_top_left', 'Ghost2_04', Math.PI * 1.75, '', true, 0.25)}
          </group>
          <group ref={ghostRotor3Ref} name="GhostRotor_Pass3">
            {renderMasterBlade('blade_top_right', 'Ghost3_01', Math.PI * 0.25, '', true, 0.15)}
            {renderMasterBlade('blade_bottom_right', 'Ghost3_02', Math.PI * 0.75, '', true, 0.15)}
            {renderMasterBlade('blade_bottom_left', 'Ghost3_03', Math.PI * 1.25, '', true, 0.15)}
            {renderMasterBlade('blade_top_left', 'Ghost3_04', Math.PI * 1.75, '', true, 0.15)}
          </group>
        </>
      )}

      {/* Persistence of Vision (POV) Luminous Motion Disc (High-Speed Blur) */}
      {normalizedRpm > 400 && currentExplosion < 0.15 && (
        <group position={[0, 0, 0.02]}>
          {/* Subtle Outer Persistence Blur Disc */}
          <mesh>
            <ringGeometry args={[0.38, 1.78, 64]} />
            <meshBasicMaterial
              color="#FFFFFF"
              transparent
              opacity={Math.min(0.08, (normalizedRpm / 1200) * 0.08)}
              side={THREE.DoubleSide}
              blending={THREE.AdditiveBlending}
              depthWrite={false}
            />
          </mesh>

          {/* Electronic Blue LED Sweeps */}
          <mesh rotation={[0, 0, Math.PI * 0.1]}>
            <ringGeometry args={[0.55, 1.72, 48]} />
            <meshBasicMaterial
              color="#0066FF"
              transparent
              opacity={Math.min(0.12, (normalizedRpm / 1200) * 0.12)}
              side={THREE.DoubleSide}
              blending={THREE.AdditiveBlending}
              depthWrite={false}
            />
          </mesh>
        </group>
      )}

      {/* ===================================================
          2. INTERNAL MOTOR & ELECTRONICS (EXPLODED ANATOMY)
         =================================================== */}

      {/* Brushless Electromagnetic Motor Assembly */}
      <group name="Motor_Assembly" position={getOffset('motor_assembly')}>
        <mesh position={[0, 0, -0.16]} material={materials.hubChassisMat} castShadow>
          <cylinderGeometry args={[0.39, 0.39, 0.25, 40]} />
        </mesh>

        {/* 12 Pure Copper Wire Stator Windings */}
        {currentExplosion > 0.15 && (
          <group position={[0, 0, -0.16]}>
            {[...Array(12)].map((_, i) => {
              const a = (i / 12) * Math.PI * 2;
              return (
                <mesh
                  key={i}
                  name={`Stator_Coil_${i + 1}`}
                  position={[Math.cos(a) * 0.27, Math.sin(a) * 0.27, 0]}
                  material={materials.copperCoilMat}
                >
                  <boxGeometry args={[0.075, 0.075, 0.20]} />
                </mesh>
              );
            })}
          </group>
        )}

        {/* Polished Hardened Steel Drive Shaft */}
        <mesh position={[0, 0, 0.02]} material={materials.fastenerMat}>
          <cylinderGeometry args={[0.046, 0.046, 0.32, 24]} />
        </mesh>

        {currentExplosion > 0.35 && (
          <Html position={[0.45, 0, -0.16]} center distanceFactor={6}>
            <div className="flex flex-col items-center">
              <button
                onClick={(e) => handleHotspotClick(e, 'motor_assembly')}
                className={`group flex items-center gap-2 px-3.5 py-1.5 rounded-full backdrop-blur-xl transition-all cursor-pointer shadow-xl ${
                  selectedComponentId === 'motor_assembly'
                    ? 'bg-[#B5A184] text-[#17191B] font-bold shadow-[0_4px_20px_rgba(181,161,132,0.5)]'
                    : 'bg-[#17191B]/95 text-[#F3F1EB] border border-[#B5A184]/40 hover:border-[#B5A184]'
                }`}
              >
                <span className="w-2 h-2 rounded-full bg-[#B5A184]" />
                <span className="text-[10px] font-mono font-bold uppercase tracking-widest whitespace-nowrap">
                  BLDC Mag-Lev Motor
                </span>
              </button>
              <div className="w-[1px] h-6 bg-gradient-to-b from-[#B5A184]/60 to-transparent mt-1" />
            </div>
          </Html>
        )}
      </group>

      {/* Control PCB Motherboard */}
      <group name="Control_PCB" position={getOffset('control_pcb')}>
        <mesh position={[0, 0, -0.32]} material={materials.pcbMat}>
          <cylinderGeometry args={[0.36, 0.36, 0.022, 40]} />
        </mesh>
        {/* Main Video Processing Microprocessor */}
        <mesh position={[0.08, 0.08, -0.30]} material={materials.hubChassisMat}>
          <boxGeometry args={[0.11, 0.11, 0.025]} />
        </mesh>
        {/* Memory Flash Chip */}
        <mesh position={[-0.10, -0.06, -0.30]} material={materials.titaniumTrimMat}>
          <boxGeometry args={[0.10, 0.07, 0.025]} />
        </mesh>

        {currentExplosion > 0.35 && (
          <Html position={[-0.45, 0, -0.32]} center distanceFactor={6}>
            <div className="flex flex-col items-center">
              <button
                onClick={(e) => handleHotspotClick(e, 'control_pcb')}
                className={`group flex items-center gap-2 px-3.5 py-1.5 rounded-full backdrop-blur-xl transition-all cursor-pointer shadow-xl ${
                  selectedComponentId === 'control_pcb'
                    ? 'bg-[#B5A184] text-[#17191B] font-bold shadow-[0_4px_20px_rgba(181,161,132,0.5)]'
                    : 'bg-[#17191B]/95 text-[#F3F1EB] border border-[#B5A184]/40 hover:border-[#B5A184]'
                }`}
              >
                <span className="w-2 h-2 rounded-full bg-[#B9BEC1]" />
                <span className="text-[10px] font-mono font-bold uppercase tracking-widest whitespace-nowrap">
                  Logic & Video Core
                </span>
              </button>
              <div className="w-[1px] h-6 bg-gradient-to-b from-[#B5A184]/60 to-transparent mt-1" />
            </div>
          </Html>
        )}
      </group>

      {/* Heavy-Duty Cast Aluminum Mounting Flange */}
      <group name="Mounting_Chassis" position={getOffset('mounting_chassis')}>
        <mesh position={[0, 0, -0.46]} material={materials.hubChassisMat} castShadow>
          <cylinderGeometry args={[0.18, 0.30, 0.24, 32]} />
        </mesh>
        <mesh position={[0, 0, -0.60]} material={materials.hubChassisMat}>
          <cylinderGeometry args={[0.44, 0.44, 0.048, 40]} />
        </mesh>

        {/* 4 Wall/Truss Anchor Bolts */}
        {[0, Math.PI * 0.5, Math.PI, Math.PI * 1.5].map((ang, i) => (
          <mesh
            key={i}
            name={`Anchor_Bolt_${i + 1}`}
            position={[Math.cos(ang) * 0.36, Math.sin(ang) * 0.36, -0.58]}
            material={materials.fastenerMat}
          >
            <cylinderGeometry args={[0.02, 0.02, 0.05, 12]} />
          </mesh>
        ))}

        {currentExplosion > 0.35 && (
          <Html position={[0, -0.50, -0.60]} center distanceFactor={6}>
            <div className="flex flex-col items-center">
              <button
                onClick={(e) => handleHotspotClick(e, 'mounting_chassis')}
                className={`group flex items-center gap-2 px-3.5 py-1.5 rounded-full backdrop-blur-xl transition-all cursor-pointer shadow-xl ${
                  selectedComponentId === 'mounting_chassis'
                    ? 'bg-[#B5A184] text-[#17191B] font-bold shadow-[0_4px_20px_rgba(181,161,132,0.5)]'
                    : 'bg-[#17191B]/95 text-[#F3F1EB] border border-[#B5A184]/40 hover:border-[#B5A184]'
                }`}
              >
                <span className="w-2 h-2 rounded-full bg-[#B5A184]" />
                <span className="text-[10px] font-mono font-bold uppercase tracking-widest whitespace-nowrap">
                  Cast Anchor Flange
                </span>
              </button>
              <div className="w-[1px] h-6 bg-gradient-to-b from-[#B5A184]/60 to-transparent mt-1" />
            </div>
          </Html>
        )}
      </group>
    </group>
  );
};
