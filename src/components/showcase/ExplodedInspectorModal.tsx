import React from 'react';
import type { ExplodedComponent } from '../../config/products';
import { X, Layers } from 'lucide-react';

interface ExplodedInspectorModalProps {
  component: ExplodedComponent | null;
  onClose: () => void;
  onAssembleAll: () => void;
}

export const ExplodedInspectorModal: React.FC<ExplodedInspectorModalProps> = ({
  component,
  onClose,
  onAssembleAll,
}) => {
  if (!component) return null;

  return (
    <div className="fixed bottom-24 right-6 z-50 w-full max-w-sm rounded-[28px] p-6 bg-[#17191B]/95 backdrop-blur-2xl border border-[#B5A184]/35 shadow-[0_25px_60px_rgba(0,0,0,0.7)] animate-fadeIn text-left text-[#F3F1EB]">
      {/* Header */}
      <div className="flex items-start justify-between pb-3 border-b border-[#B5A184]/20 mb-4">
        <div>
          <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#B5A184]">
            {component.category}
          </span>
          <h3 className="text-base font-bold text-white mt-0.5">
            {component.name}
          </h3>
        </div>
        <button
          onClick={onClose}
          className="w-8 h-8 rounded-full border border-white/10 hover:border-[#B5A184] text-[#85898B] hover:text-white flex items-center justify-center cursor-pointer transition-colors"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Description */}
      <p className="text-xs text-[#85898B] leading-relaxed font-medium mb-4">
        {component.description}
      </p>

      {/* Material Specification */}
      <div className="p-3.5 rounded-2xl bg-white/05 border border-white/08 mb-4 space-y-1">
        <span className="text-[9.5px] uppercase font-bold text-[#B5A184] tracking-wider block">
          Material & Architecture
        </span>
        <span className="text-xs text-white font-semibold block">
          {component.material}
        </span>
      </div>

      {/* Specs Key-Values */}
      {component.specs && component.specs.length > 0 && (
        <div className="space-y-2 mb-5">
          {component.specs.map((s, i) => (
            <div key={i} className="flex justify-between items-center text-xs">
              <span className="text-[#85898B] font-medium">{s.label}</span>
              <span className="text-white font-mono font-bold">{s.value}</span>
            </div>
          ))}
        </div>
      )}

      {/* Action Footer */}
      <div className="pt-2 flex items-center gap-2">
        <button
          onClick={onAssembleAll}
          className="flex-1 py-2.5 rounded-full border border-[#B5A184]/40 hover:bg-[#B5A184]/15 text-xs font-mono font-bold text-white flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
        >
          <Layers className="w-3.5 h-3.5 text-[#B5A184]" />
          <span>Assemble All</span>
        </button>
        <button
          onClick={onClose}
          className="px-5 py-2.5 rounded-full bg-[#B5A184] text-[#17191B] text-xs font-bold hover:bg-[#C5B398] cursor-pointer transition-colors"
        >
          Done
        </button>
      </div>
    </div>
  );
};
