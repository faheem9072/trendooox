import React from 'react';
import { useShop } from '../context/ShopContext';
import { motion } from 'framer-motion';
import { ArrowRight, Zap, Eye, Sparkles } from 'lucide-react';
import { InteractiveHologramStudio } from './InteractiveHologramStudio';

export const Hero: React.FC = () => {
  const { settings, navigate, addToCart } = useShop();

  return (
    <section className="relative min-h-screen pt-36 pb-20 flex flex-col items-center justify-center overflow-hidden royal-electronic-mesh">
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-b from-[#0052FF]/20 via-[#00D4FF]/5 to-transparent rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10">
        
        {/* Hero Top Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-16 text-left">
          
          {/* Typography */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7 flex flex-col items-start"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full neu-flat mb-6 border border-[rgba(0,102,255,0.3)]">
              <span className="w-2.5 h-2.5 rounded-full bg-[#00F0FF] animate-pulse shadow-[0_0_8px_#00F0FF]" />
              <span className="text-xs font-extrabold tracking-[0.2em] text-[#00F0FF] uppercase">
                {settings.brandName || 'TRENDOOOX'} • {settings.tagline || 'ENJOY THE TREND'}
              </span>
            </div>

            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.08] mb-6 text-[var(--neu-text-primary)]">
              <span>Enjoy The</span>{' '}
              <span className="text-royal-gradient">Trend.</span>
            </h1>

            <p className="text-base sm:text-lg text-[var(--neu-text-secondary)] font-medium leading-relaxed max-w-xl mb-8">
              {settings.heroSubtext ||
                'Experience next-generation aerodynamic lighting and tactile electronic technology. Built with royal blue obsidian finishes and interactive persistence-of-vision LED innovation.'}
            </p>

            <div className="flex flex-wrap items-center gap-4 w-full sm:w-auto">
              <button
                onClick={() => navigate('/products')}
                className="px-8 py-4 rounded-2xl neu-accent-btn font-extrabold text-xs tracking-wider uppercase flex items-center gap-2.5 cursor-pointer"
              >
                <span>EXPLORE COLLECTION</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => addToCart('fan', 1)}
                className="px-8 py-4 rounded-2xl neu-button font-extrabold text-xs tracking-wider uppercase text-[var(--neu-text-primary)] hover:text-[#00F0FF] flex items-center gap-2 cursor-pointer"
              >
                <Zap className="w-4 h-4 text-[var(--neu-accent)]" />
                <span>ORDER NOW</span>
              </button>
            </div>
          </motion.div>

          {/* Right Preview Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-5 relative"
          >
            <div className="rounded-[36px] neu-card p-6 flex flex-col items-center justify-between border border-[rgba(0,102,255,0.3)] shadow-[0_20px_50px_rgba(0,102,255,0.3)]">
              <div className="w-full flex items-center justify-between mb-4">
                <span className="text-xs font-bold text-[#00F0FF] neu-flat px-3 py-1 rounded-full uppercase tracking-wider">
                  Flagship Hardware
                </span>
                <span className="text-xs text-[var(--neu-text-secondary)] font-mono font-bold">
                  4-Blade X-Geometry
                </span>
              </div>

              <div
                onClick={() => navigate('/product/fan')}
                className="relative w-full aspect-square max-h-[320px] rounded-[32px] neu-inset p-4 flex items-center justify-center cursor-pointer group overflow-hidden"
              >
                <img
                  src="/assets/fan_x_front.png"
                  alt="TRENDOOOX 4-Blade X-Design LED Ceiling Fan"
                  className="w-full h-full object-contain rounded-[26px] filter drop-shadow-[0_10px_25px_rgba(0,102,255,0.4)] group-hover:scale-108 transition-transform duration-500"
                />
                <div className="absolute bottom-3 right-3 px-3.5 py-1.5 rounded-full neu-button text-xs font-bold text-[var(--neu-text-primary)] group-hover:text-[#00F0FF] flex items-center gap-1.5">
                  <Eye className="w-3.5 h-3.5 text-[#00F0FF]" />
                  <span>Inspect Hardware</span>
                </div>
              </div>

              <div className="w-full mt-4 flex items-center justify-between">
                <div>
                  <span className="text-xs font-bold text-[var(--neu-text-primary)] block">
                    Obsidian Matte Finish
                  </span>
                  <span className="text-[11px] text-[var(--neu-text-secondary)]">
                    Original physical photograph
                  </span>
                </div>
                <button
                  onClick={() => navigate('/product/fan')}
                  className="px-4 py-2 rounded-xl neu-button text-xs font-extrabold text-[var(--neu-accent)] flex items-center gap-1 cursor-pointer"
                >
                  <span>Details</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </motion.div>

        </div>

        {/* ENTERTAINMENT & ENGAGEMENT CENTERPIECE: Interactive Holographic Studio */}
        <div className="w-full pt-4">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full neu-flat text-xs font-bold text-[#00F0FF] uppercase tracking-[0.2em] mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Interactive Customer Experience</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-[var(--neu-text-primary)] tracking-tight">
              Test The Holographic Rotor Live
            </h2>
            <p className="text-sm text-[var(--neu-text-secondary)] mt-2 font-medium">
              Engage directly with the rotor velocity, adjust POV holographic light projections, and experience synthesized acoustic sound.
            </p>
          </div>

          <InteractiveHologramStudio
            onAddToCart={() => addToCart('fan', 1)}
            onInspectDetails={() => navigate('/product/fan')}
          />
        </div>

      </div>
    </section>
  );
};
