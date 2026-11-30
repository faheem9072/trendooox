import React from 'react';
import { Volume2, VolumeX, Play } from 'lucide-react';
import { HOLOGRAM_MODES } from '../../config/products';

interface HologramControlPanelProps {
  rpm: number;
  onRpmChange: (val: number) => void;
  holoMode: string;
  onHoloModeChange: (mode: string) => void;
  soundOn: boolean;
  onToggleSound: () => void;
  onOpenVideo: () => void;
  isDark?: boolean;
}

export const HologramControlPanel: React.FC<HologramControlPanelProps> = ({
  rpm,
  onRpmChange,
  holoMode,
  onHoloModeChange,
  soundOn,
  onToggleSound,
  onOpenVideo,
  isDark = false,
}) => {
  return (
    <div className={`flex flex-col gap-3.5 p-4 sm:p-5 rounded-[26px] backdrop-blur-xl text-left w-full max-w-sm transition-all duration-500 ${
      isDark
        ? 'bg-[#17191B]/90 border border-[#B5A184]/25 shadow-xl text-[#F3F1EB]'
        : 'bg-white/90 border border-[#17191B]/08 shadow-md text-[#17191B]'
    }`}>
      {/* Top Header */}
      <div className={`flex items-center justify-between pb-2.5 border-b ${
        isDark ? 'border-[#B5A184]/20' : 'border-[#17191B]/08'
      }`}>
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#B5A184]" />
          <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#B5A184]">
            POV ROTOR TELEMETRY
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <button
            onClick={onToggleSound}
            className={`w-7 h-7 rounded-full flex items-center justify-center cursor-pointer transition-all ${
              soundOn
                ? 'bg-[#B5A184] text-[#17191B]'
                : isDark
                ? 'border border-[#B5A184]/30 text-[#85898B] hover:text-white'
                : 'border border-[#17191B]/12 text-[#85898B] hover:text-[#17191B]'
            }`}
            title={soundOn ? 'Mute Rotor Audio' : 'Synthesize Rotor Audio'}
          >
            {soundOn ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
          </button>
          <button
            onClick={onOpenVideo}
            className={`px-2.5 py-1 rounded-full text-[10px] font-mono font-bold flex items-center gap-1 cursor-pointer transition-all ${
              isDark
                ? 'border border-[#B5A184]/30 text-[#B5A184] hover:bg-white/05'
                : 'border border-[#17191B]/15 text-[#17191B] hover:bg-black/05'
            }`}
          >
            <Play className="w-2.5 h-2.5 fill-current text-[#B5A184]" />
            <span>Video</span>
          </button>
        </div>
      </div>

      {/* 1. Tachometer Speed Controls */}
      <div className="space-y-2">
        <div className="flex justify-between items-center text-xs">
          <span className={`font-semibold ${isDark ? 'text-white' : 'text-[#17191B]'}`}>
            Rotor Velocity
          </span>
          <span className="font-mono font-bold text-sm text-[#B5A184]">
            {rpm} <span className="text-[10px] text-[#85898B] font-sans font-normal">RPM</span>
          </span>
        </div>

        {/* Refined Gauge Bar */}
        <div className={`w-full h-1.5 rounded-full overflow-hidden ${
          isDark ? 'bg-white/10' : 'bg-[#17191B]/08'
        }`}>
          <div
            className="h-full rounded-full bg-[#B5A184] transition-all duration-150"
            style={{ width: `${(rpm / 1200) * 100}%` }}
          />
        </div>

        {/* Slider */}
        <input
          type="range"
          min="0"
          max="1200"
          step="50"
          value={rpm}
          onChange={(e) => onRpmChange(Number(e.target.value))}
          className="w-full h-1 bg-[#85898B]/20 rounded-lg appearance-none cursor-pointer accent-[#B5A184]"
        />

        {/* Quick Speed Presets */}
        <div className="grid grid-cols-4 gap-1.5 pt-1">
          {[
            { label: 'Stop', val: 0 },
            { label: '350', val: 350 },
            { label: '750', val: 750 },
            { label: '1200', val: 1200 },
          ].map((preset) => (
            <button
              key={preset.val}
              onClick={() => onRpmChange(preset.val)}
              className={`py-1 rounded-full text-[10px] font-mono font-bold transition-all cursor-pointer ${
                rpm === preset.val
                  ? 'bg-[#B5A184] text-[#17191B]'
                  : isDark
                  ? 'border border-[#B5A184]/20 text-[#85898B] hover:text-white'
                  : 'border border-[#17191B]/10 text-[#85898B] hover:text-[#17191B]'
              }`}
            >
              {preset.label}
            </button>
          ))}
        </div>
      </div>

      {/* 2. Hologram Display Modes */}
      <div className={`pt-2.5 border-t space-y-1.5 ${
        isDark ? 'border-[#B5A184]/20' : 'border-[#17191B]/08'
      }`}>
        <div className="flex justify-between items-center text-[10px] font-mono uppercase tracking-wider text-[#85898B]">
          <span>POV Optical Simulation</span>
          <span className="text-[#B5A184] font-semibold">{rpm < 180 ? 'Idle' : 'Active'}</span>
        </div>

        <div className="grid grid-cols-2 gap-1.5">
          {HOLOGRAM_MODES.map((mode) => (
            <button
              key={mode.id}
              onClick={() => onHoloModeChange(mode.id)}
              className={`p-2 rounded-xl text-left transition-all cursor-pointer flex flex-col justify-between ${
                holoMode === mode.id
                  ? 'bg-[#B5A184] text-[#17191B] font-bold shadow-sm'
                  : isDark
                  ? 'border border-[#B5A184]/20 text-[#85898B] hover:text-white'
                  : 'border border-[#17191B]/08 text-[#85898B] hover:text-[#17191B]'
              }`}
            >
              <span className="text-[10px] font-mono font-bold block truncate">
                {mode.name}
              </span>
              <span className={`text-[8.5px] truncate mt-0.5 ${
                holoMode === mode.id ? 'text-[#17191B]/80 font-medium' : 'text-[#85898B]'
              }`}>
                {mode.description}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
