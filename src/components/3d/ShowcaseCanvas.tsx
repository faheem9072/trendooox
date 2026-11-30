import React, { useRef, useEffect } from 'react';
import { Canvas, useThree, useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import { HologramFan3D } from './HologramFan3D';
import { HologramDisplayPOV, type HologramPresetType } from './HologramDisplayPOV';
import {
  PRODUCTS_CONFIG,
  type ExplodedComponent,
  type CameraPreset,
} from '../../config/products';

// Spline keyframes for the cinematic product commercial film
const CINEMATIC_SPLINE_KEYFRAMES = [
  // 0.00: Standby - Full Product Commercial Beauty Shot
  { progress: 0.00, pos: [0, 0, 4.4], target: [0, 0, 0], fov: 40 },
  // 0.20: Macro Approach - Moving close into the Drive Hub & Fasteners
  { progress: 0.20, pos: [0.38, 0.18, 1.45], target: [0, 0.05, 0], fov: 32 },
  // 0.40: Sweep along Blade Profile & Micro-LED Track
  { progress: 0.40, pos: [0.85, 0.95, 2.1], target: [0.4, 0.5, 0], fov: 34 },
  // 0.60: Spin-Up - 3/4 Dynamic Isometric Perspective (Motion Blur Active)
  { progress: 0.60, pos: [2.2, 0.85, 3.1], target: [0, 0, 0], fov: 36 },
  // 0.80: Hologram Mode - Frontal POV Immersion (Volumetric 3D floating image)
  { progress: 0.80, pos: [0, -0.05, 3.4], target: [0, 0.05, 0.4], fov: 38 },
  // 1.00: Exploded View - Elevated 35° Engineering Anatomy
  { progress: 1.00, pos: [1.8, 1.4, 3.6], target: [0, 0, 0], fov: 36 },
];

function interpolateCinematicCamera(p: number) {
  const clamped = Math.max(0, Math.min(1, p));
  let i = 0;
  while (i < CINEMATIC_SPLINE_KEYFRAMES.length - 1 && clamped > CINEMATIC_SPLINE_KEYFRAMES[i + 1].progress) {
    i++;
  }
  const k1 = CINEMATIC_SPLINE_KEYFRAMES[i];
  const k2 = CINEMATIC_SPLINE_KEYFRAMES[Math.min(i + 1, CINEMATIC_SPLINE_KEYFRAMES.length - 1)];

  const span = k2.progress - k1.progress;
  const localT = span <= 0 ? 0 : (clamped - k1.progress) / span;
  // Smooth cubic easing
  const easeT = localT * localT * (3 - 2 * localT);

  return {
    x: THREE.MathUtils.lerp(k1.pos[0], k2.pos[0], easeT),
    y: THREE.MathUtils.lerp(k1.pos[1], k2.pos[1], easeT),
    z: THREE.MathUtils.lerp(k1.pos[2], k2.pos[2], easeT),
    tx: THREE.MathUtils.lerp(k1.target[0], k2.target[0], easeT),
    ty: THREE.MathUtils.lerp(k1.target[1], k2.target[1], easeT),
    tz: THREE.MathUtils.lerp(k1.target[2], k2.target[2], easeT),
    fov: THREE.MathUtils.lerp(k1.fov, k2.fov, easeT),
  };
}

// Camera Controller with subtle optical micro-vibration during high-speed spin
const CameraController: React.FC<{
  preset: CameraPreset;
  selectedComponent: ExplodedComponent | null;
  exploded: boolean;
  isScrollMode: boolean;
  scrollProgress: number;
  vibrationIntensity: number;
}> = ({ preset, selectedComponent, exploded, isScrollMode, scrollProgress, vibrationIntensity }) => {
  const { camera } = useThree();
  const targetPos = useRef<THREE.Vector3>(new THREE.Vector3(...preset.position));
  const targetLook = useRef<THREE.Vector3>(new THREE.Vector3(...preset.target));

  useEffect(() => {
    if (!isScrollMode) {
      if (selectedComponent && exploded) {
        const [hx, hy, hz] = selectedComponent.hotspotPos;
        const [ox, oy, oz] = selectedComponent.explodedOffset;
        targetLook.current.set(hx + ox, hy + oy, hz + oz);
        targetPos.current.set(hx + ox + 1.2, hy + oy + 0.8, hz + oz + 2.0);
      } else {
        targetPos.current.set(...preset.position);
        targetLook.current.set(...preset.target);
      }
    }
  }, [preset, selectedComponent, exploded, isScrollMode]);

  useFrame((state, delta) => {
    const perspCam = camera as THREE.PerspectiveCamera;
    const time = state.clock.getElapsedTime();

    if (isScrollMode) {
      const interp = interpolateCinematicCamera(scrollProgress);
      // Add micro-vibration when motor accelerates
      const vibX = vibrationIntensity > 0 ? (Math.sin(time * 48) * 0.006 * vibrationIntensity) : 0;
      const vibY = vibrationIntensity > 0 ? (Math.cos(time * 54) * 0.006 * vibrationIntensity) : 0;

      targetPos.current.set(interp.x + vibX, interp.y + vibY, interp.z);
      targetLook.current.set(interp.tx, interp.ty, interp.tz);

      if (perspCam.fov) {
        perspCam.fov = THREE.MathUtils.lerp(perspCam.fov, interp.fov, delta * 3.5);
        perspCam.updateProjectionMatrix();
      }
    }

    camera.position.lerp(targetPos.current, delta * 3.8);
    camera.lookAt(targetLook.current);
  });

  return null;
};

// Subtle Luxury Micro-Specular Dust Particles
const StudioAmbientParticles: React.FC<{ isDark: boolean }> = ({ isDark }) => {
  const pointsRef = useRef<THREE.Points>(null);

  const [positions, colors] = React.useMemo(() => {
    const count = 75;
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const colorChampagne = new THREE.Color('#B5A184');
    const colorSilver = new THREE.Color('#D8DCDE');

    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 8;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 6;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 6;

      const c = Math.random() < 0.6 ? colorChampagne : colorSilver;
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
    }
    return [pos, col];
  }, []);

  useFrame((_, delta) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y += delta * 0.02;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.028}
        vertexColors
        transparent
        opacity={isDark ? 0.4 : 0.22}
        depthWrite={false}
      />
    </points>
  );
};

export interface ShowcaseCanvasProps {
  cameraPresetKey: 'hero' | 'front' | 'side' | 'top' | 'closeUp' | 'exploded';
  exploded: boolean;
  explodedProgress: number;
  selectedComponent: ExplodedComponent | null;
  onSelectComponent: (comp: ExplodedComponent | null) => void;
  // Fan dynamics
  fanRpm: number;
  holoMode: HologramPresetType;
  showHolo: boolean;
  holoIntensity: number;
  // Cinematic scroll mode
  isScrollMode?: boolean;
  scrollProgress?: number;
  vibrationIntensity?: number;
}

export const ShowcaseCanvas: React.FC<ShowcaseCanvasProps> = ({
  cameraPresetKey = 'hero',
  exploded = false,
  explodedProgress = 0,
  selectedComponent = null,
  onSelectComponent,
  fanRpm = 0,
  holoMode = 'planet',
  showHolo = true,
  holoIntensity = 1.0,
  isScrollMode = false,
  scrollProgress = 0,
  vibrationIntensity = 0,
}) => {
  const activeConfig = PRODUCTS_CONFIG.fan;
  const currentPreset = activeConfig.cameraPresets[cameraPresetKey] || activeConfig.cameraPresets.hero;
  const isDarkEnvironment = exploded || (isScrollMode && scrollProgress > 0.55);

  return (
    <div className={`relative w-full h-full select-none transition-colors duration-700 ${
      isDarkEnvironment ? 'bg-[#111315]' : 'bg-[#F3F1EB]'
    }`}>
      <Canvas
        shadows
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        camera={{ position: currentPreset.position, fov: currentPreset.fov }}
        className="w-full h-full"
      >
        {/* Dynamic Commercial Camera Controller */}
        <CameraController
          preset={currentPreset}
          selectedComponent={selectedComponent}
          exploded={exploded}
          isScrollMode={isScrollMode}
          scrollProgress={scrollProgress}
          vibrationIntensity={vibrationIntensity}
        />

        {/* Orbit Controls (Enabled when user switches to Free Drag mode) */}
        <OrbitControls
          enabled={!isScrollMode}
          enablePan={false}
          enableDamping
          dampingFactor={0.06}
          minDistance={1.5}
          maxDistance={7.0}
          maxPolarAngle={Math.PI * 0.85}
          minPolarAngle={Math.PI * 0.15}
        />

        {/* ===================================================
            PHOTOREALISTIC COMMERCIAL STUDIO LIGHTING
           =================================================== */}
        {/* Soft Ambient Fill */}
        <ambientLight
          intensity={isDarkEnvironment ? 0.7 : 1.15}
          color={isDarkEnvironment ? '#1D2126' : '#F3F1EB'}
        />

        {/* Key Studio Softbox Light */}
        <directionalLight
          position={[4, 6, 5]}
          intensity={isDarkEnvironment ? 2.6 : 3.0}
          color="#FFFFFF"
          castShadow
          shadow-mapSize={[1024, 1024]}
          shadow-camera-near={0.5}
          shadow-camera-far={15}
          shadow-camera-left={-3}
          shadow-camera-right={3}
          shadow-camera-top={3}
          shadow-camera-bottom={-3}
          shadow-bias={-0.0001}
        />

        {/* Fill Light (Soft Warm Ivory) */}
        <directionalLight
          position={[-5, 2.5, 3]}
          intensity={1.3}
          color={isDarkEnvironment ? '#656A70' : '#EFECE6'}
        />

        {/* Champagne Titanium Rim Light (Skims blade chamfers and fastener edges) */}
        <directionalLight
          position={[0, -2.5, -4.5]}
          intensity={isDarkEnvironment ? 3.0 : 2.2}
          color="#B5A184"
        />

        {/* Dynamic Blue Emitter Bounce Light (Active when spinning) */}
        {fanRpm > 200 && (
          <pointLight
            position={[0, 0, 0.8]}
            intensity={Math.min(2.2, (fanRpm / 1200) * 2.2)}
            color="#38BDF8"
            distance={4.5}
          />
        )}

        {/* Studio Ambient Dust Particles */}
        <StudioAmbientParticles isDark={isDarkEnvironment} />

        {/* ===================================================
            PRODUCT 3D MODELS (Suspense Protected)
           =================================================== */}
        <React.Suspense fallback={null}>
          <group position={[0, 0, 0]}>
            {/* The Physical 4-Blade Fan */}
            <HologramFan3D
              rpm={fanRpm}
              exploded={exploded}
              explodedProgress={explodedProgress}
              selectedComponentId={selectedComponent?.id || null}
              onSelectComponent={onSelectComponent}
              components={activeConfig.explodedComponents}
              showHolo={showHolo}
              holoMode={holoMode}
            />

            {/* The True POV Volumetric Floating Hologram Emitter */}
            {showHolo && fanRpm > 250 && (
              <HologramDisplayPOV
                activePreset={holoMode}
                intensity={holoIntensity}
                rpm={fanRpm}
              />
            )}
          </group>
        </React.Suspense>
      </Canvas>
    </div>
  );
};
