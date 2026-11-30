// =====================================================================
// CENTRALIZED PRODUCT CONFIGURATION SYSTEM
// =====================================================================
// All product information, model paths, images, descriptions, labels,
// exploded view components, and technical specifications are defined here.
// To replace placeholder 3D models with actual GLB/GLTF files, place
// 'hologram-fan.glb' and 'led-projector.glb' into public/models/.
// =====================================================================

export type ProductId = 'fan' | 'projector';

export interface ExplodedComponent {
  id: string;
  name: string;
  category: string;
  description: string;
  material: string;
  // Exploded displacement offset [x, y, z]
  explodedOffset: [number, number, number];
  // Hotspot anchor position in normal assembled state [x, y, z]
  hotspotPos: [number, number, number];
  specs: { label: string; value: string }[];
}

export interface CameraPreset {
  name: string;
  position: [number, number, number];
  target: [number, number, number];
  fov: number;
}

export interface ProjectionGobo {
  id: string;
  name: string;
  description: string;
  type: 'logo' | 'geometric' | 'advertising' | 'matrix';
  previewColor: string;
}

export interface HologramMode {
  id: string;
  name: string;
  category: string;
  description: string;
  particleColor: string;
  glowColor: string;
}

export interface ProductConfig {
  id: ProductId;
  code: string;
  category: string;
  name: string;
  shortName: string;
  tagline: string;
  price: number;
  currency: string;
  badge: string;
  heroHeadline: string;
  heroSubheadline: string;
  model: {
    glbPath: string;
    scale: number;
    rotation: [number, number, number];
    position: [number, number, number];
  };
  media: {
    primaryImage: string;
    secondaryImage?: string;
    video?: string;
    videoPoster?: string;
    gallery: {
      url: string;
      title: string;
      angle: string;
      caption: string;
    }[];
  };
  cameraPresets: {
    hero: CameraPreset;
    front: CameraPreset;
    side: CameraPreset;
    top: CameraPreset;
    closeUp: CameraPreset;
    exploded: CameraPreset;
  };
  explodedComponents: ExplodedComponent[];
  features: {
    icon: string;
    title: string;
    description: string;
    metric?: string;
  }[];
  specifications: {
    group: string;
    items: { label: string; value: string }[];
  }[];
  useCases: {
    title: string;
    industry: string;
    description: string;
    highlight: string;
  }[];
}

export const PRODUCTS_CONFIG: Record<ProductId, ProductConfig> = {
  fan: {
    id: 'fan',
    code: '01',
    category: 'AERODYNAMIC VOLUMETRIC SYSTEM',
    name: 'TRENDOOOX 4-Blade 3D Hologram LED Fan',
    shortName: 'Hologram Fan',
    tagline: 'High-Density 360° Volumetric Persistence-of-Vision Display',
    price: 18999,
    currency: '₹',
    badge: 'Flagship Holographic Architecture',
    heroHeadline: 'Volumetric Light in Motion.',
    heroSubheadline: 'Experience next-generation persistence-of-vision technology. Balanced aerodynamic X-geometry spins high-density LED arrays to materialize true floating 3D visuals in mid-air.',
    model: {
      glbPath: '/models/hologram-fan.glb',
      scale: 1.0,
      rotation: [0, 0, 0],
      position: [0, 0, 0],
    },
    media: {
      primaryImage: '/images/fan/front.png',
      secondaryImage: '/images/fan/side.png',
      video: '/videos/fan/fan_video.mp4',
      videoPoster: '/images/fan/poster.png',
      gallery: [
        {
          url: '/images/fan/front.png',
          title: 'Direct Symmetrical Front View',
          angle: '0° Frontal Axonometric',
          caption: 'Authentic physical photograph showing four-blade balanced X-architecture with obsidian matte finish and central drive hub.',
        },
        {
          url: '/images/fan/side.png',
          title: 'Dynamic Aerodynamic Angle',
          angle: '45° Elevated Perspective',
          caption: 'Structural perspective showcasing blade aerofoil transitions and high-torque hub mounting assembly.',
        },
        {
          url: '/images/fan/poster.png',
          title: 'Active High-Speed POV Demonstration',
          angle: 'Operational In-Flight View',
          caption: 'Video still capturing full volumetric color rendering of cosmic globe and celestial graphics at 1200 RPM.',
        },
        {
          url: '/images/fan/frame2.png',
          title: 'Volumetric Depth Illumination',
          angle: 'Ambient Lighting Array',
          caption: 'Physical blade LED matrix dispersing ambient photon field with zero horizontal flicker.',
        },
      ],
    },
    cameraPresets: {
      hero: {
        name: 'Hero Cinematic',
        position: [0, 0.5, 4.2],
        target: [0, 0, 0],
        fov: 42,
      },
      front: {
        name: 'Front Orthogonal',
        position: [0, 0, 4.0],
        target: [0, 0, 0],
        fov: 40,
      },
      side: {
        name: 'Aerodynamic Profile',
        position: [3.2, 1.2, 2.5],
        target: [0, 0, 0],
        fov: 42,
      },
      top: {
        name: 'X-Geometry Overhead',
        position: [0, 4.0, 0.1],
        target: [0, 0, 0],
        fov: 45,
      },
      closeUp: {
        name: 'Drive Hub Macro',
        position: [0.8, 0.4, 1.8],
        target: [0, 0, 0],
        fov: 35,
      },
      exploded: {
        name: 'Exploded Architecture',
        position: [2.5, 2.2, 5.0],
        target: [0, 0, 0],
        fov: 48,
      },
    },
    explodedComponents: [
      {
        id: 'blade_top_right',
        name: 'Upper-Right Aerofoil LED Blade',
        category: 'POV Display Element',
        description: 'Tapered aerodynamic wing with integrated high-density linear SMD LED matrix. Engineered for zero flutter at 1200 RPM.',
        material: 'High-Tensile Carbon-Infused Polymer & Copper Substrate',
        explodedOffset: [1.8, 1.8, 0.3],
        hotspotPos: [0.9, 0.9, 0.05],
        specs: [
          { label: 'Pixel Density', value: 'High-Density Linear Array' },
          { label: 'Aerodynamic Profile', value: 'Low-Drag Aerofoil' },
          { label: 'LED Color Depth', value: '24-bit True Color RGB' },
        ],
      },
      {
        id: 'blade_bottom_right',
        name: 'Lower-Right Aerofoil LED Blade',
        category: 'POV Display Element',
        description: 'Balanced counterpart wing delivering continuous refresh rate for flicker-free floating holographic holography.',
        material: 'High-Tensile Carbon-Infused Polymer',
        explodedOffset: [1.8, -1.8, 0.3],
        hotspotPos: [0.9, -0.9, 0.05],
        specs: [
          { label: 'Weight Balance', value: 'Dynamically Trimmed <0.02g' },
          { label: 'Connection', value: 'Reinforced Twin Hex Mount' },
        ],
      },
      {
        id: 'blade_bottom_left',
        name: 'Lower-Left Aerofoil LED Blade',
        category: 'POV Display Element',
        description: 'Synchronized quadrant blade completing the four-axis X-geometry for omnidirectional stereoscopic rendering.',
        material: 'High-Tensile Carbon-Infused Polymer',
        explodedOffset: [-1.8, -1.8, 0.3],
        hotspotPos: [-0.9, -0.9, 0.05],
        specs: [
          { label: 'Refresh Rate', value: 'Up to 30 FPS Volumetric' },
          { label: 'Viewing Angle', value: '178° Ultra-Wide' },
        ],
      },
      {
        id: 'blade_top_left',
        name: 'Upper-Left Aerofoil LED Blade',
        category: 'POV Display Element',
        description: 'Top quadrant aerodynamic blade precision-balanced to minimize acoustic footprint during sustained operation.',
        material: 'High-Tensile Carbon-Infused Polymer',
        explodedOffset: [-1.8, 1.8, 0.3],
        hotspotPos: [-0.9, 0.9, 0.05],
        specs: [
          { label: 'Vibration Index', value: 'Low Harmonics Class A' },
          { label: 'Surface Finish', value: 'Obsidian Matte Anti-Reflective' },
        ],
      },
      {
        id: 'hub_cap',
        name: 'Central Hub Cover & Stator Cap',
        category: 'Chassis Shield',
        description: 'Aerodynamic central cap with circular seam and precision bolt recesses that shield the high-torque rotor bearing.',
        material: 'Anodized Aircraft Aluminum (Matte Obsidian Black)',
        explodedOffset: [0, 0, 1.2],
        hotspotPos: [0, 0, 0.15],
        specs: [
          { label: 'Diameter', value: '120 mm Heavy Hub' },
          { label: 'Fasteners', value: '4× Stainless High-Torque Hex Bolts' },
        ],
      },
      {
        id: 'motor_assembly',
        name: 'Brushless High-Torque Turbine Motor',
        category: 'Kinetic Drive Core',
        description: 'Continuous-duty brushless DC motor delivering linear velocity from 0 to 1200 RPM with whisper-quiet bearing suspension.',
        material: 'Neodymium Rare-Earth Magnets & Silicon Steel Laminations',
        explodedOffset: [0, 0, -0.6],
        hotspotPos: [0, 0, -0.1],
        specs: [
          { label: 'Motor Type', value: 'High-Efficiency Brushless DC' },
          { label: 'Max Velocity', value: '1200 RPM Governed' },
          { label: 'Acoustic Rating', value: '<42 dB Silent Operation' },
        ],
      },
      {
        id: 'control_pcb',
        name: 'Spatial Video Processing Board',
        category: 'Digital Core',
        description: 'Integrated micro-controller handling persistent real-time frame buffering, tachometer feedback, and Wi-Fi transmission.',
        material: 'Multi-Layer Gold-Immersion PCB (FR4)',
        explodedOffset: [0, 0, -1.5],
        hotspotPos: [0, 0, -0.25],
        specs: [
          { label: 'Processor', value: 'Dedicated Real-Time POV Engine' },
          { label: 'Storage', value: 'High-Speed Solid State Storage' },
          { label: 'Wireless', value: 'Built-in Wi-Fi App Transfer' },
        ],
      },
      {
        id: 'mounting_chassis',
        name: 'Heavy-Duty Reinforced Mounting Bracket',
        category: 'Structural Base',
        description: 'Rigid structural mounting plate with vibration-dampened wall/ceiling anchors for permanent architectural installation.',
        material: 'Laser-Cut Hardened Carbon Steel',
        explodedOffset: [0, 0, -2.4],
        hotspotPos: [0, 0, -0.4],
        specs: [
          { label: 'Mounting Style', value: 'Universal Wall/Ceiling/Stand' },
          { label: 'Safety Factor', value: '5× Dynamic Load Certified' },
        ],
      },
    ],
    features: [
      {
        icon: 'Layers',
        title: '360° Volumetric Illusion',
        description: 'High-speed blade rotation creates the psychological persistence of vision, making visuals appear completely floating in thin air.',
        metric: '1200 RPM',
      },
      {
        icon: 'Zap',
        title: 'High-Density LED Arrays',
        description: 'Custom linear SMD LED tracks along each of the four wings produce razor-sharp full-color animations with high contrast.',
        metric: '24-Bit RGB',
      },
      {
        icon: 'Shield',
        title: 'Balanced X-Form Aerodynamics',
        description: 'Symmetrical quad-blade counter-balancing reduces air turbulence and stabilizes vibration across continuous operation.',
        metric: '<0.02g Balance',
      },
      {
        icon: 'Cpu',
        title: 'Real-Time Frame Synchronization',
        description: 'Optical encoder tracks blade angle at microsecond resolution to map each video pixel perfectly in 3D polar space.',
        metric: '100% Flicker-Free',
      },
    ],
    specifications: [
      {
        group: 'Physical & Structural',
        items: [
          { label: 'Configuration', value: '4-Blade Balanced X-Form Architecture' },
          { label: 'Chassis Material', value: 'Carbon-Polymer Blades & Anodized Aluminum Hub' },
          { label: 'Finish', value: 'Obsidian Matte Black' },
          { label: 'Mounting Interface', value: 'Reinforced Circular Mounting Flange' },
          { label: 'Rotor Diameter', value: '480 mm / 18.9 inches' },
        ],
      },
      {
        group: 'Display & Visual',
        items: [
          { label: 'Display Principle', value: 'Persistence-of-Vision (POV) Volumetric Display' },
          { label: 'Color Gamut', value: 'Full Spectrum 24-bit RGB True Color' },
          { label: 'Viewing Angle', value: '178° Omnidirectional' },
          { label: 'Visual Effect', value: 'Floating Borderless 3D Hologram' },
        ],
      },
      {
        group: 'Drive & Acoustics',
        items: [
          { label: 'Motor Type', value: 'Brushless DC High-Torque Motor' },
          { label: 'Operating Speed', value: '0 – 1200 RPM Continuous Control' },
          { label: 'Acoustic Signature', value: 'Whisper-Quiet Dynamic Air Displacement' },
          { label: 'Bearing Type', value: 'Dual Shielded Precision Ball Bearings' },
        ],
      },
    ],
    useCases: [
      {
        title: 'Luxury Retail & Showrooms',
        industry: 'Flagship Stores',
        description: 'Captivate shoppers with floating watches, jewelry, or footwear rotating in mid-air above display tables.',
        highlight: '400% Higher Footfall Dwell Time',
      },
      {
        title: 'Exhibitions & Tech Keynotes',
        industry: 'Event Production',
        description: 'Project illuminated brand logos, futuristic kinetic spheres, and explosive launch animations at scale.',
        highlight: 'Instant Visual Stoppage Power',
      },
      {
        title: 'High-End Architectural Living',
        industry: 'Modern Interior Design',
        description: 'Transform contemporary living rooms with kinetic ambient light rings and floating artistic digital sculptures.',
        highlight: 'Sculptural Art Meets Technology',
      },
    ],
  },

  projector: {
    id: 'projector',
    code: '02',
    category: 'OPTICAL ILLUMINATION SYSTEM',
    name: 'TRENDOOOX Professional 35W LED Projection Spotlight',
    shortName: 'LED Projector',
    tagline: 'Precision 35W Directional Optical Projection with Ribbed Aluminum Heatsink',
    price: 6499,
    currency: '₹',
    badge: 'Architectural Optical Hardware',
    heroHeadline: 'Sculpted Beam. Endless Detail.',
    heroSubheadline: 'Engineered for architectural distinction and high-luminance directional projection. Built around a precision cylindrical optical lens, heavy-duty ribbed cooling body, and dual-pivot mounting bracket.',
    model: {
      glbPath: '/models/led-projector.glb',
      scale: 1.0,
      rotation: [-0.2, 0.4, 0],
      position: [0, -0.2, 0],
    },
    media: {
      primaryImage: '/images/projector/main.png',
      gallery: [
        {
          url: '/images/projector/main.png',
          title: '35W Spotlight Architectural Angle',
          angle: '45° Elevated Profile',
          caption: 'Authentic physical photograph highlighting cylindrical front lens barrel, extruded ribbed aluminum cooling fins, and dual-axis bracket.',
        },
      ],
    },
    cameraPresets: {
      hero: {
        name: 'Hero Cinematic',
        position: [2.2, 1.4, 3.8],
        target: [0, 0, 0],
        fov: 40,
      },
      front: {
        name: 'Front Optical Lens',
        position: [0, 0.3, 3.6],
        target: [0, 0, 0],
        fov: 38,
      },
      side: {
        name: 'Ribbed Body Profile',
        position: [3.8, 0.2, 0],
        target: [0, 0, 0],
        fov: 40,
      },
      top: {
        name: 'Dual-Axis Bracket Top',
        position: [0.2, 3.8, 0.8],
        target: [0, 0, 0],
        fov: 42,
      },
      closeUp: {
        name: 'Optical Glass Element',
        position: [0.8, 0.6, 1.6],
        target: [0, 0.2, 0.5],
        fov: 34,
      },
      exploded: {
        name: 'Exploded Optics',
        position: [3.2, 2.0, 4.2],
        target: [0, 0, 0],
        fov: 46,
      },
    },
    explodedComponents: [
      {
        id: 'front_lens',
        name: 'Precision Cylindrical Optical Lens',
        category: 'Optical System',
        description: 'Ultra-clear coated convex optical glass element engineered to project razor-sharp imagery and focused beams with minimal spherical aberration.',
        material: 'Multi-Coated Optical Glass & Anodized Retention Ring',
        explodedOffset: [0, 0.8, 2.2],
        hotspotPos: [0, 0.3, 0.95],
        specs: [
          { label: 'Lens Diameter', value: '68 mm Cylindrical' },
          { label: 'Transmission', value: '98.5% Anti-Reflective Coated' },
          { label: 'Beam Angle', value: '15° – 30° Focus Throw' },
        ],
      },
      {
        id: 'focus_barrel',
        name: 'Knurled Aluminum Focus Barrel',
        category: 'Optical Housing',
        description: 'Smooth-turning stepped barrel allowing manual micro-focal adjustment to lock sharp projection at any distance.',
        material: 'Diamond-Knurled CNC Aluminum',
        explodedOffset: [0, 0.6, 1.4],
        hotspotPos: [0, 0.2, 0.65],
        specs: [
          { label: 'Adjustment Style', value: 'Rotary Helical Focus' },
          { label: 'Tactile Texture', value: 'Cross-Hatch Diamond Grip' },
        ],
      },
      {
        id: 'gobo_holder',
        name: 'Custom Gobo Pattern Retainer',
        category: 'Optical Aperture',
        description: 'Internal slot designed to house interchangeable laser-cut metal or quartz glass gobos for brand logos and patterns.',
        material: 'Heat-Resistant Stainless Steel Frame',
        explodedOffset: [0, 0.4, 0.8],
        hotspotPos: [0, 0.1, 0.35],
        specs: [
          { label: 'Gobo Size', value: 'Standard Architectural Standard' },
          { label: 'Thermal Resistance', value: 'Up to 300°C Continuous' },
        ],
      },
      {
        id: 'cooling_body',
        name: 'Extruded Ribbed Aluminum Cooling Body',
        category: 'Thermal Architecture',
        description: 'Deep multi-fin extruded heatsink body engineered to dissipate heat continuously without noisy cooling fans.',
        material: 'Extruded 6063-T6 Aerospace Aluminum (Matte Obsidian Black)',
        explodedOffset: [0, 0, 0],
        hotspotPos: [0, 0, 0],
        specs: [
          { label: 'Fin Count', value: '18 Deep Longitudinal Cooling Ribs' },
          { label: 'Thermal Capacity', value: 'Passive Silent Cooling up to 50W' },
          { label: 'Surface Finish', value: 'Hard-Anodized Architectural Black' },
        ],
      },
      {
        id: 'led_module',
        name: '35W High-Luminance Monolithic LED Core',
        category: 'Photonic Source',
        description: 'High-power single-die LED light engine delivering intense directional luminance with exceptional color fidelity (CRI >90).',
        material: 'Ceramic Substrate with Gold Wire Bonding',
        explodedOffset: [0, -0.4, -0.6],
        hotspotPos: [0, 0, -0.1],
        specs: [
          { label: 'Power Rating', value: '35W Calibrated Output' },
          { label: 'Luminous Flux', value: '3,800 Lumens Peak' },
          { label: 'Color Temp', value: '6500K Crisp Daylight / 3000K Warm' },
        ],
      },
      {
        id: 'dual_pivot_bracket',
        name: 'Dual-Axis Articulated Mounting Bracket',
        category: 'Kinetic Hardware',
        description: 'Heavy-duty U-bracket with dual pivot points providing 180° vertical tilt and full horizontal pan locking with thumb screws.',
        material: 'Stamped Heavy-Gauge Carbon Steel',
        explodedOffset: [0, -1.4, -0.4],
        hotspotPos: [0, -0.4, 0],
        specs: [
          { label: 'Tilt Range', value: '180° Continuous Articulation' },
          { label: 'Lock Mechanism', value: 'Dual Heavy-Duty Wing Knobs' },
        ],
      },
      {
        id: 'base_flange',
        name: 'Reinforced Mounting Base Flange',
        category: 'Mounting Base',
        description: 'Solid base plate with multiple keyholes and slot cutouts for direct installation on walls, ceilings, trusses, or floors.',
        material: 'Laser-Cut Hardened Steel Plate',
        explodedOffset: [0, -2.2, -0.6],
        hotspotPos: [0, -0.7, 0],
        specs: [
          { label: 'Anchor Holes', value: 'Multi-Point Universal Slots' },
          { label: 'Weight Support', value: 'Exceeds 10× Fixture Mass' },
        ],
      },
      {
        id: 'power_cable',
        name: 'Industrial Weather-Sealed Cable & Strain Relief',
        category: 'Electrical Interface',
        description: 'Heavy-duty insulated electrical cable exiting via a compression strain-relief gland for durability in commercial venues.',
        material: 'Rubberized High-Flex Insulation & Brass Gland',
        explodedOffset: [0, -1.0, -1.6],
        hotspotPos: [-0.1, -0.3, -0.5],
        specs: [
          { label: 'Cable Type', value: 'Heavy-Duty 3-Core Grounded' },
          { label: 'Ingress Protection', value: 'Dust & Splash Resistant Sealed Gland' },
        ],
      },
    ],
    features: [
      {
        icon: 'Sun',
        title: '35W High-Luminance Core',
        description: 'Delivers concentrated optical energy through calibrated multi-element optics to maintain razor-sharp boundary contrast.',
        metric: '3,800 Lumens',
      },
      {
        icon: 'ThermometerSnowflake',
        title: 'Extruded Ribbed Thermal Body',
        description: 'Passive convection cooling across 18 deep longitudinal fins eliminates noisy internal fans, ensuring silent operation.',
        metric: '100% Passive Cooling',
      },
      {
        icon: 'Eye',
        title: 'Precision Optical Glass Lens',
        description: 'Cylindrical optical glass condenser element renders crisp projections with minimal chromatic dispersion.',
        metric: 'CRI >90 Optics',
      },
      {
        icon: 'Move',
        title: 'Dual-Axis Articulated Pivot',
        description: 'Full vertical tilt and horizontal rotation locked with ergonomic wing-thumb screws for absolute aiming precision.',
        metric: '180° Tilt Freedom',
      },
    ],
    specifications: [
      {
        group: 'Optics & Projection',
        items: [
          { label: 'Optical System', value: 'Precision Cylindrical Optical Condenser Lens' },
          { label: 'Rated Power', value: '35W High-Output LED Core' },
          { label: 'Luminous Output', value: '3,800 Lumens' },
          { label: 'Color Rendering', value: 'CRI >90 True Architectural Grade' },
          { label: 'Focal Control', value: 'Helical Manual Focus Barrel' },
        ],
      },
      {
        group: 'Thermal & Mechanical',
        items: [
          { label: 'Chassis Design', value: 'Extruded Ribbed Aluminum Cooling Body' },
          { label: 'Cooling Method', value: 'Multi-Fin Passive Convection (Zero Fan Noise)' },
          { label: 'Exterior Finish', value: 'Hard-Anodized Architectural Matte Black' },
          { label: 'Mounting Bracket', value: 'Dual-Axis Heavy-Duty Steel Bracket' },
          { label: 'Tilt Range', value: '180° Multi-Directional Pivot with Thumb Lock Screws' },
        ],
      },
      {
        group: 'Electrical & Installation',
        items: [
          { label: 'Input Voltage', value: 'AC 100 – 240V, 50/60 Hz Universal' },
          { label: 'Power Connection', value: 'Weather-Sealed Rear Gland Cable' },
          { label: 'Mounting Style', value: 'Ceiling, Wall, Truss, or Surface Flange' },
          { label: 'Protection Rating', value: 'Commercial Grade Ingress Resistance' },
        ],
      },
    ],
    useCases: [
      {
        title: 'Architectural Feature Lighting',
        industry: 'Interior & Exterior Architecture',
        description: 'Highlight textured stone walls, sculptural artwork, and luxury building facades with razor-sharp light beams.',
        highlight: 'Sculptural Shadows & Depth',
      },
      {
        title: 'Brand Logo & Monogram Projection',
        industry: 'Corporate & Hospitality',
        description: 'Project luminous company crests or welcome monograms onto reception floors, lobby walls, and executive halls.',
        highlight: 'Sharp Boundary Clarity',
      },
      {
        title: 'Gallery & Museum Spotlighting',
        industry: 'Fine Art Exhibition',
        description: 'Precisely frame framed artwork without spill light into dark surrounding gallery halls.',
        highlight: 'High CRI True Color Display',
      },
    ],
  },
};

export const HOLOGRAM_MODES: HologramMode[] = [
  {
    id: 'sphere',
    name: '🪐 Cosmic Celestial Sphere',
    category: 'Spatial Physics',
    description: 'Rotating multi-layer planetary sphere with glowing orbital rings and celestial particle field as seen in original video footage.',
    particleColor: '#00F0FF',
    glowColor: '#0066FF',
  },
  {
    id: 'waveform',
    name: '⚡ Audio Reactive Laser Pulse',
    category: 'Kinetic Waveform',
    description: 'Real-time audio-responsive concentric energy waveform pulses expanding outwards in harmonic synchronization.',
    particleColor: '#38BDF8',
    glowColor: '#1D4ED8',
  },
  {
    id: 'crest',
    name: '👑 TRENDOOOX Official Emblem',
    category: 'Brand Monogram',
    description: 'Triple concentric curved electronic blue arcs with floating luminous wordmark and "ENJOY THE TREND" laser projection.',
    particleColor: '#00F0FF',
    glowColor: '#2563EB',
  },
  {
    id: 'vortex',
    name: '🌀 Hyperspeed Neon Vortex',
    category: 'Cyber Tunnel',
    description: 'Deep perspective infinite geometric neon vortex rotating at relativistic velocities with dynamic depth acceleration.',
    particleColor: '#60A5FA',
    glowColor: '#00F0FF',
  },
];

export const PROJECTION_GOBOS: ProjectionGobo[] = [
  {
    id: 'logo',
    name: 'TRENDOOOX Crest',
    description: 'Official triple-arc brand monogram and Enjoy The Trend motto.',
    type: 'logo',
    previewColor: '#00F0FF',
  },
  {
    id: 'geometric',
    name: 'Hexagonal Cyber Matrix',
    description: 'Architectural honeycomb grid pattern with calibrated edge sharpness.',
    type: 'geometric',
    previewColor: '#38BDF8',
  },
  {
    id: 'advertising',
    name: 'Luxury Product Monogram',
    description: 'High-contrast editorial typographic brand projection.',
    type: 'advertising',
    previewColor: '#FFFFFF',
  },
  {
    id: 'radial',
    name: 'Optical Radial Starburst',
    description: 'Calibrated fine-line optical prism pattern for exhibition throws.',
    type: 'matrix',
    previewColor: '#93C5FD',
  },
];
