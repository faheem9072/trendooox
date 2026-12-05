import React, { useState } from 'react';
import { useShop } from '../context/ShopContext';
import { ShoppingBag, Eye, Play } from 'lucide-react';

export const ProductsPage: React.FC = () => {
  const { products, addToCart, navigate, settings } = useShop();
  const [filter, setFilter] = useState<'all' | '2blade' | '4blade' | 'spotlight'>('all');

  const filteredProducts = products.filter((p) => {
    if (!p.isActive) return false;
    if (filter === 'all') return true;
    if (filter === '2blade') return p.id === 'fan-35cm' || p.id === 'fan-42cm-2blade';
    if (filter === '4blade') return p.id === 'fan';
    return p.id === 'spotlight';
  });

  const brandName = settings.brandName || 'Findo';

  return (
    <div className="min-h-screen py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-left bg-white">
      <div className="max-w-2xl mb-10">
        <span className="text-xs font-bold uppercase tracking-wider text-[#16A34A]">
          {brandName} Catalogue
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0F1619] mt-1 mb-3">
          All Products
        </h1>
        <p className="text-sm sm:text-base text-slate-600">
          Shop India&apos;s exclusive 35 cm – 2 Blade (₹3,599/-), 42 cm – 2 Blade (₹3,999/-), 45 cm – 4 Blade (₹9,999/-), and 35W LED Spotlight.
        </p>

        <div className="inline-flex flex-wrap items-center gap-2 mt-6">
          <button
            onClick={() => setFilter('all')}
            className={`px-4 py-2 rounded-lg text-xs font-semibold cursor-pointer ${
              filter === 'all'
                ? 'bg-[#0F1619] text-white'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            All ({products.filter((p) => p.isActive).length})
          </button>
          <button
            onClick={() => setFilter('2blade')}
            className={`px-4 py-2 rounded-lg text-xs font-semibold cursor-pointer ${
              filter === '2blade'
                ? 'bg-[#0F1619] text-white'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            2-Blade Fans (35cm / 42cm)
          </button>
          <button
            onClick={() => setFilter('4blade')}
            className={`px-4 py-2 rounded-lg text-xs font-semibold cursor-pointer ${
              filter === '4blade'
                ? 'bg-[#0F1619] text-white'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            45 cm – 4 Blade Fan
          </button>
          <button
            onClick={() => setFilter('spotlight')}
            className={`px-4 py-2 rounded-lg text-xs font-semibold cursor-pointer ${
              filter === 'spotlight'
                ? 'bg-[#0F1619] text-white'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            35W Spotlight
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
        {filteredProducts.map((product) => {
          const isTrending = Boolean(product.isTrending || product.id === 'fan-35cm');
          return (
            <div
              key={product.id}
              className={`rounded-2xl bg-white p-5 flex flex-col justify-between ${
                isTrending
                  ? 'border-2 border-[#65D000]'
                  : 'border border-slate-200 hover:border-slate-300'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span
                    className={`px-2.5 py-1 rounded-full text-[11px] font-bold ${
                      isTrending
                        ? 'bg-[#0F1619] text-[#65D000]'
                        : 'bg-[#F3FAF0] text-[#15803D] border border-[#65D000]/30'
                    }`}
                  >
                    {isTrending ? 'Trending #1 • Only in India' : product.power || 'LED Hardware'}
                  </span>
                  <span className="text-xs font-semibold text-[#16A34A]">
                    Stock: {product.stock}
                  </span>
                </div>

                <div
                  onClick={() => navigate(`/product/${product.id}`)}
                  className="relative w-full aspect-[4/3] rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center p-5 mb-4 cursor-pointer"
                >
                  <img
                    src={product.images[0]}
                    alt={product.name}
                    className="w-full h-full object-contain"
                  />
                  {product.video && (
                    <div className="absolute bottom-2.5 right-2.5 px-2.5 py-1 rounded-md bg-[#0F1619] text-white text-[11px] flex items-center gap-1 font-medium">
                      <Play className="w-3 h-3 fill-current text-[#65D000]" />
                      <span>Video</span>
                    </div>
                  )}
                </div>

                <h2
                  onClick={() => navigate(`/product/${product.id}`)}
                  className="text-lg font-bold text-[#0F1619] mb-1.5 cursor-pointer hover:text-[#15803D]"
                >
                  {product.name}
                </h2>
                <p className="text-xs text-slate-600 mb-4 leading-relaxed">
                  {product.shortDescription}
                </p>

                <div className="space-y-1.5 mb-5 border-t border-slate-100 pt-3">
                  {product.specifications.slice(0, 3).map((spec, i) => (
                    <div key={i} className="flex items-center justify-between text-xs py-0.5">
                      <span className="text-slate-500">{spec.label}</span>
                      <span className="text-[#0F1619] font-semibold">{spec.value}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                <div>
                  <span className="text-xl font-extrabold text-[#0F1619]">
                    ₹{product.price.toLocaleString('en-IN')}
                  </span>
                  {product.originalPrice && product.originalPrice > product.price && (
                    <span className="text-xs text-slate-400 line-through block">
                      ₹{product.originalPrice.toLocaleString('en-IN')}
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => navigate(`/product/${product.id}`)}
                    className="px-3.5 py-2 rounded-lg border border-slate-200 hover:bg-slate-50 text-xs font-semibold text-[#0F1619] cursor-pointer flex items-center gap-1"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>View</span>
                  </button>
                  <button
                    onClick={() => addToCart(product.id, 1)}
                    disabled={product.stock <= 0}
                    className="px-4 py-2 rounded-lg bg-[#0F1619] text-white hover:bg-slate-800 text-xs font-semibold flex items-center gap-1.5 cursor-pointer disabled:opacity-40"
                  >
                    <ShoppingBag className="w-3.5 h-3.5 text-[#65D000]" />
                    <span>Add</span>
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-8 rounded-xl bg-[#F3FAF0] border border-[#65D000]/40 px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs sm:text-sm">
        <span className="font-bold text-[#0F1619]">
          NB: 1 year warranty will be ₹950/- additional
        </span>
        <span className="text-slate-700 font-medium">
          Above products include shipping (GST is additional if required)
        </span>
      </div>
    </div>
  );
};
