import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle2, Box, AlertCircle, FileCode } from 'lucide-react';

interface AssetStatusModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AssetStatusModal: React.FC<AssetStatusModalProps> = ({ isOpen, onClose }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 select-none">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#17191B]/80 backdrop-blur-xl"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 16 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-2xl bg-[#17191B] border border-[#B5A184]/40 rounded-[28px] p-6 sm:p-8 text-[#F3F1EB] shadow-[0_24px_64px_rgba(0,0,0,0.6)] z-10 max-h-[90vh] overflow-y-auto"
          >
            {/* Header */}
            <div className="flex items-start justify-between mb-6 pb-5 border-b border-[#B5A184]/20">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-[#B5A184]/15 border border-[#B5A184]/30 flex items-center justify-center text-[#B5A184]">
                  <Box className="w-5 h-5" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-mono tracking-widest uppercase text-[#B5A184] font-bold">
                      PIPELINE SPECIFICATION
                    </span>
                    <span className="px-2 py-0.5 rounded-full text-[9px] font-mono uppercase bg-[#B5A184]/20 text-[#B5A184] border border-[#B5A184]/30">
                      GLB-READY
                    </span>
                  </div>
                  <h3 className="editorial-title text-xl sm:text-2xl font-bold tracking-tight text-white mt-1">
                    3D Asset Status: Prototype Architecture
                  </h3>
                </div>
              </div>
              <button
                onClick={onClose}
                className="p-2 rounded-xl border border-[#B5A184]/20 text-[#85898B] hover:text-white hover:border-[#B5A184] transition-all cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Informational Banner */}
            <div className="p-4 rounded-2xl bg-[#B5A184]/10 border border-[#B5A184]/25 flex items-start gap-3 mb-6">
              <AlertCircle className="w-5 h-5 text-[#B5A184] shrink-0 mt-0.5" />
              <div className="text-xs text-[#EAE6DE] leading-relaxed">
                <p className="font-semibold text-[#B5A184] mb-1">
                  Active Asset: Procedural CAD-Accurate Prototype
                </p>
                <p>
                  This working prototype is accurately proportioned based on your supplied product photographs and videos. Every component is independently modeled in a hierarchical node tree so that when your final production-ready GLB model is ready, it replaces this prototype with zero code changes.
                </p>
              </div>
            </div>

            {/* Drop-in Instructions */}
            <div className="mb-6 space-y-3">
              <h4 className="text-xs font-mono font-bold tracking-wider text-[#B5A184] uppercase">
                Drop-in Replacement Instructions
              </h4>
              <div className="p-4 rounded-2xl bg-[#111315] border border-white/08 space-y-2 font-mono text-xs text-[#B9BEC1]">
                <div className="flex items-center gap-2 text-white">
                  <FileCode className="w-4 h-4 text-[#B5A184]" />
                  <span>Target Destination:</span>
                </div>
                <code className="block p-2.5 rounded-xl bg-black/50 text-[#B5A184] text-[11px] select-all">
                  public/models/fan/hologram-fan.glb
                </code>
                <p className="text-[11px] text-[#85898B] pt-1">
                  The application automatically checks for this file. Once detected, the 3D canvas seamlessly mounts your final GLB model while preserving camera splines, lighting, and scroll animations.
                </p>
              </div>
            </div>

            {/* Node Naming Convention */}
            <div className="space-y-3">
              <h4 className="text-xs font-mono font-bold tracking-wider text-[#B5A184] uppercase flex items-center justify-between">
                <span>Required Component Node Hierarchy</span>
                <span className="text-[10px] text-[#85898B] font-normal">8 Named Objects</span>
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                {[
                  { name: 'Blade_01_TopRight', desc: 'Rotor arm (+45° X-wing orientation)' },
                  { name: 'Blade_02_BottomRight', desc: 'Rotor arm (+135° orientation)' },
                  { name: 'Blade_03_BottomLeft', desc: 'Rotor arm (+225° orientation)' },
                  { name: 'Blade_04_TopLeft', desc: 'Rotor arm (+315° orientation)' },
                  { name: 'Hub_Cap', desc: 'Front CNC drive hub with 8 hex fasteners' },
                  { name: 'Motor_Assembly', desc: 'Brushless stator with copper coil windings' },
                  { name: 'Control_PCB', desc: 'Logic controller board & video processing' },
                  { name: 'Mounting_Chassis', desc: 'Rear structural flange & cable gland' },
                ].map((item) => (
                  <div
                    key={item.name}
                    className="p-3 rounded-xl bg-[#111315] border border-white/06 flex flex-col justify-between"
                  >
                    <div className="flex items-center gap-1.5 font-mono text-[11px] font-bold text-[#B5A184]">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#B5A184]" />
                      <span>{item.name}</span>
                    </div>
                    <span className="text-[10.5px] text-[#85898B] mt-1">{item.desc}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Close Button */}
            <div className="mt-6 pt-5 border-t border-[#B5A184]/20 flex justify-end">
              <button
                onClick={onClose}
                className="px-6 py-2.5 rounded-full bg-[#B5A184] text-[#17191B] font-bold text-xs uppercase tracking-wider hover:bg-white transition-all cursor-pointer shadow-md"
              >
                Understood & Close
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
