import React from 'react';
import { Camera, Layers, ZoomIn, Eye, RotateCw } from 'lucide-react';

export type CameraPresetType = 'hero' | 'front' | 'side' | 'top' | 'closeUp' | 'exploded';

interface CameraAngleBarProps {
  currentPreset: CameraPresetType;
  onSelectPreset: (preset: CameraPresetType) => void;
  exploded: boolean;
  onToggleExploded: () => void;
}

export const CameraAngleBar: React.FC<CameraAngleBarProps> = ({
  currentPreset,
  onSelectPreset,
  exploded,
  onToggleExploded,
}) => {
  const presets: { id: CameraPresetType; label: string; icon: any }[] = [
    { id: 'hero', label: '360° Studio', icon: Camera },
    { id: 'front', label: 'Front', icon: Eye },
    { id: 'side', label: 'Profile', icon: RotateCw },
    { id: 'top', label: 'Overhead', icon: Layers },
    { id: 'closeUp', label: 'Macro', icon: ZoomIn },
  ];

  return (
    <div className={`flex flex-wrap items-center gap-1.5 p-1.5 rounded-full backdrop-blur-md transition-all duration-500 ${
      exploded
        ? 'bg-[#17191B]/90 border border-[#B5A184]/25 shadow-lg'
        : 'bg-white/85 border border-[#17191B]/08 shadow-sm'
    }`}>
      {presets.map((p) => {
        const Icon = p.icon;
        const active = currentPreset === p.id && !exploded;
        return (
          <button
            key={p.id}
            onClick={() => onSelectPreset(p.id)}
            className={`px-3 py-1.5 rounded-full text-[10.5px] font-mono font-bold tracking-wider uppercase flex items-center gap-1.5 transition-all cursor-pointer ${
              active
                ? exploded
                  ? 'bg-[#B5A184] text-[#17191B]'
                  : 'bg-[#17191B] text-[#FFFFFF]'
                : exploded
                ? 'text-[#85898B] hover:text-[#FFFFFF]'
                : 'text-[#85898B] hover:text-[#17191B]'
            }`}
          >
            <Icon className="w-3 h-3" />
            <span>{p.label}</span>
          </button>
        );
      })}

      <div className={`w-px h-4 mx-0.5 ${exploded ? 'bg-[#B5A184]/30' : 'bg-[#17191B]/12'}`} />

      {/* Exploded View Toggle Button */}
      <button
        onClick={onToggleExploded}
        className={`px-3.5 py-1.5 rounded-full text-[10.5px] font-mono font-bold tracking-wider uppercase flex items-center gap-1.5 transition-all cursor-pointer ${
          exploded
            ? 'bg-[#B5A184] text-[#17191B] font-bold shadow-[0_2px_10px_rgba(181,161,132,0.4)]'
            : 'border border-[#B5A184]/50 text-[#17191B] hover:bg-[#B5A184]/15'
        }`}
      >
        <Layers className="w-3 h-3" />
        <span>{exploded ? 'Assembled View' : 'Exploded View'}</span>
      </button>
    </div>
  );
};
