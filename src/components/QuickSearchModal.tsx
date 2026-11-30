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
      p.name.toLowerCase().includes(query.toLowerCase()) ||
      p.shortDescription.toLowerCase().includes(query.toLowerCase()) ||
      p.tagline.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-24 px-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
      <div
        className="relative w-full max-w-xl rounded-[32px] p-6 bg-[#F3F1EB] text-[#17191B] border border-[#17191B]/10 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Bar */}
        <div className="relative flex items-center mb-6 bg-white/90 border border-[#17191B]/12 rounded-2xl px-4 py-3">
          <Search className="w-4 h-4 text-[#B5A184] mr-3 flex-shrink-0" />
          <input
            type="text"
            placeholder="Search hardware (e.g. 'Fan', 'Spotlight', '35W')..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            autoFocus
            className="w-full bg-transparent text-[#17191B] placeholder-[#85898B] focus:outline-none text-sm font-medium"
          />
          <button
            onClick={() => setSearchOpen(false)}
            className="p-1 rounded-full text-[#85898B] hover:text-[#17191B]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Results */}
        <div className="space-y-3 max-h-80 overflow-y-auto">
          {filtered.length === 0 ? (
            <div className="text-center py-8 text-[#85898B] text-sm font-medium">
              No hardware found matching &ldquo;{query}&rdquo;.
            </div>
          ) : (
            filtered.map((prod) => (
              <div
                key={prod.id}
                onClick={() => {
                  setSearchOpen(false);
                  navigate(`/product/${prod.id}`);
                }}
                className="p-4 rounded-2xl bg-white/80 border border-[#17191B]/08 flex items-center gap-4 cursor-pointer hover:border-[#B5A184] transition-all group"
              >
                <div className="w-14 h-14 rounded-xl bg-[#EAE6DE]/60 p-1 flex items-center justify-center flex-shrink-0 overflow-hidden">
                  <img
                    src={prod.images[0]}
                    alt={prod.name}
                    className="w-full h-full object-contain rounded-lg group-hover:scale-105 transition-transform"
                  />
                </div>
                <div className="flex-1 min-w-0 text-left">
                  <h4 className="text-sm font-bold text-[#17191B] group-hover:text-[#B5A184] transition-colors truncate">
                    {prod.name}
                  </h4>
                  <p className="text-xs text-[#85898B] truncate font-normal">{prod.tagline}</p>
                  <span className="text-xs font-mono font-bold text-[#B5A184] mt-1 block">
                    ₹{prod.price.toLocaleString('en-IN')}
                  </span>
                </div>
                <ArrowRight className="w-4 h-4 text-[#85898B] group-hover:text-[#B5A184] group-hover:translate-x-1 transition-all" />
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
