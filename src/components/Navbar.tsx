import React, { useState } from 'react';
import { useShop } from '../context/ShopContext';
import { ShoppingBag, Search, Menu, X, Shield } from 'lucide-react';

export const Navbar: React.FC = () => {
  const {
    cartCount,
    setCartOpen,
    setSearchOpen,
    currentPath,
    navigate,
    settings,
    isAdmin,
  } = useShop();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Products', path: '/products' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  const brandName = settings.brandName || 'Findo';

  return (
    <header className="sticky top-0 left-0 right-0 z-40 bg-white border-b border-slate-200">
      {settings.showAnnouncement && settings.announcementText && (
        <div className="bg-[#0F1619] text-white text-center text-[11px] sm:text-xs font-medium py-2 px-4">
          <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#65D000] mr-2 align-middle" />
          <span>{settings.announcementText}</span>
        </div>
      )}

      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Official Findo Logo */}
        <button
          onClick={() => {
            navigate('/');
            setMobileMenuOpen(false);
          }}
          className="flex items-center gap-2 text-left cursor-pointer focus:outline-none shrink-0"
          aria-label={brandName}
        >
          <img
            src="/logos/findo_logo.png"
            alt={brandName}
            className="h-8 sm:h-9 w-auto object-contain"
          />
        </button>

        {/* Desktop Navigation Links */}
        <div className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => {
            const active =
              currentPath === link.path ||
              (link.path === '/products' && currentPath.startsWith('/product'));
            return (
              <button
                key={link.name}
                onClick={() => navigate(link.path)}
                className={`px-4 py-2 rounded-lg text-sm font-semibold cursor-pointer ${
                  active
                    ? 'bg-[#F3FAF0] text-[#15803D] border border-[#65D000]/40'
                    : 'text-slate-600 hover:text-[#0F1619] hover:bg-slate-50'
                }`}
              >
                {link.name}
              </button>
            );
          })}
        </div>

        {/* Right Controls */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setSearchOpen(true)}
            className="w-9 h-9 rounded-lg border border-slate-200 hover:bg-slate-50 text-slate-700 flex items-center justify-center cursor-pointer"
            aria-label="Search products"
            title="Search"
          >
            <Search className="w-4 h-4" />
          </button>

          <button
            onClick={() => setCartOpen(true)}
            className="px-3.5 h-9 rounded-lg bg-[#0F1619] hover:bg-slate-800 text-white text-xs sm:text-sm font-semibold flex items-center gap-2 cursor-pointer"
            aria-label="Open Cart"
          >
            <ShoppingBag className="w-4 h-4 text-[#65D000]" />
            <span>Cart ({cartCount})</span>
          </button>

          <button
            onClick={() => navigate('/admin')}
            className={`w-9 h-9 rounded-lg border flex items-center justify-center cursor-pointer ${
              currentPath === '/admin' || isAdmin
                ? 'border-[#16A34A] bg-[#F3FAF0] text-[#16A34A]'
                : 'border-slate-200 hover:bg-slate-50 text-slate-600'
            }`}
            title="Admin Panel"
            aria-label="Admin Panel"
          >
            <Shield className="w-4 h-4" />
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden w-9 h-9 rounded-lg border border-slate-200 text-slate-700 flex items-center justify-center cursor-pointer"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-slate-200 bg-white px-4 py-3 space-y-1">
          {navLinks.map((link) => (
            <button
              key={link.name}
              onClick={() => {
                navigate(link.path);
                setMobileMenuOpen(false);
              }}
              className={`w-full py-2.5 px-3 rounded-lg text-sm font-semibold text-left cursor-pointer ${
                currentPath === link.path
                  ? 'bg-[#0F1619] text-white'
                  : 'text-slate-700 hover:bg-slate-50'
              }`}
            >
              {link.name}
            </button>
          ))}
        </div>
      )}
    </header>
  );
};
