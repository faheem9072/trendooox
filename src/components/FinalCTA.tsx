import React from 'react';
import { useShop } from '../context/ShopContext';
import { ArrowRight, Sparkles } from 'lucide-react';

export const FinalCTA: React.FC = () => {
  const { navigate } = useShop();

  return (
    <section className="relative py-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="relative rounded-[40px] neu-card p-10 sm:p-16 text-center">
        <div className="relative z-10 max-w-2xl mx-auto flex flex-col items-center">
          <div className="w-14 h-14 rounded-2xl neu-button flex items-center justify-center mb-6 text-[var(--neu-accent)]">
            <Sparkles className="w-7 h-7" />
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold text-[var(--neu-text-primary)] tracking-tight leading-tight mb-6">
            Upgrade Your Space <br />
            <span className="text-[var(--neu-accent)]">with TRENDOOOX.</span>
          </h2>

          <p className="text-base sm:text-lg text-[var(--neu-text-secondary)] mb-10 leading-relaxed font-medium max-w-xl">
            Enjoy The Trend. Bring tactile royal electronic blue neumorphism, high-performance LED illumination, and architectural distinction into your environment.
          </p>

          <button
            onClick={() => navigate('/products')}
            className="px-10 py-4 rounded-2xl neu-accent-btn font-extrabold text-xs tracking-wider uppercase flex items-center gap-3 cursor-pointer"
          >
            <span>EXPLORE PRODUCTS</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
};
