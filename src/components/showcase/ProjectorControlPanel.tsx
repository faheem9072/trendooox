import React from 'react';
import { PROJECTION_GOBOS } from '../../config/products';

interface ProjectorControlPanelProps {
  projectionActive: boolean;
  onToggleProjection: () => void;
  activeGobo: string;
  onGoboChange: (gobo: string) => void;
  beamIntensity: number;
  onIntensityChange: (val: number) => void;
  colorTemp: 'cool' | 'neutral' | 'warm';
  onColorTempChange: (temp: 'cool' | 'neutral' | 'warm') => void;
  isDark?: boolean;
}

export const ProjectorControlPanel: React.FC<ProjectorControlPanelProps> = ({
  projectionActive,
  onToggleProjection,
  activeGobo,
  onGoboChange,
  beamIntensity,
  onIntensityChange,
  colorTemp,
  onColorTempChange,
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
          <span className={`w-2 h-2 rounded-full ${projectionActive ? 'bg-[#B5A184]' : 'bg-[#85898B]'}`} />
          <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#B5A184]">
            35W OPTICAL EMITTER
          </span>
        </div>
        <button
          onClick={onToggleProjection}
          className={`px-3 py-1 rounded-full text-[10px] font-mono font-bold uppercase transition-all cursor-pointer ${
            projectionActive
              ? 'bg-[#B5A184] text-[#17191B]'
              : isDark
              ? 'border border-[#B5A184]/30 text-[#85898B] hover:text-white'
              : 'border border-[#17191B]/12 text-[#85898B] hover:text-[#17191B]'
          }`}
        >
          {projectionActive ? 'Beam Active' : 'Standby'}
        </button>
      </div>

      {/* 1. Beam Intensity & Color Temp */}
      <div className="space-y-2">
        <div className="flex justify-between items-center text-xs">
          <span className={`font-semibold ${isDark ? 'text-white' : 'text-[#17191B]'}`}>
            Luminance Output
          </span>
          <span className="font-mono font-bold text-sm text-[#B5A184]">
            {Math.round(beamIntensity * 100)}%
          </span>
        </div>

        {/* Minimalist Energy Bar */}
        <div className={`w-full h-1.5 rounded-full overflow-hidden ${
          isDark ? 'bg-white/10' : 'bg-[#17191B]/08'
        }`}>
          <div
            className="h-full rounded-full bg-[#B5A184] transition-all duration-150"
            style={{ width: `${beamIntensity * 100}%` }}
          />
        </div>

        <input
          type="range"
          min="0.1"
          max="1.0"
          step="0.05"
          value={beamIntensity}
          onChange={(e) => onIntensityChange(Number(e.target.value))}
          className="w-full h-1 bg-[#85898B]/20 rounded-lg appearance-none cursor-pointer accent-[#B5A184]"
        />

        {/* Color Temp Selector with Refined Swatches */}
        <div className="grid grid-cols-3 gap-1.5 pt-1">
          {[
            { id: 'cool', label: '6500K Daylight', color: '#F0F4F8' },
            { id: 'neutral', label: '4000K Pure', color: '#FFFFFF' },
            { id: 'warm', label: '3000K Warm', color: '#B5A184' },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => onColorTempChange(item.id as any)}
              className={`py-1.5 rounded-xl text-[10px] font-mono font-bold transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                colorTemp === item.id
                  ? 'bg-[#B5A184] text-[#17191B]'
                  : isDark
                  ? 'border border-[#B5A184]/20 text-[#85898B] hover:text-white'
                  : 'border border-[#17191B]/10 text-[#85898B] hover:text-[#17191B]'
              }`}
            >
              <span
                className="w-2 h-2 rounded-full border border-black/20"
                style={{ backgroundColor: item.color }}
              />
              <span>{item.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* 2. Gobo Pattern Selector */}
      <div className={`pt-2.5 border-t space-y-1.5 ${
        isDark ? 'border-[#B5A184]/20' : 'border-[#17191B]/08'
      }`}>
        <div className="flex justify-between items-center text-[10px] font-mono uppercase tracking-wider text-[#85898B]">
          <span>Optical Gobo Disc</span>
          <span className="text-[#B5A184] font-semibold">{activeGobo}</span>
        </div>

        <div className="grid grid-cols-2 gap-1.5">
          {PROJECTION_GOBOS.map((gobo) => (
            <button
              key={gobo.id}
              onClick={() => onGoboChange(gobo.id)}
              className={`p-2 rounded-xl text-left transition-all cursor-pointer flex flex-col justify-between ${
                activeGobo === gobo.id
                  ? 'bg-[#B5A184] text-[#17191B] font-bold shadow-sm'
                  : isDark
                  ? 'border border-[#B5A184]/20 text-[#85898B] hover:text-white'
                  : 'border border-[#17191B]/08 text-[#85898B] hover:text-[#17191B]'
              }`}
            >
              <span className="text-[10px] font-mono font-bold block truncate">
                {gobo.name}
              </span>
              <span className={`text-[8.5px] truncate mt-0.5 ${
                activeGobo === gobo.id ? 'text-[#17191B]/80 font-medium' : 'text-[#85898B]'
              }`}>
                {gobo.description}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
