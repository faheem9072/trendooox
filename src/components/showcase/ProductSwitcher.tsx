import React from 'react';
import type { ProductId } from '../../config/products';

interface ProductSwitcherProps {
  activeProduct: ProductId;
  onSwitch: (id: ProductId) => void;
  isDark?: boolean;
}

export const ProductSwitcher: React.FC<ProductSwitcherProps> = ({
  activeProduct,
  onSwitch,
  isDark = false,
}) => {
  return (
    <div className={`fixed bottom-8 left-1/2 -translate-x-1/2 z-40 flex items-center p-1.5 rounded-full backdrop-blur-xl transition-all duration-500 ${
      isDark
        ? 'bg-[#17191B]/90 border border-[#B5A184]/30 shadow-[0_20px_50px_rgba(0,0,0,0.6)]'
        : 'bg-[#F3F1EB]/95 border border-[#17191B]/10 shadow-[0_15px_40px_rgba(23,25,27,0.08)]'
    }`}>
      {/* Product 01: Hologram Fan */}
      <button
        onClick={() => onSwitch('fan')}
        className={`relative px-6 sm:px-7 py-3 rounded-full text-[11px] font-mono font-bold tracking-wider uppercase transition-all duration-300 flex items-center gap-2.5 cursor-pointer ${
          activeProduct === 'fan'
            ? 'bg-[#17191B] text-[#FFFFFF] shadow-md border border-[#B5A184]/40'
            : isDark
            ? 'text-[#85898B] hover:text-[#FFFFFF]'
            : 'text-[#85898B] hover:text-[#17191B]'
        }`}
      >
        <span className="text-[10px] text-[#B5A184]">01</span>
        <span>HOLOGRAM FAN</span>
        {activeProduct === 'fan' && (
          <span className="w-1.5 h-1.5 rounded-full bg-[#B5A184]" />
        )}
      </button>

      {/* Champagne Divider */}
      <div className="w-px h-5 bg-[#B5A184]/30 mx-1" />

      {/* Product 02: LED Projector */}
      <button
        onClick={() => onSwitch('projector')}
        className={`relative px-6 sm:px-7 py-3 rounded-full text-[11px] font-mono font-bold tracking-wider uppercase transition-all duration-300 flex items-center gap-2.5 cursor-pointer ${
          activeProduct === 'projector'
            ? 'bg-[#17191B] text-[#FFFFFF] shadow-md border border-[#B5A184]/40'
            : isDark
            ? 'text-[#85898B] hover:text-[#FFFFFF]'
            : 'text-[#85898B] hover:text-[#17191B]'
        }`}
      >
        <span className="text-[10px] text-[#B5A184]">02</span>
        <span>LED PROJECTOR</span>
        {activeProduct === 'projector' && (
          <span className="w-1.5 h-1.5 rounded-full bg-[#B5A184]" />
        )}
      </button>
    </div>
  );
};
