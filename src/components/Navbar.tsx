import React, { useState } from 'react';
import { useShop } from '../context/ShopContext';
import { ShoppingBag, Search, Volume2, VolumeX, Menu, X, Shield, Sparkles } from 'lucide-react';

export const Navbar: React.FC = () => {
  const {
    cartCount,
    setCartOpen,
    setSearchOpen,
    currentPath,
    navigate,
    settings,
    soundActive,
    toggleSound,
    isAdmin,
  } = useShop();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: 'Showcase', path: '/' },
    { name: 'Hardware', path: '/products' },
    { name: 'Architecture', path: '/about' },
    { name: 'Concierge', path: '/contact' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex flex-col items-center px-3 sm:px-6 lg:px-8 pt-2.5 sm:pt-4 transition-all duration-300 pointer-events-auto">
      {/* Top Announcement Bar - hidden on mobile to maximize canvas viewport */}
      {settings.showAnnouncement && settings.announcementText && (
        <div className="hidden sm:flex w-full max-w-7xl mb-2 px-4 py-1 rounded-full text-center text-[11px] tracking-wider uppercase font-mono items-center justify-center gap-2 text-[#a9b6d6] bg-[#0a0d1a]/80 backdrop-blur-md border border-white/10 shadow-sm">
          <Sparkles className="w-3 h-3 text-[#4cc9ff]" />
          <span>{settings.announcementText}</span>
        </div>
      )}

      {/* Floating Dark Glass Navigation Bar */}
      <nav className="w-full max-w-7xl mx-auto rounded-full bg-[#0a0d1a]/85 backdrop-blur-2xl py-2 sm:py-3 px-3 sm:px-6 md:px-8 transition-all duration-300 border border-white/12 shadow-[0_10px_35px_rgba(0,0,0,0.6)]">
        <div className="flex items-center justify-between">
          {/* Official TRENDOOOX Brand Logo */}
          <button
            onClick={() => {
              navigate('/');
              setMobileMenuOpen(false);
            }}
            className="flex items-center gap-2 sm:gap-3 cursor-pointer text-left focus:outline-none group shrink-0"
            aria-label="trendooox — Enjoy The Trend | Triqooon Dynasty"
          >
            <div className="relative h-7 w-7 sm:h-9 sm:w-9 flex-shrink-0 flex items-center justify-center rounded-xl bg-white/[0.06] border border-white/15 p-1 sm:p-1.5 shadow-[0_0_15px_rgba(76,201,255,0.25)] group-hover:border-[#4cc9ff]/60 transition-all">
              <img
                src="/logos/emblem.png"
                alt="trendooox emblem"
                className="w-full h-full object-contain filter drop-shadow-[0_0_6px_rgba(76,201,255,0.6)]"
              />
            </div>
            <div className="flex flex-col">
              <div className="flex items-center gap-1.5">
                <span className="font-black font-mono text-xs sm:text-base tracking-[0.14em] uppercase text-[#e9f0ff] group-hover:text-white transition-colors">
                  TREND<span className="text-[#4cc9ff]">OOO</span>X
                </span>
                <span className="text-[8px] font-bold tracking-widest px-1 py-0.2 rounded bg-white/[0.08] text-[#a9b6d6] uppercase border border-white/10 hidden md:inline-block">
                  DYNASTY
                </span>
              </div>
              <span className="text-[7px] sm:text-[8px] font-bold tracking-[0.22em] uppercase text-[#7d8bb0] font-sans">
                ENJOY THE TREND
              </span>
            </div>
          </button>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-1 p-1 rounded-full bg-white/[0.04] border border-white/08">
            {navLinks.map((link) => {
              const active =
                currentPath === link.path ||
                (link.path === '/products' && currentPath.startsWith('/product'));
              return (
                <button
                  key={link.name}
                  onClick={() => navigate(link.path)}
                  className={`px-4 py-1.5 rounded-full text-xs font-semibold tracking-wide transition-all duration-200 cursor-pointer ${
                    active
                      ? 'bg-gradient-to-r from-[#4cc9ff] to-[#b86bff] text-[#04050c] font-bold shadow-sm'
                      : 'text-[#a9b6d6] hover:text-[#e9f0ff]'
                  }`}
                >
                  {link.name}
                </button>
              );
            })}
          </div>

          {/* Right Action Controls */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            {/* Quick Search */}
            <button
              onClick={() => setSearchOpen(true)}
              className="w-8 h-8 sm:w-9 sm:h-9 rounded-full border border-white/15 hover:border-[#4cc9ff] text-[#cfe0ff] hover:text-[#4cc9ff] flex items-center justify-center cursor-pointer transition-colors bg-white/[0.06] backdrop-blur-md"
              aria-label="Search"
              title="Quick Search"
            >
              <Search className="w-3.5 h-3.5" />
            </button>

            {/* Sound FX Toggle (hidden on very small phones) */}
            <button
              onClick={toggleSound}
              className={`hidden sm:flex w-8 h-8 sm:w-9 sm:h-9 rounded-full border items-center justify-center cursor-pointer transition-colors backdrop-blur-md ${
                soundActive
                  ? 'border-[#4cc9ff] text-[#4cc9ff] bg-[#4cc9ff]/10 shadow-[0_0_10px_rgba(76,201,255,0.3)]'
                  : 'border-white/15 text-[#7d8bb0] hover:text-[#e9f0ff] bg-white/[0.06]'
              }`}
              aria-label="Toggle Sound"
              title={soundActive ? 'UI & Motor Sound Active' : 'Sound Muted'}
            >
              {soundActive ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
            </button>

            {/* Prototype-Styled Cart Button */}
            <button
              onClick={() => setCartOpen(true)}
              className="px-2.5 sm:px-4 h-8 sm:h-9 rounded-full border border-white/20 bg-white/[0.08] hover:bg-white/[0.14] text-[#e9f0ff] text-[11px] sm:text-xs font-bold tracking-wide flex items-center gap-1.5 sm:gap-2 cursor-pointer transition-all backdrop-blur-md hover:border-[#4cc9ff]"
              aria-label="Open Shopping Cart"
            >
              <ShoppingBag className="w-3.5 h-3.5 text-[#4cc9ff]" />
              <span>Cart ({cartCount})</span>
            </button>

            {/* Admin Shield Link */}
            <button
              onClick={() => navigate('/admin')}
              className={`w-8 h-8 sm:w-9 sm:h-9 rounded-full border flex items-center justify-center cursor-pointer transition-colors backdrop-blur-md ${
                currentPath === '/admin'
                  ? 'border-[#b86bff] text-[#b86bff] bg-[#b86bff]/10'
                  : 'border-white/15 text-[#7d8bb0] hover:text-[#e9f0ff] bg-white/[0.06]'
              }`}
              title={isAdmin ? 'Admin Dashboard (Active)' : 'Admin Dashboard'}
              aria-label="Admin Portal"
            >
              <Shield className="w-3.5 h-3.5" />
            </button>

            {/* Mobile Hamburger Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden w-8 h-8 sm:w-9 sm:h-9 rounded-full border border-white/15 text-[#e9f0ff] flex items-center justify-center cursor-pointer bg-white/[0.06]"
              aria-label="Open Menu"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden mt-3 pt-3 border-t border-white/10 flex flex-col gap-1.5 pb-1">
            {navLinks.map((link) => (
              <button
                key={link.name}
                onClick={() => {
                  navigate(link.path);
                  setMobileMenuOpen(false);
                }}
                className={`py-2 px-3 rounded-xl text-xs font-semibold text-left transition-colors cursor-pointer ${
                  currentPath === link.path
                    ? 'bg-gradient-to-r from-[#4cc9ff] to-[#b86bff] text-[#04050c] font-bold'
                    : 'text-[#e9f0ff] hover:bg-white/[0.08]'
                }`}
              >
                {link.name}
              </button>
            ))}
          </div>
        )}
      </nav>
    </header>
  );
};
