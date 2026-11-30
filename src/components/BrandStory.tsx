import React from 'react';
import { motion } from 'framer-motion';
import { Cpu, Compass, Layers, Sparkles } from 'lucide-react';

export const BrandStory: React.FC = () => {
  return (
    <section className="relative py-32 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto overflow-hidden text-left bg-[#F3F1EB]">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center relative z-10">
        
        {/* Left Column: Architectural Composition */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="lg:col-span-5 relative"
        >
          <div className="relative rounded-[36px] lux-card-light p-8 sm:p-10 space-y-6">
            <div className="w-12 h-12 rounded-2xl bg-[#17191B] text-[#B5A184] flex items-center justify-center shadow-sm">
              <Sparkles className="w-6 h-6" />
            </div>

            <h3 className="editorial-title text-2xl sm:text-3xl text-[#17191B] tracking-tight leading-snug">
              Enjoy The Trend with <span className="text-[#B5A184]">TRENDOOOX</span>.
            </h3>

            <p className="editorial-sub text-sm text-[#85898B] leading-relaxed font-normal">
              TRENDOOOX conceives aerodynamic and optical technology as sculpted tactile hardware that merges into modern architecture with quiet, timeless elegance.
            </p>
            
            <div className="pt-6 border-t border-[#17191B]/08 grid grid-cols-2 gap-4">
              <div className="p-4 rounded-2xl bg-[#EAE6DE]/50 border border-[#17191B]/06">
                <span className="block text-2xl font-bold text-[#17191B] font-mono">0.0%</span>
                <span className="text-[10px] text-[#85898B] uppercase tracking-wider font-semibold">Gimmicks</span>
              </div>
              <div className="p-4 rounded-2xl bg-[#EAE6DE]/50 border border-[#B5A184]/30">
                <span className="block text-2xl font-bold text-[#B5A184] font-mono">100%</span>
                <span className="text-[10px] text-[#85898B] uppercase tracking-wider font-semibold">Physical Purity</span>
              </div>
            </div>
          </div>

          <div className="absolute -bottom-5 -right-3 sm:right-6 px-4 py-2 rounded-full bg-[#17191B] text-white border border-[#B5A184]/35 shadow-md flex items-center gap-2.5">
            <div className="w-2 h-2 rounded-full bg-[#B5A184]" />
            <span className="text-[10.5px] font-bold tracking-widest uppercase font-mono text-[#F3F1EB]">
              TRIAQOON DYNASTY
            </span>
          </div>
        </motion.div>

        {/* Right Column: Narrative */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="lg:col-span-7 flex flex-col items-start"
        >
          <div className="lux-tag mb-6">
            <Sparkles className="w-3 h-3 text-[#B5A184]" />
            <span>BRAND ARCHITECTURE</span>
          </div>

          <h2 className="editorial-title text-3xl sm:text-5xl lg:text-6xl text-[#17191B] tracking-tight leading-tight mb-6">
            Technology Meets <br />
            <span className="text-[#B5A184]">Architectural Form.</span>
          </h2>

          <p className="editorial-sub text-base sm:text-lg text-[#85898B] leading-relaxed font-normal mb-8">
            TRENDOOOX by Triaqoon Dynasty was created to unite heavy-duty industrial electrical craftsmanship with warm minimalist aesthetics under one clear motto: <strong className="text-[#17191B] font-semibold">Enjoy The Trend</strong>.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 w-full pt-2">
            <div className="p-6 rounded-3xl lux-card-light space-y-3">
              <div className="w-10 h-10 rounded-xl bg-[#17191B] text-[#B5A184] flex items-center justify-center shadow-sm">
                <Cpu className="w-5 h-5" />
              </div>
              <h4 className="text-sm font-bold text-[#17191B]">Thermal Chassis</h4>
              <p className="text-xs text-[#85898B] leading-relaxed font-normal">
                Ribbed extrusion profiles engineered to maximize surface area and convective heat dissipation.
              </p>
            </div>

            <div className="p-6 rounded-3xl lux-card-light space-y-3">
              <div className="w-10 h-10 rounded-xl bg-[#17191B] text-[#B5A184] flex items-center justify-center shadow-sm">
                <Layers className="w-5 h-5" />
              </div>
              <h4 className="text-sm font-bold text-[#17191B]">Balanced Rotor</h4>
              <p className="text-xs text-[#85898B] leading-relaxed font-normal">
                The 4-blade X-geometry distributes centrifugal load evenly with whisper-quiet airflow.
              </p>
            </div>

            <div className="p-6 rounded-3xl lux-card-light space-y-3">
              <div className="w-10 h-10 rounded-xl bg-[#17191B] text-[#B5A184] flex items-center justify-center shadow-sm">
                <Compass className="w-5 h-5" />
              </div>
              <h4 className="text-sm font-bold text-[#17191B]">Precision Optics</h4>
              <p className="text-xs text-[#85898B] leading-relaxed font-normal">
                Refractive cylindrical lenses deliver controlled, glare-minimized light throws.
              </p>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
};
