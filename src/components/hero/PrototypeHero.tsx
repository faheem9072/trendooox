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
      { threshold: 0.45 }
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
    <div id="hero" ref={containerRef} className="relative z-10 w-full select-none">
      {/* SECTION 1: Make your brand float */}
      <section className="proto-section flex items-center min-h-screen px-[6vw] relative z-10">
        <div className="proto-t max-w-[460px]">
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-cyan-950/40 border border-[#4cc9ff]/30 text-xs font-semibold text-[#4cc9ff] tracking-wider uppercase mb-5 backdrop-blur-md shadow-[0_0_15px_rgba(76,201,255,0.2)]">
            <img src="/logos/emblem.png" alt="trendooox" className="w-4 h-4 object-contain filter drop-shadow-[0_0_4px_#4cc9ff]" />
            <span>trendooox • Enjoy The Trend</span>
          </div>
          <h1 className="text-[clamp(40px,7vw,84px)] font-black tracking-tight leading-none mb-4 text-[#e9f0ff]">
            Make your brand <span className="text-[#4cc9ff] drop-shadow-[0_0_25px_rgba(76,201,255,0.6)]">float.</span>
          </h1>
          <p className="text-[#a9b6d6] text-base md:text-lg leading-relaxed mb-6 font-normal">
            The trendooox 3D holographic LED wall fan by Triqooon Dynasty. Your logo, products, and visual promotions hanging in mid-air.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <a
              href="#shop"
              onClick={handleScrollToShop}
              className="inline-block px-7 py-3.5 rounded-full font-bold text-sm tracking-wide text-[#04050c] bg-gradient-to-r from-[#4cc9ff] to-[#b86bff] hover:opacity-90 transition-all duration-300 shadow-[0_0_25px_rgba(76,201,255,0.4)] hover:shadow-[0_0_35px_rgba(184,107,255,0.6)] active:scale-95"
            >
              Buy now
            </a>
            <span className="text-xs text-[#7d8bb0] font-medium tracking-wide">
              Starting from ₹6,999 • Free Pan-India Delivery
            </span>
          </div>
        </div>
        <div className="proto-hint absolute bottom-[4vh] left-1/2 -translate-x-1/2 text-xs tracking-[0.25em] text-[#7d8bb0] flex flex-col items-center gap-2 pointer-events-none">
          <span>SCROLL</span>
          <div className="w-1 h-5 rounded-full bg-gradient-to-b from-[#4cc9ff] to-transparent animate-pulse" />
        </div>
      </section>

      {/* SECTION 2: A screen without a screen */}
      <section className="proto-section proto-r flex items-center justify-end min-h-screen px-[6vw] relative z-10">
        <div className="proto-t max-w-[460px]">
          <h2 className="text-[clamp(28px,4vw,48px)] font-black tracking-tight leading-tight mb-4 text-[#e9f0ff]">
            A screen without a screen.
          </h2>
          <ul className="space-y-3 mb-6 text-[#cfe0ff] text-base">
            <li className="flex items-center gap-3">
              <span className="w-2 h-2 rounded-full bg-[#4cc9ff] shadow-[0_0_10px_#4cc9ff] shrink-0" />
              <span>Floating 3D hologram effect with zero visible frame</span>
            </li>
            <li className="flex items-center gap-3">
              <span className="w-2 h-2 rounded-full bg-[#4cc9ff] shadow-[0_0_10px_#4cc9ff] shrink-0" />
              <span>Ultra-bright 22-LED micro cluster blades for daytime visibility</span>
            </li>
            <li className="flex items-center gap-3">
              <span className="w-2 h-2 rounded-full bg-[#4cc9ff] shadow-[0_0_10px_#4cc9ff] shrink-0" />
              <span>High-speed WiFi control directly from iOS / Android phone</span>
            </li>
            <li className="flex items-center gap-3">
              <span className="w-2 h-2 rounded-full bg-[#4cc9ff] shadow-[0_0_10px_#4cc9ff] shrink-0" />
              <span>Easy solid wall mount bracket & whisper-quiet brushless motor</span>
            </li>
          </ul>
          <p className="text-[#a9b6d6] text-sm leading-relaxed">
            Engineered with high refresh rate POV persistence of vision technology. People don&apos;t just walk by—they stop, record, and share.
          </p>
        </div>
      </section>

      {/* SECTION 3: Look inside (Exploded View) */}
      <section className="proto-section proto-c flex justify-center items-end min-h-screen px-[6vw] pb-[12vh] text-center relative z-10">
        <div className="proto-t max-w-[540px] mx-auto">
          <div className="inline-block px-3 py-1 rounded-full bg-[#b86bff]/20 border border-[#b86bff]/40 text-xs font-semibold text-[#d27bff] tracking-wider uppercase mb-3 backdrop-blur-md">
            Architectural Precision
          </div>
          <h2 className="text-[clamp(28px,4vw,48px)] font-black tracking-tight leading-tight mb-3 text-[#e9f0ff]">
            Look inside
          </h2>
          <p className="text-[#a9b6d6] text-base md:text-lg leading-relaxed">
            Back plate, high-torque brushless motor, precision LED blades and the synchronized hologram projection layer. Every component crafted to float in seamless unison.
          </p>
        </div>
      </section>

      {/* SECTION 4: Change your hologram anytime */}
      <section className="proto-section flex items-center min-h-screen px-[6vw] relative z-10">
        <div className="proto-t max-w-[460px]">
          <div className="inline-block px-3 py-1 rounded-full bg-cyan-950/40 border border-[#4cc9ff]/30 text-xs font-semibold text-[#4cc9ff] tracking-wider uppercase mb-3 backdrop-blur-md">
            Instant Content Sync
          </div>
          <h2 className="text-[clamp(28px,4vw,48px)] font-black tracking-tight leading-tight mb-4 text-[#e9f0ff]">
            Change your hologram anytime.
          </h2>
          <p className="text-[#a9b6d6] text-base leading-relaxed mb-6 font-normal">
            Upload your logo, promotional offers, floating 3D product renders or video clips. Update content in seconds right over mobile app or PC and capture the attention of every passerby.
          </p>
          <div className="p-4 rounded-2xl bg-white/[0.04] border border-white/10 backdrop-blur-md space-y-2">
            <div className="flex items-center justify-between text-xs text-[#7d8bb0]">
              <span>Formats Supported</span>
              <span className="text-[#4cc9ff] font-medium">MP4, AVI, GIF, JPG, PNG</span>
            </div>
            <div className="flex items-center justify-between text-xs text-[#7d8bb0]">
              <span>App Compatibility</span>
              <span className="text-[#d27bff] font-medium">iOS, Android, Windows</span>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: Ready to float your brand? */}
      <section className="proto-section proto-c flex justify-center items-end min-h-screen px-[6vw] pb-[12vh] text-center relative z-10">
        <div className="proto-t max-w-[500px] mx-auto">
          <h2 className="text-[clamp(28px,4vw,52px)] font-black tracking-tight leading-tight mb-4 text-[#e9f0ff]">
            Ready to float your brand?
          </h2>
          <p className="text-[#a9b6d6] text-base mb-8">
            Select your ideal diameter, order with Cash on Delivery or UPI, and get full setup assistance across India.
          </p>
          <a
            href="#shop"
            onClick={handleScrollToShop}
            className="inline-block px-9 py-4 rounded-full font-bold text-base tracking-wide text-[#04050c] bg-gradient-to-r from-[#4cc9ff] to-[#b86bff] hover:opacity-90 transition-all duration-300 shadow-[0_0_30px_rgba(76,201,255,0.5)] hover:shadow-[0_0_40px_rgba(184,107,255,0.7)] active:scale-95"
          >
            Shop the fans
          </a>
        </div>
      </section>
    </div>
  );
};
