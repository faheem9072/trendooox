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

  const brandName = settings.brandName || 'FINDO';

  return (
    <header className="sticky top-0 left-0 right-0 z-40 bg-white border-b border-slate-200">
      {settings.showAnnouncement && settings.announcementText && (
        <div className="bg-slate-900 text-white text-center text-[11px] sm:text-xs font-medium py-2 px-4">
          {settings.announcementText}
        </div>
      )}

      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Clean Brand Wordmark */}
        <button
          onClick={() => {
            navigate('/');
            setMobileMenuOpen(false);
          }}
          className="flex items-center gap-2.5 text-left cursor-pointer focus:outline-none"
          aria-label={brandName}
        >
          <div className="w-8 h-8 rounded-lg bg-slate-900 text-white flex items-center justify-center font-extrabold text-base tracking-tight">
            {brandName.charAt(0).toUpperCase()}
          </div>
          <div className="flex flex-col leading-none">
            <span className="font-extrabold text-lg tracking-tight text-slate-900 uppercase">
              {brandName}
            </span>
            <span className="text-[10px] text-slate-500 font-medium hidden sm:block">
              {settings.domainName || 'findo.in'}
            </span>
          </div>
        </button>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => {
            const active =
              currentPath === link.path ||
              (link.path === '/products' && currentPath.startsWith('/product'));
            return (
              <button
                key={link.name}
                onClick={() => navigate(link.path)}
                className={`px-4 py-2 rounded-lg text-sm font-medium cursor-pointer ${
                  active
                    ? 'bg-slate-900 text-white'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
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
            className="w-9 h-9 rounded-lg border border-slate-200 hover:bg-slate-100 text-slate-700 flex items-center justify-center cursor-pointer"
            aria-label="Search products"
            title="Search"
          >
            <Search className="w-4 h-4" />
          </button>

          <button
            onClick={() => setCartOpen(true)}
            className="px-3.5 h-9 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs sm:text-sm font-semibold flex items-center gap-2 cursor-pointer"
            aria-label="Open Cart"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>Cart ({cartCount})</span>
          </button>

          <button
            onClick={() => navigate('/admin')}
            className={`w-9 h-9 rounded-lg border flex items-center justify-center cursor-pointer ${
              currentPath === '/admin' || isAdmin
                ? 'border-blue-600 bg-blue-50 text-blue-600'
                : 'border-slate-200 hover:bg-slate-100 text-slate-600'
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
              className={`w-full py-2.5 px-3 rounded-lg text-sm font-medium text-left cursor-pointer ${
                currentPath === link.path
                  ? 'bg-slate-900 text-white'
                  : 'text-slate-700 hover:bg-slate-100'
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
