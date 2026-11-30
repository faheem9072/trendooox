import React from 'react';
import { PrototypeFanCanvas } from '../components/canvas/PrototypeFanCanvas';
import { PrototypeHero } from '../components/hero/PrototypeHero';
import { PrototypeShopSection } from '../components/showcase/PrototypeShopSection';
import { useShop } from '../context/ShopContext';
import { MessageCircle } from 'lucide-react';

export const HomePage: React.FC = () => {
  const { settings, setCartOpen } = useShop();

  const handleOpenWhatsApp = () => {
    const phone = settings.whatsappNumber || '91XXXXXXXXXX';
    const msg = 'Hi Triqooon Dynasty, I want to know more about the trendooox holographic LED wall fan.';
    window.open(`https://wa.me/${phone}?text=${encodeURIComponent(msg)}`, '_blank');
  };

  return (
    <div className="relative w-full min-h-screen bg-[#04050c] text-[#e9f0ff] selection:bg-[#4cc9ff] selection:text-[#04050c]">
      {/* 1. FIXED BACKGROUND CANVAS - EXACT PROTOTYPE REPRODUCTION */}
      <PrototypeFanCanvas heroElementId="hero" />

      {/* 2. 5 HERO SECTIONS WITH SCROLL KEYFRAMES & EXPLODED VIEW */}
      <PrototypeHero onShopClick={() => setCartOpen(true)} />

      {/* 3. PRODUCT SHOWCASE & SIZES GRID */}
      <PrototypeShopSection />

      {/* 4. PROTOTYPE FOOTER */}
      <footer className="relative z-20 bg-[#04050c] text-center py-16 px-[6vw] border-t border-white/10 text-xs text-[#7d8bb0]">
        <div className="max-w-md mx-auto space-y-5">
          <button
            onClick={handleOpenWhatsApp}
            className="w-full py-3.5 px-6 rounded-full font-bold text-sm tracking-wide bg-[#25d366] text-[#04230f] hover:bg-[#20ba5a] active:scale-95 transition-all shadow-[0_0_25px_rgba(37,211,102,0.4)] flex items-center justify-center gap-2 cursor-pointer"
          >
            <MessageCircle className="w-5 h-5 fill-current" />
            Order on WhatsApp
          </button>
          <div className="pt-4 flex flex-col items-center gap-1">
            <p className="font-semibold text-[#e9f0ff] tracking-wider uppercase">
              trendooox • Triqooon Dynasty
            </p>
            <p>&copy; {new Date().getFullYear()} Triqooon Dynasty. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};
