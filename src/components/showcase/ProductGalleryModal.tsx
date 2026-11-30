import React, { useState } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import type { ProductConfig } from '../../config/products';

interface ProductGalleryModalProps {
  product: ProductConfig;
  isOpen: boolean;
  onClose: () => void;
  initialIndex?: number;
}

export const ProductGalleryModal: React.FC<ProductGalleryModalProps> = ({
  product,
  isOpen,
  onClose,
  initialIndex = 0,
}) => {
  const [currentIndex, setCurrentIndex] = useState(initialIndex);
  const items = product.media.gallery;

  if (!isOpen || items.length === 0) return null;

  const currentItem = items[currentIndex];

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentIndex((prev) => (prev === 0 ? items.length - 1 : prev - 1));
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentIndex((prev) => (prev === items.length - 1 ? 0 : prev + 1));
  };

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-2xl animate-fadeIn"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-5xl rounded-[32px] p-6 sm:p-8 bg-[#17191B] border border-[#B5A184]/30 shadow-[0_25px_60px_rgba(0,0,0,0.8)] flex flex-col max-h-[90vh] text-left"
      >
        {/* Top Bar */}
        <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-4">
          <div>
            <span className="text-[10.5px] font-mono font-bold uppercase tracking-widest text-[#B5A184]">
              {product.shortName} • ARCHIVE VIEW ({currentIndex + 1} / {items.length})
            </span>
            <h3 className="text-lg font-bold text-white mt-0.5">
              {currentItem.title}
            </h3>
          </div>

          <button
            onClick={onClose}
            className="w-10 h-10 rounded-full border border-white/10 hover:border-[#B5A184] text-[#85898B] hover:text-white flex items-center justify-center cursor-pointer transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Main Display Stage */}
        <div className="relative flex-1 min-h-[350px] sm:min-h-[460px] rounded-2xl bg-black/50 p-4 flex items-center justify-center overflow-hidden border border-white/06">
          <img
            src={currentItem.url}
            alt={currentItem.title}
            className="w-full h-full object-contain rounded-xl"
          />

          {/* Navigation Arrows */}
          {items.length > 1 && (
            <>
              <button
                onClick={handlePrev}
                className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#17191B]/80 backdrop-blur-md border border-white/15 text-white hover:text-[#B5A184] flex items-center justify-center cursor-pointer transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={handleNext}
                className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#17191B]/80 backdrop-blur-md border border-white/15 text-white hover:text-[#B5A184] flex items-center justify-center cursor-pointer transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </>
          )}

          {/* Perspective Angle Pill */}
          <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#17191B]/80 backdrop-blur-md border border-[#B5A184]/30 text-[10px] font-mono text-[#B5A184] font-bold">
            {currentItem.angle}
          </div>
        </div>

        {/* Caption & Thumbnail Strip */}
        <div className="mt-4 pt-3 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-[#85898B] font-normal max-w-xl">
            {currentItem.caption}
          </p>

          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            {items.map((item, i) => (
              <button
                key={i}
                onClick={() => setCurrentIndex(i)}
                className={`relative w-12 h-12 rounded-xl p-1 overflow-hidden transition-all flex-shrink-0 cursor-pointer ${
                  currentIndex === i
                    ? 'border-2 border-[#B5A184] bg-white/10'
                    : 'border border-white/10 opacity-60 hover:opacity-100'
                }`}
              >
                <img src={item.url} alt="" className="w-full h-full object-contain rounded-lg" />
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
