import React from 'react';
import { useShop } from '../context/ShopContext';
import { Sparkles, Shield, Cpu, Award, ArrowRight } from 'lucide-react';

export const AboutPage: React.FC = () => {
  const { navigate, settings } = useShop();

  return (
    <div className="min-h-screen pt-36 pb-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-left bg-[#F3F1EB]">
      <div className="max-w-3xl mb-16">
        <div className="lux-tag mb-4">
          <Sparkles className="w-3 h-3 text-[#B5A184]" />
          <span>BRAND MANIFESTO</span>
        </div>
        <h1 className="editorial-title text-4xl sm:text-6xl text-[#17191B] tracking-tight leading-tight mb-6">
          The Story of <br />
          <span className="text-[#B5A184]">{settings.brandName || 'TRENDOOOX'}.</span>
        </h1>
        <p className="editorial-sub text-base sm:text-lg text-[#85898B] leading-relaxed font-normal">
          {settings.brandName || 'TRENDOOOX'} ({settings.parentBrand || 'by TRIAQOON DYNASTY'}) was conceived under the vision "Enjoy The Trend" to redefine modern electrical, architectural lighting, and home technology through an uncompromising commitment to minimalist luxury, genuine physical materials, and aerodynamic persistence optics.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
        <div className="p-8 rounded-[32px] lux-card-light space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-[#17191B] text-[#B5A184] flex items-center justify-center shadow-sm">
            <Cpu className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-bold text-[#17191B]">Structural Purity</h3>
          <p className="text-xs text-[#85898B] leading-relaxed font-normal">
            We avoid unnecessary decorations. Every rib on our cooling chassis and every chamfer in our 4-blade fan is determined by structural physics and acoustic aerodynamics.
          </p>
        </div>

        <div className="p-8 rounded-[32px] lux-card-light space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-[#17191B] text-[#B5A184] flex items-center justify-center shadow-sm">
            <Shield className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-bold text-[#17191B]">Architectural Harmony</h3>
          <p className="text-xs text-[#85898B] leading-relaxed font-normal">
            Designed for discerning living spaces where smart controls and physical hardware blend seamlessly into warm, tactile surfaces.
          </p>
        </div>

        <div className="p-8 rounded-[32px] lux-card-light space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-[#17191B] text-[#B5A184] flex items-center justify-center shadow-sm">
            <Award className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-bold text-[#17191B]">Hardware Authenticity</h3>
          <p className="text-xs text-[#85898B] leading-relaxed font-normal">
            Honest hardware representation. We showcase our original products with true photography and authentic video footage, rejecting fabricated specifications.
          </p>
        </div>
      </div>

      <div className="p-8 sm:p-12 rounded-[36px] bg-[#17191B] text-[#F3F1EB] border border-[#B5A184]/30 shadow-xl flex flex-col md:flex-row items-center justify-between gap-8">
        <div>
          <span className="text-[10.5px] uppercase font-mono tracking-widest text-[#B5A184] font-bold">Experience the Hardware</span>
          <h2 className="editorial-title text-2xl sm:text-3xl text-white mt-1">Discover Our Two Flagship Products</h2>
          <p className="text-xs sm:text-sm text-[#85898B] max-w-xl mt-2 font-normal">
            The 4-Blade X-Design LED Ceiling Fan and the 35W Directional LED Spotlight.
          </p>
        </div>
        <button
          onClick={() => navigate('/products')}
          className="px-8 py-4 rounded-full bg-[#B5A184] text-[#17191B] hover:bg-[#C5B398] font-bold text-xs uppercase tracking-wider flex items-center gap-2 cursor-pointer flex-shrink-0 transition-colors shadow-md"
        >
          <span>View Catalogue</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
