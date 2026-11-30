import React, { useEffect, useRef } from 'react';

interface PrototypeHeroProps {
  onShopClick?: () => void;
}

export const PrototypeHero: React.FC<PrototypeHeroProps> = ({ onShopClick }) => {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    const sections = containerRef.current.querySelectorAll('.proto-section');

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
          } else {
            entry.target.classList.remove('in');
          }
        });
      },
      { threshold: 0.35 }
    );

    sections.forEach((sec) => observer.observe(sec));

    return () => {
      sections.forEach((sec) => observer.unobserve(sec));
    };
  }, []);

  const handleScrollToShop = (e: React.MouseEvent) => {
    e.preventDefault();
    if (onShopClick) {
      onShopClick();
    } else {
      const shopEl = document.getElementById('shop');
      if (shopEl) {
        shopEl.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <div id="hero" ref={containerRef} className="relative z-10 w-full select-none overflow-x-hidden">
      {/* SECTION 1: Make your brand float */}
      <section className="proto-section min-h-[100dvh] flex flex-col justify-end md:justify-center items-start px-5 sm:px-8 md:px-[6vw] pb-12 sm:pb-14 md:pb-0 relative z-10">
        <div className="proto-t max-w-[460px] w-full">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/40 border border-[#4cc9ff]/30 text-[10px] sm:text-xs font-semibold text-[#4cc9ff] tracking-wider uppercase mb-3 sm:mb-4 backdrop-blur-md shadow-[0_0_15px_rgba(76,201,255,0.2)]">
            <img src="/logos/emblem.png" alt="trendooox" className="w-3.5 h-3.5 object-contain filter drop-shadow-[0_0_4px_#4cc9ff]" />
            <span>trendooox • Enjoy The Trend</span>
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-black tracking-tight leading-[1.08] mb-3 sm:mb-4 text-[#e9f0ff]">
            Make your brand <span className="text-[#4cc9ff] drop-shadow-[0_0_25px_rgba(76,201,255,0.6)]">float.</span>
          </h1>
          <p className="text-[#a9b6d6] text-xs sm:text-sm md:text-base leading-relaxed mb-5 sm:mb-6 font-normal">
            The trendooox 3D holographic LED wall fan by Triqooon Dynasty. Your logo, products, and visual promotions hanging in mid-air.
          </p>
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4">
            <a
              href="#shop"
              onClick={handleScrollToShop}
              className="inline-flex items-center justify-center min-h-[44px] px-6 sm:px-7 py-3 rounded-full font-bold text-xs sm:text-sm tracking-wide text-[#04050c] bg-gradient-to-r from-[#4cc9ff] to-[#b86bff] hover:opacity-90 transition-all duration-300 shadow-[0_0_25px_rgba(76,201,255,0.4)] active:scale-95 text-center"
            >
              Buy now
            </a>
            <span className="text-[11px] sm:text-xs text-[#7d8bb0] font-medium tracking-wide text-center sm:text-left">
              Starting from ₹6,999 • Free Pan-India Delivery
            </span>
          </div>
        </div>
        <div className="proto-hint absolute bottom-3 sm:bottom-[3vh] left-1/2 -translate-x-1/2 text-[10px] sm:text-xs tracking-[0.25em] text-[#7d8bb0] flex flex-col items-center gap-1.5 pointer-events-none">
          <span>SCROLL</span>
          <div className="w-0.5 h-4 sm:h-5 rounded-full bg-gradient-to-b from-[#4cc9ff] to-transparent animate-pulse" />
        </div>
      </section>

      {/* SECTION 2: A screen without a screen */}
      <section className="proto-section proto-r min-h-[100dvh] flex flex-col justify-end md:justify-center md:items-end px-5 sm:px-8 md:px-[6vw] pb-12 sm:pb-14 md:pb-0 relative z-10">
        <div className="proto-t max-w-[460px] w-full text-left">
          <div className="inline-block px-3 py-1 rounded-full bg-[#4cc9ff]/10 border border-[#4cc9ff]/30 text-[10px] sm:text-xs font-semibold text-[#4cc9ff] tracking-wider uppercase mb-3 backdrop-blur-md">
            Next-Gen Display Technology
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-5xl font-black tracking-tight leading-tight mb-3 sm:mb-4 text-[#e9f0ff]">
            A screen without a screen.
          </h2>
          <ul className="space-y-2 sm:space-y-2.5 mb-4 sm:mb-6 text-[#cfe0ff] text-xs sm:text-sm">
            <li className="flex items-center gap-2.5">
              <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-[#4cc9ff] shadow-[0_0_10px_#4cc9ff] shrink-0" />
              <span>Floating 3D hologram effect with zero visible frame</span>
            </li>
            <li className="flex items-center gap-2.5">
              <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-[#4cc9ff] shadow-[0_0_10px_#4cc9ff] shrink-0" />
              <span>Ultra-bright 22-LED micro cluster blades for daytime visibility</span>
            </li>
            <li className="flex items-center gap-2.5">
              <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-[#4cc9ff] shadow-[0_0_10px_#4cc9ff] shrink-0" />
              <span>High-speed WiFi control directly from iOS / Android phone</span>
            </li>
            <li className="flex items-center gap-2.5">
              <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-[#4cc9ff] shadow-[0_0_10px_#4cc9ff] shrink-0" />
              <span>Easy solid wall mount bracket & whisper-quiet brushless motor</span>
            </li>
          </ul>
          <p className="text-[#a9b6d6] text-xs sm:text-sm leading-relaxed">
            High refresh rate POV technology stops shoppers in their tracks to record and share on Instagram.
          </p>
        </div>
      </section>

      {/* SECTION 3: Look inside (Exploded View) */}
      <section className="proto-section proto-c min-h-[100dvh] flex flex-col justify-end items-center px-5 sm:px-8 md:px-[6vw] pb-10 sm:pb-[10vh] text-center relative z-10">
        <div className="proto-t max-w-[520px] w-full mx-auto">
          <div className="inline-block px-3 py-1 rounded-full bg-[#b86bff]/20 border border-[#b86bff]/40 text-[10px] sm:text-xs font-semibold text-[#d27bff] tracking-wider uppercase mb-2 sm:mb-3 backdrop-blur-md">
            Architectural Precision
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-5xl font-black tracking-tight leading-tight mb-2 sm:mb-3 text-[#e9f0ff]">
            Look inside
          </h2>
          <p className="text-[#a9b6d6] text-xs sm:text-sm md:text-base leading-relaxed">
            Back plate, high-torque motor, precision LED blades and synchronized hologram projection layer. Engineered to float in unison.
          </p>
        </div>
      </section>

      {/* SECTION 4: Change your hologram anytime */}
      <section className="proto-section min-h-[100dvh] flex flex-col justify-end md:justify-center items-start px-5 sm:px-8 md:px-[6vw] pb-12 sm:pb-14 md:pb-0 relative z-10">
        <div className="proto-t max-w-[460px] w-full text-left">
          <div className="inline-block px-3 py-1 rounded-full bg-cyan-950/40 border border-[#4cc9ff]/30 text-[10px] sm:text-xs font-semibold text-[#4cc9ff] tracking-wider uppercase mb-3 backdrop-blur-md">
            Instant Content Sync
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-5xl font-black tracking-tight leading-tight mb-3 sm:mb-4 text-[#e9f0ff]">
            Change your hologram anytime.
          </h2>
          <p className="text-[#a9b6d6] text-xs sm:text-sm md:text-base leading-relaxed mb-4 sm:mb-5 font-normal">
            Upload your logo, promotional offers, floating 3D product renders or video clips. Update content in seconds right over mobile app or PC.
          </p>
          <div className="p-3.5 sm:p-4 rounded-2xl bg-white/[0.04] border border-white/10 backdrop-blur-md space-y-2">
            <div className="flex items-center justify-between text-[11px] sm:text-xs text-[#7d8bb0]">
              <span>Formats Supported</span>
              <span className="text-[#4cc9ff] font-medium">MP4, AVI, GIF, JPG, PNG</span>
            </div>
            <div className="flex items-center justify-between text-[11px] sm:text-xs text-[#7d8bb0]">
              <span>App Compatibility</span>
              <span className="text-[#d27bff] font-medium">iOS, Android, Windows</span>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: Ready to float your brand? */}
      <section className="proto-section proto-c min-h-[100dvh] flex flex-col justify-end items-center px-5 sm:px-8 md:px-[6vw] pb-12 sm:pb-[12vh] text-center relative z-10">
        <div className="proto-t max-w-[480px] w-full mx-auto">
          <h2 className="text-2xl sm:text-3xl md:text-5xl font-black tracking-tight leading-tight mb-3 sm:mb-4 text-[#e9f0ff]">
            Ready to float your brand?
          </h2>
          <p className="text-[#a9b6d6] text-xs sm:text-sm md:text-base mb-6 sm:mb-8">
            Select your ideal diameter, order with Cash on Delivery or UPI, and get full setup assistance across India.
          </p>
          <a
            href="#shop"
            onClick={handleScrollToShop}
            className="inline-flex items-center justify-center min-h-[44px] px-8 sm:px-9 py-3.5 sm:py-4 rounded-full font-bold text-sm sm:text-base tracking-wide text-[#04050c] bg-gradient-to-r from-[#4cc9ff] to-[#b86bff] hover:opacity-90 transition-all duration-300 shadow-[0_0_30px_rgba(76,201,255,0.5)] active:scale-95"
          >
            Shop the fans
          </a>
        </div>
      </section>
    </div>
  );
};
