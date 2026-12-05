import React, { useState, useEffect } from 'react';
import { useShop } from '../context/ShopContext';
import { Search, X, ArrowRight } from 'lucide-react';

export const QuickSearchModal: React.FC = () => {
  const { searchOpen, setSearchOpen, products, navigate } = useShop();
  const [query, setQuery] = useState('');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSearchOpen(false);
    };
    if (searchOpen) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [searchOpen, setSearchOpen]);

  if (!searchOpen) return null;

  const filtered = products.filter(
    (p) =>
      p.isActive &&
      (p.name.toLowerCase().includes(query.toLowerCase()) ||
        p.shortDescription.toLowerCase().includes(query.toLowerCase()) ||
        p.tagline.toLowerCase().includes(query.toLowerCase()))
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4 bg-black/50"
      onClick={() => setSearchOpen(false)}
    >
      <div
        className="relative w-full max-w-xl rounded-2xl p-5 bg-white text-[#0F1619] border border-slate-200 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative flex items-center mb-4 bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5">
          <Search className="w-4 h-4 text-slate-500 mr-2.5 shrink-0" />
          <input
            type="text"
            placeholder="Search Findo products (e.g. 35 cm, 42 cm, 45 cm 4-Blade)..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            autoFocus
            className="w-full bg-transparent text-[#0F1619] placeholder-slate-400 focus:outline-none text-sm"
          />
          <button
            onClick={() => setSearchOpen(false)}
            className="p-1 text-slate-500 hover:text-[#0F1619] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="space-y-2.5 max-h-80 overflow-y-auto">
          {filtered.length === 0 ? (
            <div className="text-center py-8 text-slate-500 text-sm">
              No products found matching &ldquo;{query}&rdquo;.
            </div>
          ) : (
            filtered.map((prod) => (
              <div
                key={prod.id}
                onClick={() => {
                  setSearchOpen(false);
                  navigate(`/product/${prod.id}`);
                }}
                className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center gap-3.5 cursor-pointer hover:border-[#16A34A]"
              >
                <div className="w-12 h-12 rounded-lg bg-white border border-slate-200 p-1 flex items-center justify-center shrink-0">
                  <img
                    src={prod.images[0]}
                    alt={prod.name}
                    className="w-full h-full object-contain"
                  />
                </div>
                <div className="flex-1 min-w-0 text-left">
                  <h4 className="text-sm font-bold text-[#0F1619] truncate">{prod.name}</h4>
                  <p className="text-xs text-slate-500 truncate">{prod.tagline}</p>
                  <span className="text-xs font-bold text-[#15803D] mt-0.5 block">
                    ₹{prod.price.toLocaleString('en-IN')}
                  </span>
                </div>
                <ArrowRight className="w-4 h-4 text-slate-400 shrink-0" />
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
