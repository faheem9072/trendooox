import React from 'react';
import { useShop } from '../context/ShopContext';
import { Shield, Cpu, Award, ArrowRight } from 'lucide-react';

export const AboutPage: React.FC = () => {
  const { navigate, settings } = useShop();
  const brandName = settings.brandName || 'FINDO';

  return (
    <div className="min-h-screen py-14 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto text-left bg-white">
      <div className="max-w-3xl mb-12">
        <span className="text-xs font-bold uppercase tracking-wider text-[#16A34A]">
          About {brandName}
        </span>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-[#0F1619] mt-2 mb-4">
          Simple, Reliable LED &amp; 3D Display Hardware.
        </h1>
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
          {brandName} ({settings.domainName || 'getfindo.in'}) supplies 35 cm &amp; 42 cm 2-Blade and 45 cm 4-Blade 3D hologram LED fans and directional LED spotlights across India. Built for retail stores, cafes, exhibitions, showrooms, and modern interiors.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-14">
        <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
          <div className="w-10 h-10 rounded-lg bg-[#0F1619] text-[#65D000] flex items-center justify-center">
            <Cpu className="w-5 h-5" />
          </div>
          <h3 className="text-lg font-bold text-[#0F1619]">Tested Hardware</h3>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Every LED blade, motor unit, and spotlight driver is quality checked prior to dispatch.
          </p>
        </div>

        <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
          <div className="w-10 h-10 rounded-lg bg-[#0F1619] text-[#65D000] flex items-center justify-center">
            <Shield className="w-5 h-5" />
          </div>
          <h3 className="text-lg font-bold text-[#0F1619]">Verified Payments</h3>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Secure online checkout via Razorpay, UPI, and Cash on Delivery across serviceable Indian pin codes.
          </p>
        </div>

        <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
          <div className="w-10 h-10 rounded-lg bg-[#0F1619] text-[#65D000] flex items-center justify-center">
            <Award className="w-5 h-5" />
          </div>
          <h3 className="text-lg font-bold text-[#0F1619]">Direct Support</h3>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Shipping included across India, optional 1-Year warranty (+₹950/-), and direct WhatsApp guidance for mounting and app setup.
          </p>
        </div>
      </div>

      <div className="p-8 rounded-2xl bg-[#0F1619] text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div>
          <h2 className="text-2xl font-bold">Ready to explore our products?</h2>
          <p className="text-xs sm:text-sm text-slate-300 mt-1">
            View specifications, pricing, and instant checkout options.
          </p>
        </div>
        <button
          onClick={() => navigate('/products')}
          className="px-6 py-3 rounded-lg bg-[#65D000] text-[#0F1619] hover:bg-[#77e012] font-bold text-sm flex items-center gap-2 cursor-pointer shrink-0"
        >
          <span>Shop Products</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
