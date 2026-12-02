import React, { useState } from 'react';
import { useShop } from '../context/ShopContext';
import { ShoppingBag, Eye, Play } from 'lucide-react';

export const ProductsPage: React.FC = () => {
  const { products, addToCart, navigate, settings } = useShop();
  const [filter, setFilter] = useState<'all' | 'fan' | 'spotlight'>('all');

  const filteredProducts = products.filter((p) => {
    if (!p.isActive) return false;
    if (filter === 'all') return true;
    return p.id === filter;
  });

  const brandName = settings.brandName || 'FINDO';

  return (
    <div className="min-h-screen py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-left bg-white">
      {/* Header */}
      <div className="max-w-2xl mb-10">
        <span className="text-xs font-semibold uppercase tracking-wider text-blue-600">
          {brandName} Catalogue
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-1 mb-3">
          All Products
        </h1>
        <p className="text-sm sm:text-base text-slate-600">
          Browse our 3D hologram LED fans and architectural spotlights. Ready to ship across India.
        </p>

        {/* Filter Tabs */}
        <div className="inline-flex flex-wrap items-center gap-2 mt-6">
          <button
            onClick={() => setFilter('all')}
            className={`px-4 py-2 rounded-lg text-xs font-semibold cursor-pointer ${
              filter === 'all'
                ? 'bg-slate-900 text-white'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            All ({products.filter((p) => p.isActive).length})
          </button>
          <button
            onClick={() => setFilter('fan')}
            className={`px-4 py-2 rounded-lg text-xs font-semibold cursor-pointer ${
              filter === 'fan'
                ? 'bg-slate-900 text-white'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            LED Hologram Fan
          </button>
          <button
            onClick={() => setFilter('spotlight')}
            className={`px-4 py-2 rounded-lg text-xs font-semibold cursor-pointer ${
              filter === 'spotlight'
                ? 'bg-slate-900 text-white'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            35W Spotlight
          </button>
        </div>
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
        {filteredProducts.map((product) => (
          <div
            key={product.id}
            className="rounded-2xl bg-white border border-slate-200 p-5 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="px-2.5 py-1 rounded-md text-[11px] font-semibold bg-slate-100 text-slate-700">
                  {product.power || 'LED Hardware'}
                </span>
                <span className="text-xs font-semibold text-emerald-700">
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
                  <div className="absolute bottom-2.5 right-2.5 px-2.5 py-1 rounded-md bg-slate-900 text-white text-[11px] flex items-center gap-1 font-medium">
                    <Play className="w-3 h-3 fill-current" />
                    <span>Video</span>
                  </div>
                )}
              </div>

              <h2
                onClick={() => navigate(`/product/${product.id}`)}
                className="text-lg font-bold text-slate-900 mb-1.5 cursor-pointer hover:text-blue-600"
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
                    <span className="text-slate-900 font-semibold">{spec.value}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
              <div>
                <span className="text-xl font-extrabold text-slate-900">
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
                  className="px-3.5 py-2 rounded-lg border border-slate-200 hover:bg-slate-50 text-xs font-semibold text-slate-800 cursor-pointer flex items-center gap-1"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>View</span>
                </button>
                <button
                  onClick={() => addToCart(product.id, 1)}
                  disabled={product.stock <= 0}
                  className="px-4 py-2 rounded-lg bg-slate-900 text-white hover:bg-slate-800 text-xs font-semibold flex items-center gap-1.5 cursor-pointer disabled:opacity-40"
                >
                  <ShoppingBag className="w-3.5 h-3.5" />
                  <span>Add</span>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
