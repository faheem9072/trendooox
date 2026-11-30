# 3D Model Replacement & Asset Guide

This directory holds the 3D model assets for the **TRENDOOOX Premium 3D Interactive Showcase**.

## File Conventions

To replace the procedural placeholder 3D models with your own production GLB/GLTF 3D models:

1. **Four-Blade 3D Hologram LED Fan**:
   - File Name: `hologram-fan.glb`
   - Location: `public/models/hologram-fan.glb`
   - Requirements:
     - Center origin at the center of the motor drive hub `(0, 0, 0)`.
     - Face forward along positive Z-axis.
     - Recommended units: meters (diameter ~ 0.48m).
     - Component mesh naming for exploded view animations:
       - `Blade_Top_Right`
       - `Blade_Bottom_Right`
       - `Blade_Bottom_Left`
       - `Blade_Top_Left`
       - `Hub_Cap`
       - `Motor_Body`
       - `PCB_Electronics`
       - `Mount_Flange`

2. **Professional 35W LED Projection Spotlight Lamp**:
   - File Name: `led-projector.glb`
   - Location: `public/models/led-projector.glb`
   - Requirements:
     - Center origin at the pivot center of the dual-axis bracket `(0, 0, 0)`.
     - Lens pointing forward along positive Z-axis.
     - Component mesh naming for exploded view animations:
       - `Front_Lens` (or material named `Lens_Glass` for transmission optics)
       - `Focus_Barrel`
       - `Gobo_Slot`
       - `Cooling_Body` (Ribbed aluminum chassis)
       - `LED_Emitter`
       - `Bracket_U`
       - `Base_Flange`
       - `Power_Gland`

## Fallback Behavior

When `hologram-fan.glb` or `led-projector.glb` are not detected in this folder, the application automatically mounts the high-fidelity procedural Three.js / React Three Fiber models that accurately reflect the geometry, materials, and proportions of the uploaded reference images:
- Real-time 0–1200 RPM tachometer rotation and persistence-of-vision visual blur.
- Exploded view animations with interactive component hotspots and descriptions.
- Volumetric optical projection beam and holographic 3D visuals.
- Multi-angle camera views (Hero, Front, Profile, Overhead, Macro Close-Up, Exploded).

## Modifying Configurations

All model scales, initial rotations, camera positions, hotspot descriptions, and specifications can be edited directly in:
`src/config/products.ts`
