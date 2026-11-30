import React, { useState, useEffect, useRef } from 'react';
import {
  Play,
  Zap,
  Volume2,
  VolumeX,
} from 'lucide-react';
import {
  updateFanMotorSound,
  stopFanMotorSound,
  playClick,
  playHoloBeam,
  isSoundEnabled,
} from '../utils/sound';

interface Props {
  onInspectDetails?: () => void;
  onAddToCart?: () => void;
}

export const InteractiveHologramStudio: React.FC<Props> = ({
  onInspectDetails,
  onAddToCart,
}) => {
  // Fan state
  const [rpm, setRpm] = useState(600); // 0, 300, 600, 900, 1200
  const [holoMode, setHoloMode] = useState<'sphere' | 'waveform' | 'crest' | 'vortex'>('sphere');
  const [neonColor, setNeonColor] = useState<'royal' | 'cyan' | 'violet' | 'white'>('royal');
  const [angle, setAngle] = useState(0);
  const [tiltX, setTiltX] = useState(0);
  const [tiltY, setTiltY] = useState(0);
  const [soundOn, setSoundOn] = useState(() => isSoundEnabled());
  const [viewMode, setViewMode] = useState<'simulator' | 'real_video'>('simulator');

  const animationFrameRef = useRef<number | null>(null);

  // Sound sync with RPM
  useEffect(() => {
    if (soundOn && rpm > 0 && viewMode === 'simulator') {
      updateFanMotorSound(rpm);
    } else {
      stopFanMotorSound();
    }
    return () => {
      stopFanMotorSound();
    };
  }, [rpm, soundOn, viewMode]);

  // Rotate blade simulation
  useEffect(() => {
    if (rpm === 0 || viewMode !== 'simulator') return;

    let lastTime = performance.now();
    const animate = (currentTime: number) => {
      const delta = (currentTime - lastTime) / 1000;
      lastTime = currentTime;
      const degreesPerSec = (rpm / 60) * 360;
      setAngle((prev) => (prev + degreesPerSec * delta) % 360);
      animationFrameRef.current = requestAnimationFrame(animate);
    };

    animationFrameRef.current = requestAnimationFrame(animate);
    return () => {
      if (animationFrameRef.current) cancelAnimationFrame(animationFrameRef.current);
    };
  }, [rpm, viewMode]);

  const handleRpmChange = (newRpm: number) => {
    playClick();
    setRpm(newRpm);
  };

  const handleHoloModeChange = (mode: 'sphere' | 'waveform' | 'crest' | 'vortex') => {
    playHoloBeam();
    setHoloMode(mode);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 28; // -14 to +14 deg
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * -28;
    setTiltX(y);
    setTiltY(x);
  };

  const handleMouseLeave = () => {
    setTiltX(0);
    setTiltY(0);
  };

  // Color config map
  const colorMap = {
    royal: {
      accent: '#0066FF',
      glow: 'rgba(0, 102, 255, 0.75)',
      laser: '#38BDF8',
      name: 'Royal Electronic Blue',
    },
    cyan: {
      accent: '#00F0FF',
      glow: 'rgba(0, 240, 255, 0.85)',
      laser: '#E0F2FE',
      name: 'Laser Neon Cyan',
    },
    violet: {
      accent: '#9333EA',
      glow: 'rgba(147, 51, 234, 0.75)',
      laser: '#C084FC',
      name: 'Hyper Ultraviolet',
    },
    white: {
      accent: '#FFFFFF',
      glow: 'rgba(255, 255, 255, 0.8)',
      laser: '#DCEBFF',
      name: 'Optical Daylight',
    },
  };

  const activeColor = colorMap[neonColor];

  return (
    <div className="w-full rounded-[40px] neu-card p-6 sm:p-8 relative overflow-hidden text-left border border-[rgba(0,102,255,0.3)] shadow-[0_20px_60px_-15px_rgba(0,102,255,0.35)]">
      {/* Top Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[rgba(0,102,255,0.18)]">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="w-2.5 h-2.5 rounded-full bg-[#00F0FF] animate-pulse shadow-[0_0_8px_#00F0FF]" />
            <span className="text-[11px] font-extrabold tracking-[0.2em] text-[#00F0FF] uppercase">
              INTERACTIVE HOLOGRAPHIC STUDIO
            </span>
          </div>
          <h3 className="text-xl sm:text-2xl font-extrabold text-[var(--neu-text-primary)]">
            TRENDOOOX 4-Blade X-Simulator
          </h3>
        </div>

        {/* View mode toggle & Audio */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => setSoundOn(!soundOn)}
            className={`w-9 h-9 rounded-2xl neu-button flex items-center justify-center cursor-pointer ${
              soundOn ? 'text-[#00F0FF] border border-[rgba(0,240,255,0.4)]' : 'text-[var(--neu-text-secondary)]'
            }`}
            title={soundOn ? 'Mute Motor Audio' : 'Unmute Motor Audio'}
          >
            {soundOn ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
          </button>

          <div className="neu-pill-track flex items-center p-1">
          <button
            onClick={() => {
              playClick();
              setViewMode('simulator');
            }}
            className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all ${
              viewMode === 'simulator'
                ? 'neu-button text-[#00F0FF] font-extrabold'
                : 'text-[var(--neu-text-secondary)] hover:text-[var(--neu-text-primary)]'
            }`}
          >
            3D Interactive POV
          </button>
          <button
            onClick={() => {
              playClick();
              setViewMode('real_video');
            }}
            className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all flex items-center gap-1.5 ${
              viewMode === 'real_video'
                ? 'neu-button text-[#00F0FF] font-extrabold'
                : 'text-[var(--neu-text-secondary)] hover:text-[var(--neu-text-primary)]'
            }`}
          >
            <Play className="w-3 h-3 fill-current" />
            <span>Actual Video</span>
          </button>
        </div>
      </div>
    </div>

      {/* Main Interactive Stage Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center py-6">
        
        {/* Left / Center: Interactive Fan Visualizer Canvas */}
        <div className="lg:col-span-7 flex flex-col items-center justify-center">
          <div
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className="relative w-full max-w-[460px] aspect-square rounded-[36px] neu-inset flex items-center justify-center p-6 overflow-hidden cursor-grab active:cursor-grabbing select-none"
            style={{
              perspective: '900px',
            }}
          >
            {viewMode === 'real_video' ? (
              <div className="w-full h-full rounded-[28px] overflow-hidden flex items-center justify-center bg-black/60 relative">
                <video
                  src="/assets/fan_video.mp4"
                  poster="/assets/fan_video_poster.png"
                  autoPlay
                  loop
                  muted={!soundOn}
                  playsInline
                  className="w-full h-full object-contain rounded-[26px]"
                />
                <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-black/70 backdrop-blur-md text-[10px] text-[#00F0FF] font-mono border border-[rgba(0,240,255,0.3)]">
                  LIVE 1080p RECORDING
                </div>
              </div>
            ) : (
              <div
                className="relative w-full h-full flex items-center justify-center transition-transform duration-100 ease-out"
                style={{
                  transform: `rotateX(${tiltX}deg) rotateY(${tiltY}deg)`,
                }}
              >
                {/* Background POV Holographic Projection Aura (When spinning) */}
                {rpm >= 300 && (
                  <div
                    className="absolute inset-4 rounded-full pointer-events-none transition-all duration-500 flex items-center justify-center"
                    style={{
                      background: `radial-gradient(circle, ${activeColor.glow} 0%, rgba(0, 102, 255, 0.15) 55%, transparent 75%)`,
                      filter: `blur(${Math.max(1, 10 - rpm / 120)}px)`,
                    }}
                  >
                    {/* Mode Graphic 1: Cosmic Planet Sphere */}
                    {holoMode === 'sphere' && (
                      <div className="relative w-48 h-48 rounded-full border border-cyan-400/50 flex items-center justify-center animate-spin" style={{ animationDuration: '8s' }}>
                        <div className="w-36 h-36 rounded-full border-2 border-dashed border-[#00F0FF]/80 flex items-center justify-center shadow-[0_0_20px_#00F0FF]" />
                        <div className="absolute w-56 h-12 border-2 border-[#00F0FF]/60 rounded-[100%] rotate-25 shadow-[0_0_15px_#00F0FF]" />
                        <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-[#0052FF] to-[#00F0FF] blur-[2px] opacity-80" />
                      </div>
                    )}

                    {/* Mode Graphic 2: Audio Laser Waveform */}
                    {holoMode === 'waveform' && (
                      <div className="flex items-center justify-center gap-1.5 w-full h-full">
                        {[40, 75, 120, 160, 190, 160, 120, 75, 40].map((h, i) => (
                          <div
                            key={i}
                            className="w-2.5 rounded-full bg-gradient-to-t from-[#0052FF] via-[#00F0FF] to-white shadow-[0_0_12px_#00F0FF] transition-all"
                            style={{
                              height: `${(h * (rpm / 1200))}px`,
                              animation: `pulse 0.8s ease-in-out infinite alternate ${i * 0.1}s`,
                            }}
                          />
                        ))}
                      </div>
                    )}

                    {/* Mode Graphic 3: Official TRENDOOOX Hologram */}
                    {holoMode === 'crest' && (
                      <div className="flex flex-col items-center justify-center text-center">
                        <div className="w-24 h-24 rounded-2xl flex items-center justify-center shadow-[0_0_30px_#00F0FF] animate-pulse">
                          <img
                            src="/assets/trendooox_emblem.png"
                            alt="TRENDOOOX Emblem"
                            className="w-full h-full object-contain filter drop-shadow-[0_0_15px_#00F0FF]"
                          />
                        </div>
                        <div className="font-mono font-black text-xl tracking-[0.2em] text-white mt-3 uppercase drop-shadow-[0_0_12px_#0066FF]">
                          <span>TREND</span><span className="text-[#00F0FF]">OOO</span><span>X</span>
                        </div>
                        <span className="text-[10px] font-sans tracking-[0.3em] font-extrabold text-[#00F0FF] mt-1 uppercase drop-shadow-[0_0_8px_#00F0FF]">
                          ENJOY THE TREND
                        </span>
                      </div>
                    )}

                    {/* Mode Graphic 4: Hyper-Speed Neon Vortex */}
                    {holoMode === 'vortex' && (
                      <div className="relative w-52 h-52 flex items-center justify-center">
                        {[1, 2, 3].map((ring) => (
                          <div
                            key={ring}
                            className="absolute rounded-full border-2 border-[#00F0FF] shadow-[0_0_15px_#0066FF] animate-ping"
                            style={{
                              width: `${ring * 55}px`,
                              height: `${ring * 55}px`,
                              animationDuration: `${2.5 / ring}s`,
                            }}
                          />
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {/* Rotating 4-Blade X Physical Structure */}
                <div
                  className="relative w-72 h-72 flex items-center justify-center transition-transform"
                  style={{
                    transform: `rotate(${angle}deg)`,
                    filter: rpm > 600 ? 'blur(0.8px)' : 'none',
                  }}
                >
                  {/* Blade 1 & 2 (Diagonal Axis A) */}
                  <div className="absolute w-full h-8 rounded-full bg-gradient-to-r from-[#03060E] via-[#0A1633] to-[#03060E] border border-[rgba(0,102,255,0.4)] shadow-[0_0_15px_rgba(0,102,255,0.4)] flex items-center justify-between px-2">
                    <div
                      className="w-28 h-1.5 rounded-full transition-all"
                      style={{
                        backgroundColor: activeColor.laser,
                        boxShadow: `0 0 10px ${activeColor.glow}`,
                      }}
                    />
                    <div
                      className="w-28 h-1.5 rounded-full transition-all"
                      style={{
                        backgroundColor: activeColor.laser,
                        boxShadow: `0 0 10px ${activeColor.glow}`,
                      }}
                    />
                  </div>

                  {/* Blade 3 & 4 (Diagonal Axis B - 90deg offset forming the exact X) */}
                  <div className="absolute w-full h-8 rounded-full bg-gradient-to-r from-[#03060E] via-[#0A1633] to-[#03060E] border border-[rgba(0,102,255,0.4)] shadow-[0_0_15px_rgba(0,102,255,0.4)] flex items-center justify-between px-2 rotate-90">
                    <div
                      className="w-28 h-1.5 rounded-full transition-all"
                      style={{
                        backgroundColor: activeColor.laser,
                        boxShadow: `0 0 10px ${activeColor.glow}`,
                      }}
                    />
                    <div
                      className="w-28 h-1.5 rounded-full transition-all"
                      style={{
                        backgroundColor: activeColor.laser,
                        boxShadow: `0 0 10px ${activeColor.glow}`,
                      }}
                    />
                  </div>

                  {/* Center High-Torque Hub */}
                  <div className="relative w-16 h-16 rounded-full neu-button border-2 border-[var(--neu-accent)] flex items-center justify-center z-10 shadow-[0_0_20px_rgba(0,102,255,0.6)]">
                    <div
                      className="w-5 h-5 rounded-full transition-colors"
                      style={{
                        backgroundColor: activeColor.laser,
                        boxShadow: `0 0 12px ${activeColor.glow}`,
                      }}
                    />
                  </div>
                </div>

                {/* Perspective Tilt Badge Indicator */}
                <div className="absolute bottom-3 left-3 px-3 py-1 rounded-full neu-flat text-[10px] font-bold text-[var(--neu-text-secondary)] pointer-events-none flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#00F0FF]" />
                  <span>3D Tilt View Enabled</span>
                </div>

                {/* Real-time RPM Tachometer Display */}
                <div className="absolute bottom-3 right-3 px-3.5 py-1 rounded-full neu-flat text-xs font-mono font-extrabold text-[#00F0FF] shadow-inner">
                  {rpm} RPM
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right: Tactile Royal Controls Console */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          
          {/* RPM Multi-Level Switch */}
          <div className="p-5 rounded-3xl neu-flat space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-extrabold uppercase tracking-wider text-[var(--neu-text-primary)]">
                1. Rotor Drive Velocity
              </span>
              <span className="text-xs font-mono font-bold text-[#00F0FF]">
                {rpm === 0 ? 'STANDBY' : rpm === 1200 ? 'HYPER-DRIVE' : `${rpm} RPM`}
              </span>
            </div>

            <div className="neu-pill-track grid grid-cols-5 gap-1 p-1">
              {[
                { label: '0', val: 0 },
                { label: '300', val: 300 },
                { label: '600', val: 600 },
                { label: '900', val: 900 },
                { label: '1200', val: 1200 },
              ].map((step) => {
                const active = rpm === step.val;
                return (
                  <button
                    key={step.label}
                    onClick={() => handleRpmChange(step.val)}
                    className={`py-2 rounded-xl text-xs font-mono font-extrabold transition-all cursor-pointer ${
                      active
                        ? 'neu-button text-[#00F0FF] shadow-md border border-[rgba(0,240,255,0.4)]'
                        : 'text-[var(--neu-text-secondary)] hover:text-[var(--neu-text-primary)]'
                    }`}
                  >
                    {step.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Holographic Projection Graphic Selector */}
          <div className="p-5 rounded-3xl neu-flat space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-extrabold uppercase tracking-wider text-[var(--neu-text-primary)]">
                2. Hologram Display Graphic
              </span>
              <span className="text-xs font-bold text-[var(--neu-accent)]">POV Array</span>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              {[
                { id: 'sphere', label: '🪐 Cosmic Planet', desc: 'As seen in video' },
                { id: 'waveform', label: '⚡ Laser Pulse', desc: 'Audio reactive' },
                { id: 'crest', label: '👑 TRENDOOOX Logo', desc: 'Enjoy The Trend' },
                { id: 'vortex', label: '🌀 Neon Vortex', desc: 'Hyperspeed tunnel' },
              ].map((item) => {
                const active = holoMode === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleHoloModeChange(item.id as any)}
                    className={`p-3 rounded-2xl text-left transition-all cursor-pointer ${
                      active
                        ? 'neu-inset border border-[rgba(0,240,255,0.4)]'
                        : 'neu-button text-[var(--neu-text-secondary)]'
                    }`}
                  >
                    <span className={`text-xs font-extrabold block ${active ? 'text-[#00F0FF]' : 'text-[var(--neu-text-primary)]'}`}>
                      {item.label}
                    </span>
                    <span className="text-[10px] text-[var(--neu-text-secondary)] block mt-0.5 font-medium">
                      {item.desc}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* LED Optical Matrix Color */}
          <div className="p-5 rounded-3xl neu-flat space-y-3">
            <span className="text-xs font-extrabold uppercase tracking-wider text-[var(--neu-text-primary)] block">
              3. Royal LED Radiance
            </span>

            <div className="flex items-center gap-3">
              {[
                { id: 'royal', color: '#0066FF', label: 'Royal Blue' },
                { id: 'cyan', color: '#00F0FF', label: 'Laser Cyan' },
                { id: 'violet', color: '#9333EA', label: 'Ultraviolet' },
                { id: 'white', color: '#FFFFFF', label: 'Daylight' },
              ].map((c) => {
                const active = neonColor === c.id;
                return (
                  <button
                    key={c.id}
                    onClick={() => {
                      playClick();
                      setNeonColor(c.id as any);
                    }}
                    className={`flex-1 py-2.5 px-2 rounded-2xl flex items-center justify-center gap-2 transition-all cursor-pointer ${
                      active ? 'neu-inset' : 'neu-button'
                    }`}
                    title={c.label}
                  >
                    <span
                      className="w-3.5 h-3.5 rounded-full shadow-sm"
                      style={{
                        backgroundColor: c.color,
                        boxShadow: active ? `0 0 10px ${c.color}` : 'none',
                      }}
                    />
                    <span className="text-[11px] font-bold text-[var(--neu-text-primary)] hidden sm:inline">
                      {c.label.split(' ')[0]}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Action CTAs */}
          <div className="flex items-center gap-3 pt-2">
            {onAddToCart && (
              <button
                onClick={onAddToCart}
                className="flex-1 py-4 px-6 rounded-2xl neu-accent-btn font-extrabold text-xs tracking-wider uppercase flex items-center justify-center gap-2 cursor-pointer shadow-lg"
              >
                <Zap className="w-4 h-4" />
                <span>ORDER 4-BLADE X-FAN</span>
              </button>
            )}
            {onInspectDetails && (
              <button
                onClick={onInspectDetails}
                className="py-4 px-6 rounded-2xl neu-button text-xs font-extrabold tracking-wider uppercase text-[var(--neu-text-primary)] hover:text-[#00F0FF] cursor-pointer"
              >
                Details
              </button>
            )}
          </div>

        </div>

      </div>
    </div>
  );
};
