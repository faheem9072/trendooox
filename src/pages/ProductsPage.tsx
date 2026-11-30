import React, { useState } from 'react';
import { useShop } from '../context/ShopContext';
import { ShoppingBag, Eye, Play, Sparkles } from 'lucide-react';

export const ProductsPage: React.FC = () => {
  const { products, addToCart, navigate } = useShop();
  const [filter, setFilter] = useState<'all' | 'fan' | 'spotlight'>('all');

  const filteredProducts = products.filter((p) => {
    if (filter === 'all') return true;
    return p.id === filter;
  });

  return (
    <div className="min-h-screen pt-36 pb-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-left bg-[#F3F1EB]">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-16">
        <div className="lux-tag mb-4">
          <Sparkles className="w-3 h-3 text-[#B5A184]" />
          <span>HARDWARE ARCHIVE</span>
        </div>
        <h1 className="editorial-title text-4xl sm:text-6xl text-[#17191B] tracking-tight mb-4">
          The <span className="text-[#B5A184]">TRENDOOOX</span> Collection
        </h1>
        <p className="editorial-sub text-base text-[#85898B] leading-relaxed font-normal">
          Architectural lighting and aerodynamic persistence systems manufactured with physical precision and quiet luxury minimalism.
        </p>

        {/* Filter Tabs (Luxury Pill Track) */}
        <div className="lux-pill-track inline-flex items-center gap-1.5 mt-8 p-1.5">
          <button
            onClick={() => setFilter('all')}
            className={`px-5 py-2 rounded-full text-xs font-mono font-bold tracking-wider uppercase transition-all cursor-pointer ${
              filter === 'all'
                ? 'bg-[#17191B] text-white shadow-sm'
                : 'text-[#85898B] hover:text-[#17191B]'
            }`}
          >
            All Products ({products.length})
          </button>
          <button
            onClick={() => setFilter('fan')}
            className={`px-5 py-2 rounded-full text-xs font-mono font-bold tracking-wider uppercase transition-all cursor-pointer ${
              filter === 'fan'
                ? 'bg-[#17191B] text-white shadow-sm'
                : 'text-[#85898B] hover:text-[#17191B]'
            }`}
          >
            4-Blade X-Fan
          </button>
          <button
            onClick={() => setFilter('spotlight')}
            className={`px-5 py-2 rounded-full text-xs font-mono font-bold tracking-wider uppercase transition-all cursor-pointer ${
              filter === 'spotlight'
                ? 'bg-[#17191B] text-white shadow-sm'
                : 'text-[#85898B] hover:text-[#17191B]'
            }`}
          >
            35W Spotlight
          </button>
        </div>
      </div>

      {/* Product Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
        {filteredProducts.map((product) => (
          <div
            key={product.id}
            className="group relative rounded-[32px] lux-card-light p-6 sm:p-8 flex flex-col justify-between"
          >
            <div className="flex items-center justify-between mb-6">
              <span className="px-3.5 py-1 rounded-full text-[10.5px] font-mono font-bold tracking-wider uppercase bg-[#17191B]/05 text-[#17191B]">
                {product.id === 'fan' ? '4-Blade X-Form LED Fan' : '35W High-Output Spotlight'}
              </span>
              <span className="text-[10.5px] font-mono font-bold text-[#B5A184] bg-[#B5A184]/10 border border-[#B5A184]/25 px-3 py-1 rounded-full">
                Stock: {product.stock}
              </span>
            </div>

            <div
              onClick={() => navigate(`/product/${product.id}`)}
              className="relative w-full aspect-[4/3] rounded-[26px] bg-[#EAE6DE]/50 border border-[#17191B]/06 flex items-center justify-center p-6 mb-6 overflow-hidden cursor-pointer group-hover:scale-[1.01] transition-transform duration-300"
            >
              <img
                src={product.images[0]}
                alt={product.name}
                className="w-full h-full object-contain rounded-2xl group-hover:scale-106 transition-transform duration-500"
              />
              {product.video && (
                <div className="absolute bottom-3 right-3 px-3 py-1.5 rounded-full bg-[#17191B]/85 backdrop-blur-md border border-[#B5A184]/30 text-xs text-white flex items-center gap-1.5 font-bold shadow-sm">
                  <Play className="w-3 h-3 fill-current text-[#B5A184]" />
                  <span>Original Video</span>
                </div>
              )}
            </div>

            <div className="flex-1">
              <h2
                onClick={() => navigate(`/product/${product.id}`)}
                className="editorial-title text-2xl text-[#17191B] mb-2 cursor-pointer hover:text-[#B5A184] transition-colors"
              >
                {product.name}
              </h2>
              <p className="text-xs text-[#85898B] mb-6 leading-relaxed font-normal">
                {product.shortDescription}
              </p>

              <div className="space-y-2 mb-6">
                {product.specifications.slice(0, 3).map((spec, i) => (
                  <div key={i} className="flex items-center justify-between text-xs py-1.5 border-b border-[#17191B]/06">
                    <span className="text-[#85898B] font-medium">{spec.label}</span>
                    <span className="text-[#17191B] font-bold font-mono">{spec.value}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-6 border-t border-[#17191B]/08 flex items-center justify-between gap-4">
              <div>
                <span className="text-[10px] uppercase font-mono text-[#85898B] font-semibold block tracking-wider">
                  Valuation
                </span>
                <span className="text-2xl font-bold text-[#17191B] font-mono">
                  ₹{product.price.toLocaleString('en-IN')}
                </span>
              </div>

              <div className="flex items-center gap-2.5">
                <button
                  onClick={() => navigate(`/product/${product.id}`)}
                  className="px-5 py-2.5 rounded-full border border-[#17191B]/15 hover:border-[#B5A184] text-xs font-semibold text-[#17191B] cursor-pointer transition-colors"
                >
                  <Eye className="w-3.5 h-3.5 inline mr-1" />
                  Details
                </button>
                <button
                  onClick={() => addToCart(product.id, 1)}
                  disabled={product.stock <= 0}
                  className="px-6 py-2.5 rounded-full bg-[#17191B] text-white hover:bg-[#25282B] text-xs font-semibold flex items-center gap-1.5 cursor-pointer disabled:opacity-40 transition-colors"
                >
                  <ShoppingBag className="w-3.5 h-3.5 text-[#B5A184]" />
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
