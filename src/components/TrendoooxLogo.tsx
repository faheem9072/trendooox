import React from 'react';

interface TrendoooxLogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showMotto?: boolean;
  className?: string;
  onClick?: () => void;
  dark?: boolean;
}

export const TrendoooxLogo: React.FC<TrendoooxLogoProps> = ({
  size = 'md',
  showMotto = true,
  className = '',
  onClick,
  dark = false,
}) => {
  // Size presets
  const sizeConfig = {
    sm: {
      emblem: 'w-7 h-7',
      text: 'text-base',
      motto: 'text-[7.5px] tracking-[0.28em]',
      gap: 'gap-2.5',
    },
    md: {
      emblem: 'w-9 h-9',
      text: 'text-lg',
      motto: 'text-[8.5px] tracking-[0.3em]',
      gap: 'gap-3',
    },
    lg: {
      emblem: 'w-12 h-12',
      text: 'text-2xl',
      motto: 'text-[10px] tracking-[0.32em]',
      gap: 'gap-3.5',
    },
    xl: {
      emblem: 'w-16 h-16',
      text: 'text-4xl',
      motto: 'text-xs tracking-[0.35em]',
      gap: 'gap-4',
    },
  }[size];

  const content = (
    <div className={`flex items-center ${sizeConfig.gap} select-none ${className}`}>
      {/* Concentric Arcs Emblem */}
      <div className={`relative ${sizeConfig.emblem} flex-shrink-0 flex items-center justify-center rounded-2xl p-1 transition-all duration-300 ${
        dark
          ? 'bg-[#17191B] border border-[#B5A184]/40 shadow-sm'
          : 'bg-white border border-[#17191B]/10 shadow-sm'
      }`}>
        <img
          src="/logos/emblem.png"
          alt="TRENDOOOX Emblem"
          className="w-full h-full object-contain"
        />
      </div>

      {/* Wordmark & Motto */}
      <div className="flex flex-col justify-center leading-none">
        <div className={`font-black font-mono tracking-[0.14em] uppercase ${sizeConfig.text} flex items-baseline ${
          dark ? 'text-white' : 'text-[#17191B]'
        }`}>
          <span>TREND</span>
          <span className="text-[#B5A184] font-extrabold">OOO</span>
          <span>X</span>
        </div>

        {/* Official Motto: ENJOY THE TREND */}
        {showMotto && (
          <div className="flex items-center gap-1.5 mt-0.5">
            <span className={`font-bold uppercase text-[#B5A184] ${sizeConfig.motto} font-sans`}>
              ENJOY THE TREND
            </span>
          </div>
        )}
      </div>
    </div>
  );

  if (onClick) {
    return (
      <button
        onClick={onClick}
        type="button"
        className="group text-left cursor-pointer focus:outline-none"
        aria-label="TRENDOOOX — Enjoy The Trend"
      >
        {content}
      </button>
    );
  }

  return content;
};
