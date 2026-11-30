import React, { useState } from 'react';
import { useShop } from '../context/ShopContext';
import { motion } from 'framer-motion';
import { ShoppingBag, Eye, Play, Sparkles, Check, ArrowRight } from 'lucide-react';

export const FeaturedCollection: React.FC = () => {
  const { products, addToCart, navigate } = useShop();
  const [videoModalOpen, setVideoModalOpen] = useState(false);

  return (
    <section id="collection" className="relative py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-16">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full neu-flat text-xs font-bold text-[var(--neu-accent)] tracking-[0.2em] uppercase mb-4">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Curated Technology</span>
        </div>
        <h2 className="text-3xl sm:text-5xl font-extrabold text-[var(--neu-text-primary)] tracking-tight mb-4">
          Our Exclusive Collection
        </h2>
        <p className="text-base sm:text-lg text-[var(--neu-text-secondary)] leading-relaxed font-medium">
          Molded with architectural precision, soft tactile neumorphic controls, and uncompromising hardware durability.
        </p>
      </div>

      {/* Grid of EXACTLY TWO Products */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
        {products.map((product, idx) => {
          const isFan = product.id === 'fan';
          const primaryImage = product.images[0];
          const hasVideo = Boolean(product.video);

          return (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              className="group relative rounded-[32px] neu-card p-6 sm:p-8 flex flex-col justify-between"
            >
              {/* Card top badge */}
              <div className="flex items-center justify-between mb-6">
                <span className="px-4 py-1.5 rounded-full text-xs font-bold tracking-wider uppercase neu-flat text-[var(--neu-text-primary)]">
                  {isFan ? 'X-Blade LED Fan' : '35W Spotlight'}
                </span>
                
                {product.stock > 0 ? (
                  <span className="inline-flex items-center gap-1.5 text-xs text-[var(--neu-accent)] font-bold neu-flat px-3 py-1.5 rounded-full">
                    <span className="w-2 h-2 rounded-full bg-[var(--neu-accent)]" />
                    In Stock ({product.stock})
                  </span>
                ) : (
                  <span className="text-xs text-red-500 font-bold neu-flat px-3 py-1.5 rounded-full">
                    Temporarily Sold Out
                  </span>
                )}
              </div>

              {/* Product Visual Container (Neumorphic Inset Stage) */}
              <div
                onClick={() => navigate(`/product/${product.id}`)}
                className="relative w-full aspect-[4/3] rounded-[32px] neu-inset flex items-center justify-center p-5 mb-6 overflow-hidden cursor-pointer group-hover:scale-[1.01] transition-transform duration-300"
              >
                <img
                  src={primaryImage}
                  alt={product.name}
                  className="w-full h-full object-contain rounded-[26px] filter drop-shadow-lg transition-transform duration-500 group-hover:scale-106"
                  loading="lazy"
                />

                {hasVideo && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setVideoModalOpen(true);
                    }}
                    className="absolute bottom-3 right-3 px-3.5 py-1.5 rounded-full neu-button text-xs font-bold text-[var(--neu-text-primary)] hover:text-[var(--neu-accent)] flex items-center gap-1.5 cursor-pointer shadow-md"
                  >
                    <Play className="w-3.5 h-3.5 fill-current text-[var(--neu-accent)]" />
                    <span>Watch In Motion</span>
                  </button>
                )}
              </div>

              {/* Content info */}
              <div className="flex flex-col flex-grow text-left">
                <h3
                  onClick={() => navigate(`/product/${product.id}`)}
                  className="text-xl sm:text-2xl font-bold text-[var(--neu-text-primary)] mb-2 cursor-pointer hover:text-[var(--neu-accent)] transition-colors"
                >
                  {product.name}
                </h3>
                
                <p className="text-sm text-[var(--neu-text-secondary)] leading-relaxed mb-6 line-clamp-2">
                  {product.shortDescription}
                </p>

                <div className="space-y-2 mb-8">
                  {product.highlights.slice(0, 2).map((hl, i) => (
                    <div key={i} className="flex items-center gap-2.5 text-xs text-[var(--neu-text-secondary)] font-medium">
                      <div className="w-4 h-4 rounded-full neu-flat flex items-center justify-center flex-shrink-0 text-[var(--neu-accent)]">
                        <Check className="w-3 h-3" />
                      </div>
                      <span>{hl}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Price & Actions */}
              <div className="pt-6 border-t border-[var(--neu-shadow-dark)]/40 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex flex-col text-left">
                  <span className="text-[11px] uppercase tracking-wider text-[var(--neu-text-secondary)] font-semibold">Price</span>
                  <div className="flex items-baseline gap-2">
                    <span className="text-2xl sm:text-3xl font-extrabold text-[var(--neu-text-primary)] font-mono">
                      ₹{product.price.toLocaleString('en-IN')}
                    </span>
                    {product.originalPrice && (
                      <span className="text-sm text-[var(--neu-text-secondary)] line-through font-mono">
                        ₹{product.originalPrice.toLocaleString('en-IN')}
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    onClick={() => navigate(`/product/${product.id}`)}
                    className="px-5 py-2.5 rounded-2xl neu-button text-xs font-bold text-[var(--neu-text-primary)] flex items-center gap-1.5 cursor-pointer"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>Details</span>
                  </button>

                  <button
                    onClick={() => addToCart(product.id, 1)}
                    disabled={product.stock <= 0}
                    className="px-6 py-2.5 rounded-2xl neu-accent-btn text-xs font-bold tracking-wide flex items-center gap-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <ShoppingBag className="w-3.5 h-3.5" />
                    <span>Add to Cart</span>
                  </button>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Video Modal */}
      {videoModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn"
          onClick={() => setVideoModalOpen(false)}
        >
          <div
            className="relative w-full max-w-lg rounded-[36px] neu-card p-6 bg-[var(--neu-surface)] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4 pb-3 border-b border-[var(--neu-shadow-dark)]/40">
              <div className="flex flex-col text-left">
                <span className="text-sm font-bold text-[var(--neu-text-primary)]">TRENDOOOX Fan In Motion</span>
                <span className="text-xs text-[var(--neu-text-secondary)]">Original 4-Blade LED Holographic Footage</span>
              </div>
              <button
                onClick={() => setVideoModalOpen(false)}
                className="px-3 py-1.5 rounded-xl neu-button text-xs font-bold text-[var(--neu-text-secondary)] hover:text-[var(--neu-text-primary)] cursor-pointer"
              >
                Close
              </button>
            </div>

            <div className="relative w-full aspect-[9/16] max-h-[65vh] rounded-[32px] neu-inset overflow-hidden p-2 flex items-center justify-center">
              <video
                src="/assets/fan_video.mp4"
                poster="/assets/fan_video_poster.png"
                controls
                autoPlay
                className="w-full h-full object-contain rounded-[26px]"
              />
            </div>

            <div className="mt-4 pt-3 border-t border-[var(--neu-shadow-dark)]/40 flex items-center justify-between">
              <span className="text-xs text-[var(--neu-text-secondary)] font-medium">Authentic original hardware footage</span>
              <button
                onClick={() => {
                  setVideoModalOpen(false);
                  navigate('/product/fan');
                }}
                className="text-xs text-[var(--neu-accent)] hover:underline flex items-center gap-1 font-bold cursor-pointer"
              >
                <span>Full Product Page</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
