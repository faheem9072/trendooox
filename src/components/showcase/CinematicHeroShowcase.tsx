import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  MousePointer,
  ChevronDown,
  Globe,
  Watch,
  Crown,
  Diamond,
  Compass,
} from 'lucide-react';
import { ShowcaseCanvas } from '../3d/ShowcaseCanvas';
import { ExplodedInspectorModal } from './ExplodedInspectorModal';
import { type HologramPresetType } from '../3d/HologramDisplayPOV';
import {
  PRODUCTS_CONFIG,
  type ExplodedComponent,
} from '../../config/products';
import { playClick } from '../../utils/sound';

type StageType = 'standby' | 'spinup' | 'hologram' | 'exploded';

export const CinematicHeroShowcase: React.FC = () => {
  // Master Demonstration Stages: Standby (0), Spin-up (1), Hologram (2), Exploded (3)
  const [activeStage, setActiveStage] = useState<StageType>('standby');

  // Interaction Mode: 'film' (scroll/guided cinematic) vs 'orbit' (free 360° mouse drag)
  const [controlMode, setControlMode] = useState<'film' | 'orbit'>('film');

  // Hologram active preset
  const [holoPreset, setHoloPreset] = useState<HologramPresetType>('planet');

  // Selected exploded component
  const [selectedComponent, setSelectedComponent] = useState<ExplodedComponent | null>(null);

  // Scroll tracking state
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  const config = PRODUCTS_CONFIG.fan;

  // Compute physical RPM, hologram intensity, and camera vibration based on active stage & scroll
  const getStageParameters = () => {
    if (controlMode === 'orbit') {
      switch (activeStage) {
        case 'standby':
          return { rpm: 0, holoIntensity: 0, vibration: 0, exploded: false, expProgress: 0 };
        case 'spinup':
          return { rpm: 650, holoIntensity: 0.15, vibration: 0.6, exploded: false, expProgress: 0 };
        case 'hologram':
          return { rpm: 1200, holoIntensity: 1.0, vibration: 0.2, exploded: false, expProgress: 0 };
        case 'exploded':
          return { rpm: 0, holoIntensity: 0, vibration: 0, exploded: true, expProgress: 1.0 };
      }
    }

    // When in Film / Scroll mode, progress smoothly interpolates:
    if (scrollProgress < 0.25) {
      // Stage A: Standby (0% – 25%)
      const p = scrollProgress / 0.25;
      return { rpm: p * 60, holoIntensity: 0, vibration: 0, exploded: false, expProgress: 0 };
    } else if (scrollProgress < 0.55) {
      // Stage B: Spin-Up Acceleration (25% – 55%)
      const p = (scrollProgress - 0.25) / 0.30;
      const rpm = 60 + p * 840; // 60 -> 900 RPM
      return { rpm, holoIntensity: p * 0.4, vibration: p * 0.8, exploded: false, expProgress: 0 };
    } else if (scrollProgress < 0.85) {
      // Stage C: Full Hologram Mode (55% – 85%)
      const p = (scrollProgress - 0.55) / 0.30;
      return { rpm: 1200, holoIntensity: Math.min(1.0, 0.4 + p * 0.6), vibration: 0.2, exploded: false, expProgress: 0 };
    } else {
      // Stage D: Exploded Mechanical View (85% – 100%)
      const p = Math.min(1.0, (scrollProgress - 0.85) / 0.15);
      return { rpm: 0, holoIntensity: 0, vibration: 0, exploded: true, expProgress: p };
    }
  };

  const { rpm, holoIntensity, vibration, exploded, expProgress } = getStageParameters();

  // Scroll listener that updates progress and syncs active stage badge
  useEffect(() => {
    const handleScroll = () => {
      if (!scrollContainerRef.current) return;
      const rect = scrollContainerRef.current.getBoundingClientRect();
      const containerH = scrollContainerRef.current.offsetHeight;
      const windowH = window.innerHeight;
      const scrollable = containerH - windowH;

      if (scrollable <= 0) return;

      const current = Math.max(0, -rect.top);
      const rawP = Math.min(1, Math.max(0, current / scrollable));
      setScrollProgress(rawP);

      if (controlMode === 'film') {
        if (rawP < 0.25) setActiveStage('standby');
        else if (rawP < 0.55) setActiveStage('spinup');
        else if (rawP < 0.85) setActiveStage('hologram');
        else setActiveStage('exploded');
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [controlMode]);

  // Jump smoothly to a demonstration stage
  const handleSelectStage = (stage: StageType) => {
    playClick();
    setActiveStage(stage);

    if (scrollContainerRef.current) {
      const containerH = scrollContainerRef.current.offsetHeight;
      const windowH = window.innerHeight;
      const scrollable = containerH - windowH;

      let targetScrollP = 0;
      if (stage === 'standby') targetScrollP = 0.05;
      else if (stage === 'spinup') targetScrollP = 0.40;
      else if (stage === 'hologram') targetScrollP = 0.70;
      else if (stage === 'exploded') targetScrollP = 0.95;

      const topPos = scrollContainerRef.current.offsetTop + targetScrollP * scrollable;
      window.scrollTo({ top: topPos, behavior: 'smooth' });
    }
  };

  // Editorial subtitles tailored for a world-class luxury commercial
  const getStageNarrative = () => {
    switch (activeStage) {
      case 'standby':
        return {
          phase: 'STAGE 01',
          eyebrow: 'AEROSPACE ARCHITECTURE',
          headline: 'Precision in Repose',
          body: 'Four balanced obsidian carbon-composite wings. Lathe-turned CNC motor bell with 316L stainless fasteners and champagne titanium chamfers.',
        };
      case 'spinup':
        return {
          phase: 'STAGE 02',
          eyebrow: 'KINETIC ACCELERATION',
          headline: 'Persistence of Vision',
          body: 'Brushless mag-lev drivetrain accelerating to 1200 RPM. Rapid multi-pixel phosphor modulation blurs physical hardware into transparent kinetic light arcs.',
        };
      case 'hologram':
        return {
          phase: 'STAGE 03',
          eyebrow: 'VOLUMETRIC OPTICAL ILLUSION',
          headline: 'Suspended in Space',
          body: 'Synchronized micro-LED arrays project a true 3D volumetric illusion floating seamlessly in air directly before the spinning rotor plane.',
        };
      case 'exploded':
        return {
          phase: 'STAGE 04',
          eyebrow: 'MECHANICAL DECONSTRUCTION',
          headline: 'Engineering Purity',
          body: 'Cantilevered arms separate along mechanical 45° X-axes, exposing the high-torque copper stator, sealed ceramic bearings, and video processor core.',
        };
    }
  };

  const narrative = getStageNarrative();
  const isDarkCanvas = activeStage === 'hologram' || activeStage === 'exploded' || (controlMode === 'film' && scrollProgress > 0.55);

  return (
    <div
      ref={scrollContainerRef}
      className={`relative w-full ${controlMode === 'film' ? 'min-h-[400vh]' : 'min-h-screen'}`}
    >
      {/* ===================================================
          STICKY FULL-BLEED 3D CINEMATIC VIEWPORT
         =================================================== */}
      <div
        className={`sticky top-0 w-full h-screen overflow-hidden flex flex-col justify-between transition-colors duration-700 select-none ${
          isDarkCanvas ? 'bg-[#111315] text-[#F3F1EB]' : 'bg-[#F3F1EB] text-[#17191B]'
        }`}
      >
        {/* Soft Commercial Studio Light Vignette */}
        <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
          <div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1200px] h-[1200px] rounded-full blur-[180px] transition-all duration-700 pointer-events-none"
            style={{
              background: isDarkCanvas
                ? 'radial-gradient(circle, rgba(56,189,248,0.06) 0%, rgba(181,161,132,0.04) 40%, rgba(17,19,21,0.95) 75%)'
                : 'radial-gradient(circle, rgba(255,255,255,0.95) 0%, rgba(235,232,224,0.5) 60%, transparent 100%)',
            }}
          />
        </div>

        {/* Oversized Typographic Brand Watermark Behind 3D Fan */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden z-0">
          <motion.div
            animate={{
              opacity: isDarkCanvas ? 0.04 : 0.05,
              scale: controlMode === 'film' ? 1 + scrollProgress * 0.12 : 1,
            }}
            transition={{ duration: 0.3 }}
            className={`text-[23vw] font-black tracking-tighter select-none whitespace-nowrap leading-none transition-colors duration-700 ${
              isDarkCanvas ? 'text-[#FFFFFF]' : 'text-[#17191B]'
            }`}
          >
            TRENDOOOX
          </motion.div>
        </div>

        {/* ===================================================
            MINIMAL FLOATING TOP HEADER
           =================================================== */}
        <header className="relative z-30 w-full max-w-7xl mx-auto px-6 sm:px-8 pt-24 sm:pt-28 flex items-start sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <span className="text-[10px] font-mono tracking-[0.25em] font-bold text-[#B5A184] uppercase">
                {narrative.eyebrow}
              </span>
              <span className="text-[10px] font-mono text-[#85898B]">
                • {narrative.phase}
              </span>
            </div>

            <h1 className={`editorial-title text-3xl sm:text-5xl font-bold tracking-tight transition-colors duration-500 ${
              isDarkCanvas ? 'text-white' : 'text-[#17191B]'
            }`}>
              {config.name}
            </h1>
          </div>

          {/* Minimal Controls: Film Storyboard vs Free 360° Drag */}
          <div className="flex items-center gap-2">
            <div className={`flex items-center p-1 rounded-full border backdrop-blur-2xl ${
              isDarkCanvas
                ? 'bg-[#17191B]/80 border-[#B5A184]/30'
                : 'bg-white/80 border-[#17191B]/10 shadow-sm'
            }`}>
              <button
                onClick={() => {
                  playClick();
                  setControlMode('film');
                }}
                className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[11px] font-mono font-bold tracking-wider uppercase transition-all cursor-pointer ${
                  controlMode === 'film'
                    ? 'bg-[#B5A184] text-[#17191B] shadow-sm'
                    : 'text-[#85898B] hover:text-white'
                }`}
              >
                <Compass className="w-3 h-3" />
                <span>Commercial Film</span>
              </button>

              <button
                onClick={() => {
                  playClick();
                  setControlMode('orbit');
                }}
                className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[11px] font-mono font-bold tracking-wider uppercase transition-all cursor-pointer ${
                  controlMode === 'orbit'
                    ? 'bg-[#B5A184] text-[#17191B] shadow-sm'
                    : 'text-[#85898B] hover:text-white'
                }`}
              >
                <MousePointer className="w-3 h-3" />
                <span>Free 360° Orbit</span>
              </button>
            </div>
          </div>
        </header>

        {/* ===================================================
            CENTERPIECE: FULL 3D CANVAS STAGE
           =================================================== */}
        <main className="absolute inset-0 z-10 w-full h-full flex items-center justify-center">
          <ShowcaseCanvas
            cameraPresetKey={activeStage === 'exploded' ? 'exploded' : 'hero'}
            exploded={exploded}
            explodedProgress={expProgress}
            selectedComponent={selectedComponent}
            onSelectComponent={(comp) => {
              playClick();
              setSelectedComponent(comp);
            }}
            fanRpm={rpm}
            holoMode={holoPreset}
            showHolo={activeStage === 'hologram' || (controlMode === 'film' && scrollProgress > 0.50)}
            holoIntensity={holoIntensity}
            isScrollMode={controlMode === 'film'}
            scrollProgress={scrollProgress}
            vibrationIntensity={vibration}
          />
        </main>

        {/* ===================================================
            HOLOGRAPHIC SUBJECT SELECTOR (Only in Hologram Stage)
           =================================================== */}
        {(activeStage === 'hologram' || (controlMode === 'film' && scrollProgress >= 0.55 && scrollProgress < 0.85)) && (
          <div className="relative z-30 w-full flex justify-center pointer-events-none mb-auto pt-2">
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="pointer-events-auto flex items-center gap-1.5 p-1.5 rounded-full bg-[#17191B]/90 border border-[#B5A184]/40 backdrop-blur-2xl shadow-[0_16px_40px_rgba(0,0,0,0.6)]"
            >
              {[
                { id: 'planet', label: 'Celestial Core', icon: Globe },
                { id: 'watch', label: 'Swiss Chronograph', icon: Watch },
                { id: 'logo', label: 'TRENDOOOX Crest', icon: Crown },
                { id: 'crystal', label: 'Cyber Crystal', icon: Diamond },
              ].map((item) => {
                const Icon = item.icon;
                const isSelected = holoPreset === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      playClick();
                      setHoloPreset(item.id as HologramPresetType);
                    }}
                    className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[11px] font-mono font-bold tracking-wider uppercase transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-[#B5A184] text-[#17191B] shadow-md'
                        : 'text-[#85898B] hover:text-white'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </motion.div>
          </div>
        )}

        {/* ===================================================
            BOTTOM HUD: EDITORIAL STATEMENT & 4 MASTER STAGES
           =================================================== */}
        <footer className="relative z-30 w-full max-w-7xl mx-auto px-6 sm:px-8 pb-8 pt-4 flex flex-col md:flex-row items-end md:items-center justify-between gap-6">
          {/* Editorial Narrative Card */}
          <div className="max-w-md text-left">
            <AnimatePresence mode="wait">
              <motion.div
                key={narrative.headline}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.35 }}
                className={`p-5 rounded-2xl border backdrop-blur-2xl transition-all ${
                  isDarkCanvas
                    ? 'bg-[#17191B]/90 border-[#B5A184]/30 text-[#F3F1EB] shadow-2xl'
                    : 'bg-white/90 border-[#17191B]/10 text-[#17191B] shadow-lg'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <span className="text-[10px] font-mono font-bold text-[#B5A184] uppercase tracking-wider">
                    {narrative.phase} · {narrative.eyebrow}
                  </span>
                  <span className="text-[10px] font-mono text-[#85898B]">
                    RPM: {Math.round(rpm)}
                  </span>
                </div>
                <h3 className="editorial-title text-lg sm:text-xl font-bold tracking-tight mb-1">
                  {narrative.headline}
                </h3>
                <p className="text-xs text-[#85898B] leading-relaxed font-normal">
                  {narrative.body}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* 4 Working Demonstration Stages (Direct Quality Gate Controls) */}
          <div className="flex flex-col items-end gap-2.5">
            <div className="flex items-center gap-1.5 p-1.5 rounded-full border backdrop-blur-2xl bg-[#17191B]/90 border-[#B5A184]/40 shadow-2xl">
              {[
                { id: 'standby', label: '01 · Standby' },
                { id: 'spinup', label: '02 · Spin-Up' },
                { id: 'hologram', label: '03 · Hologram' },
                { id: 'exploded', label: '04 · Anatomy' },
              ].map((stage) => {
                const isSelected = activeStage === stage.id;
                return (
                  <button
                    key={stage.id}
                    onClick={() => handleSelectStage(stage.id as StageType)}
                    className={`px-4 sm:px-5 py-2 rounded-full text-xs font-mono font-bold tracking-wider uppercase transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-[#B5A184] text-[#17191B] shadow-md scale-105'
                        : 'text-[#85898B] hover:text-white'
                    }`}
                  >
                    <span>{stage.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Scroll Indicator in Film Mode */}
            {controlMode === 'film' && (
              <div className="flex items-center gap-2 text-[10px] font-mono text-[#85898B] pr-2">
                <span>SCROLL TO UNROLL PRODUCT FILM</span>
                <ChevronDown className="w-3.5 h-3.5 text-[#B5A184] animate-bounce" />
              </div>
            )}
          </div>
        </footer>
      </div>

      {/* Exploded Component Inspector Modal */}
      <ExplodedInspectorModal
        component={selectedComponent}
        onClose={() => setSelectedComponent(null)}
        onAssembleAll={() => {
          setSelectedComponent(null);
          handleSelectStage('standby');
        }}
      />
    </div>
  );
};
