import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Layers,
  Zap,
  Shield,
  Cpu,
  Sun,
  ThermometerSnowflake,
  Eye,
  Move,
  ArrowRight,
  Sparkles,
  ShoppingBag,
  MessageCircle,
  Maximize2,
  Check,
} from 'lucide-react';
import { PRODUCTS_CONFIG, type ProductId } from '../../config/products';
import { ProductGalleryModal } from './ProductGalleryModal';
import { useShop } from '../../context/ShopContext';

interface ScrollStorylineProps {
  activeProduct: ProductId;
}

export const ScrollStoryline: React.FC<ScrollStorylineProps> = ({ activeProduct }) => {
  const product = PRODUCTS_CONFIG[activeProduct];
  const { addToCart, navigate, settings } = useShop();
  const [galleryOpen, setGalleryOpen] = useState(false);
  const [selectedGalleryIdx, setSelectedGalleryIdx] = useState(0);

  // Map icon strings to Lucide components
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Layers':
        return Layers;
      case 'Zap':
        return Zap;
      case 'Shield':
        return Shield;
      case 'Cpu':
        return Cpu;
      case 'Sun':
        return Sun;
      case 'ThermometerSnowflake':
        return ThermometerSnowflake;
      case 'Eye':
        return Eye;
      case 'Move':
        return Move;
      default:
        return Sparkles;
    }
  };

  const handleOpenGallery = (idx: number) => {
    setSelectedGalleryIdx(idx);
    setGalleryOpen(true);
  };

  const handleWhatsAppEnquiry = () => {
    const cleanPhone = settings.whatsappNumber.replace(/[^0-9]/g, '');
    const text = `Hello TRENDOOOX Concierge, I would like to inquire about the ${product.name} (Price: ₹${product.price.toLocaleString('en-IN')}).`;
    window.open(`https://wa.me/${cleanPhone}?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <div className="w-full flex flex-col text-left">
      {/* ===================================================
          SCENE 5: PRODUCT TECHNOLOGY & ARCHITECTURAL FEATURES
          Environment: Soft Ivory and Light Grey (#F3F1EB / #EAE6DE)
         =================================================== */}
      <section className="w-full py-28 px-4 sm:px-6 lg:px-8 bg-[#EAE6DE]/60 border-t border-b border-[#17191B]/06">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="lux-tag mb-4">
              <Sparkles className="w-3 h-3 text-[#B5A184]" />
              <span>ARCHITECTURAL ENGINEERING</span>
            </div>
            <h2 className="editorial-title text-3xl sm:text-5xl text-[#17191B] tracking-tight mb-4">
              Technology & Structural Purity
            </h2>
            <p className="editorial-sub text-base sm:text-lg text-[#85898B] leading-relaxed font-normal">
              {product.heroSubheadline}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {product.features.map((feat, idx) => {
              const Icon = getIcon(feat.icon);
              return (
                <motion.div
                  key={feat.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="p-8 rounded-[28px] lux-card-light flex flex-col justify-between group"
                >
                  <div>
                    <div className="w-12 h-12 rounded-2xl bg-[#17191B] text-[#B5A184] flex items-center justify-center mb-6 shadow-sm group-hover:scale-105 transition-transform">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-base font-bold text-[#17191B] mb-2">
                      {feat.title}
                    </h3>
                    <p className="text-xs text-[#85898B] leading-relaxed font-normal">
                      {feat.description}
                    </p>
                  </div>

                  {feat.metric && (
                    <div className="mt-8 pt-4 border-t border-[#17191B]/08 flex justify-between items-center">
                      <span className="text-[10px] uppercase font-mono font-bold text-[#85898B] tracking-wider">
                        Benchmark
                      </span>
                      <span className="text-xs font-mono font-bold text-[#B5A184]">
                        {feat.metric}
                      </span>
                    </div>
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ===================================================
          SCENE 6: REAL-WORLD INSTALLATIONS & USE CASES
          Environment: Warm Ivory (#F3F1EB)
         =================================================== */}
      <section className="w-full py-28 px-4 sm:px-6 lg:px-8 bg-[#F3F1EB]">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
            <div>
              <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#B5A184] block mb-2">
                APPLIED ARCHITECTURE
              </span>
              <h2 className="editorial-title text-3xl sm:text-5xl text-[#17191B] tracking-tight">
                Curated Environments
              </h2>
            </div>
            <p className="editorial-sub text-sm text-[#85898B] font-normal max-w-md mt-4 md:mt-0">
              Engineered to integrate seamlessly into high-expectation architectural spaces, commercial venues, and luxury residential environments.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {product.useCases.map((uc) => (
              <div
                key={uc.title}
                className="p-8 rounded-[32px] lux-card-light flex flex-col justify-between"
              >
                <div>
                  <span className="px-3 py-1 rounded-full text-[9.5px] font-mono font-bold text-[#B5A184] bg-[#B5A184]/12 border border-[#B5A184]/25 uppercase mb-4 inline-block">
                    {uc.industry}
                  </span>
                  <h3 className="text-lg font-bold text-[#17191B] mb-2.5">
                    {uc.title}
                  </h3>
                  <p className="text-xs text-[#85898B] leading-relaxed font-normal">
                    {uc.description}
                  </p>
                </div>

                <div className="mt-8 pt-4 border-t border-[#17191B]/08 flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-[#B5A184] flex-shrink-0" />
                  <span className="text-xs font-semibold text-[#17191B]">{uc.highlight}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===================================================
          SCENE 7: AUTHENTIC PRODUCT GALLERY & PROJECTIONS
          Environment: Dark Cinematic Environment (#17191B)
         =================================================== */}
      <section className="w-full py-28 px-4 sm:px-6 lg:px-8 bg-[#17191B] text-[#F3F1EB]">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12">
            <div>
              <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#B5A184] block mb-2">
                OPTICAL ARCHIVE & HIGH-SPEED CAPTURE
              </span>
              <h2 className="editorial-title text-3xl sm:text-5xl text-white tracking-tight">
                Authentic Photography & Angles
              </h2>
            </div>
            <button
              onClick={() => handleOpenGallery(0)}
              className="mt-4 sm:mt-0 px-5 py-2.5 rounded-full border border-[#B5A184]/35 hover:bg-[#B5A184]/15 text-xs font-mono font-bold text-[#F3F1EB] flex items-center gap-2 cursor-pointer transition-colors w-fit"
            >
              <Maximize2 className="w-3.5 h-3.5 text-[#B5A184]" />
              <span>Full Lightbox Archive</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {product.media.gallery.map((item, idx) => (
              <div
                key={idx}
                onClick={() => handleOpenGallery(idx)}
                className="group relative rounded-[28px] lux-card-dark p-4 flex flex-col justify-between cursor-pointer"
              >
                <div className="relative w-full aspect-square rounded-[22px] bg-black/60 p-4 overflow-hidden flex items-center justify-center mb-4 border border-white/06">
                  <img
                    src={item.url}
                    alt={item.title}
                    className="w-full h-full object-contain rounded-xl group-hover:scale-106 transition-transform duration-500"
                  />
                  <div className="absolute top-2 left-2 px-2.5 py-0.5 rounded-full bg-[#17191B]/80 backdrop-blur-md text-[9px] font-mono text-[#B5A184] font-bold border border-[#B5A184]/30">
                    {item.angle}
                  </div>
                </div>

                <div>
                  <h4 className="text-xs font-bold text-white group-hover:text-[#B5A184] transition-colors">
                    {item.title}
                  </h4>
                  <p className="text-[10.5px] text-[#85898B] line-clamp-1 mt-1 font-normal">
                    {item.caption}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===================================================
          SCENE 8: COMPREHENSIVE TECHNICAL SPECIFICATIONS
          Environment: Warm Ivory (#F3F1EB)
         =================================================== */}
      <section className="w-full py-28 px-4 sm:px-6 lg:px-8 bg-[#F3F1EB]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#B5A184] block mb-2">
              TECHNICAL ARCHITECTURE
            </span>
            <h2 className="editorial-title text-3xl sm:text-5xl text-[#17191B] tracking-tight">
              Engineering Specifications
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {product.specifications.map((group) => (
              <div
                key={group.group}
                className="p-8 rounded-[32px] lux-card-light space-y-4"
              >
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#17191B] pb-3 border-b border-[#17191B]/08 flex items-center justify-between">
                  <span>{group.group}</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-[#B5A184]" />
                </h3>
                <div className="space-y-3">
                  {group.items.map((item, idx) => (
                    <div key={idx} className="flex flex-col text-xs">
                      <span className="text-[#85898B] font-medium">
                        {item.label}
                      </span>
                      <span className="text-[#17191B] font-mono font-bold mt-0.5">
                        {item.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===================================================
          SCENE 9: FINAL CALL TO ACTION & ACQUISITION
          Environment: Graphite (#17191B) with Champagne Titanium Accents (#B5A184)
         =================================================== */}
      <section className="w-full py-28 px-4 sm:px-6 lg:px-8 bg-[#17191B] text-[#F3F1EB] relative overflow-hidden">
        {/* Subtle Ambient Vignette */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-[#B5A184]/08 rounded-full blur-[140px] pointer-events-none" />

        <div className="max-w-3xl mx-auto relative z-10 flex flex-col items-center text-center">
          <div className="lux-tag mb-6">
            <span>{product.badge}</span>
          </div>

          <h2 className="editorial-title text-3xl sm:text-5xl lg:text-6xl text-white tracking-tight mb-4">
            Acquire the {product.shortName}.
          </h2>

          <p className="editorial-sub text-base text-[#85898B] font-normal max-w-xl mb-8">
            {product.tagline}. Manufactured with aerospace-grade anodized finishes, calibrated persistence optics, and guaranteed doorstep delivery.
          </p>

          <div className="flex items-baseline gap-3 mb-10">
            <span className="text-xs font-mono text-[#85898B] uppercase">Valuation:</span>
            <span className="text-4xl sm:text-6xl font-mono font-black text-white">
              ₹{product.price.toLocaleString('en-IN')}
            </span>
            <span className="text-[10px] font-bold text-[#B5A184] uppercase tracking-wider px-3 py-1 rounded-full border border-[#B5A184]/30 bg-[#B5A184]/10">
              In Stock & Ready
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <button
              onClick={() => {
                addToCart(product.id === 'projector' ? 'spotlight' : 'fan', 1);
                navigate('/checkout');
              }}
              className="px-9 py-4 rounded-full bg-[#B5A184] text-[#17191B] hover:bg-[#C5B398] font-bold text-xs tracking-wider uppercase flex items-center gap-2.5 cursor-pointer shadow-lg hover:scale-105 transition-all"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>ORDER HARDWARE NOW</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={handleWhatsAppEnquiry}
              className="px-8 py-4 rounded-full border border-[#B5A184]/35 hover:bg-white/05 text-white font-semibold text-xs tracking-wider uppercase flex items-center gap-2 cursor-pointer transition-colors"
            >
              <MessageCircle className="w-4 h-4 text-[#B5A184]" />
              <span>WhatsApp Concierge</span>
            </button>
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      <ProductGalleryModal
        product={product}
        isOpen={galleryOpen}
        onClose={() => setGalleryOpen(false)}
        initialIndex={selectedGalleryIdx}
      />
    </div>
  );
};
