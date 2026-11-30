import React, { useState } from 'react';
import { useShop } from '../context/ShopContext';
import { ShoppingBag, Search, Volume2, VolumeX, Menu, X, Shield, Sparkles } from 'lucide-react';
import { TrendoooxLogo } from './TrendoooxLogo';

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
    <header className="fixed top-0 left-0 right-0 z-50 flex flex-col items-center px-4 sm:px-6 lg:px-8 pt-4 transition-all duration-300">
      {/* Top Announcement Bar */}
      {settings.showAnnouncement && settings.announcementText && (
        <div className="w-full max-w-7xl mb-2 px-4 py-1 rounded-full text-center text-[11px] tracking-wider uppercase font-mono flex items-center justify-center gap-2 text-[#85898B] bg-white/70 backdrop-blur-md border border-[#17191B]/06 shadow-sm">
          <Sparkles className="w-3 h-3 text-[#B5A184]" />
          <span>{settings.announcementText}</span>
        </div>
      )}

      {/* Floating Apple/Swiss Luxury Glass Navigation Bar */}
      <nav className="w-full max-w-7xl mx-auto rounded-full bg-[#F3F1EB]/85 backdrop-blur-2xl py-3 px-6 sm:px-8 transition-all duration-300 border border-[#17191B]/08 shadow-[0_10px_35px_rgba(23,25,27,0.06)]">
        <div className="flex items-center justify-between">
          {/* Official TRENDOOOX Brand Logo Wordmark */}
          <TrendoooxLogo
            size="md"
            showMotto={true}
            dark={false}
            onClick={() => {
              navigate('/');
              setMobileMenuOpen(false);
            }}
          />

          {/* Desktop Links (Minimalist Pill Track) */}
          <div className="hidden md:flex items-center gap-1 lux-pill-track">
            {navLinks.map((link) => {
              const active =
                currentPath === link.path ||
                (link.path === '/products' && currentPath.startsWith('/product'));
              return (
                <button
                  key={link.name}
                  onClick={() => navigate(link.path)}
                  className={`px-5 py-1.5 rounded-full text-xs font-semibold tracking-wide transition-all duration-200 cursor-pointer ${
                    active
                      ? 'bg-[#17191B] text-white shadow-sm'
                      : 'text-[#85898B] hover:text-[#17191B]'
                  }`}
                >
                  {link.name}
                </button>
              );
            })}
          </div>

          {/* Right Action Controls */}
          <div className="flex items-center gap-2 sm:gap-2.5">
            {/* Quick Search */}
            <button
              onClick={() => setSearchOpen(true)}
              className="w-9 h-9 rounded-full border border-[#17191B]/10 hover:border-[#B5A184] text-[#17191B] hover:text-[#B5A184] flex items-center justify-center cursor-pointer transition-colors bg-white/50"
              aria-label="Search"
              title="Quick Search"
            >
              <Search className="w-3.5 h-3.5" />
            </button>

            {/* Sound FX Toggle */}
            <button
              onClick={toggleSound}
              className={`w-9 h-9 rounded-full border flex items-center justify-center cursor-pointer transition-colors ${
                soundActive
                  ? 'border-[#B5A184] text-[#B5A184] bg-[#B5A184]/10'
                  : 'border-[#17191B]/10 text-[#85898B] hover:text-[#17191B] bg-white/50'
              }`}
              aria-label="Toggle Sound"
              title={soundActive ? 'UI & Motor Sound Active' : 'Sound Muted'}
            >
              {soundActive ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
            </button>

            {/* Shopping Cart Button */}
            <button
              onClick={() => setCartOpen(true)}
              className="relative w-9 h-9 rounded-full bg-[#17191B] text-white hover:bg-[#2A2E33] flex items-center justify-center group cursor-pointer transition-colors"
              aria-label="Open Shopping Cart"
            >
              <ShoppingBag className="w-3.5 h-3.5 text-[#F3F1EB] group-hover:scale-110 transition-transform" />
              {cartCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 min-w-[18px] h-[18px] px-1 rounded-full bg-[#B5A184] text-[#17191B] text-[9.5px] font-mono font-extrabold flex items-center justify-center shadow-sm">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Admin Shield Link */}
            <button
              onClick={() => navigate('/admin')}
              className={`w-9 h-9 rounded-full border flex items-center justify-center cursor-pointer transition-colors ${
                currentPath === '/admin'
                  ? 'border-[#B5A184] text-[#B5A184] bg-[#B5A184]/10'
                  : 'border-[#17191B]/10 text-[#85898B] hover:text-[#17191B] bg-white/50'
              }`}
              title={isAdmin ? 'Admin Dashboard (Active)' : 'Admin Dashboard'}
              aria-label="Admin Portal"
            >
              <Shield className="w-3.5 h-3.5" />
            </button>

            {/* Mobile Hamburger Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden w-9 h-9 rounded-full border border-[#17191B]/10 text-[#17191B] flex items-center justify-center cursor-pointer bg-white/50"
              aria-label="Open Menu"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden mt-4 pt-4 border-t border-[#17191B]/08 flex flex-col gap-2 pb-2">
            {navLinks.map((link) => (
              <button
                key={link.name}
                onClick={() => {
                  navigate(link.path);
                  setMobileMenuOpen(false);
                }}
                className={`py-2 px-4 rounded-xl text-xs font-semibold text-left transition-colors cursor-pointer ${
                  currentPath === link.path
                    ? 'bg-[#17191B] text-white'
                    : 'text-[#17191B] hover:bg-black/05'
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
