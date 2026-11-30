import React, { useState, useRef } from 'react';
import { useShop } from '../context/ShopContext';
import {
  ShoppingBag,
  Zap,
  Play,
  Pause,
  Maximize2,
  Volume2,
  VolumeX,
  Truck,
  ShieldCheck,
  RotateCcw,
  ArrowRight,
  ZoomIn,
} from 'lucide-react';

interface Props {
  productId: 'fan' | 'spotlight';
}

export const ProductDetailPage: React.FC<Props> = ({ productId }) => {
  const { products, addToCart, navigate } = useShop();
  const product = products.find((p) => p.id === productId);

  if (!product) {
    return (
      <div className="min-h-screen pt-36 pb-20 px-4 text-center">
        <h2 className="text-2xl font-bold text-[var(--neu-text-primary)] mb-4">Product Not Found</h2>
        <button
          onClick={() => navigate('/products')}
          className="px-6 py-2.5 rounded-2xl neu-accent-btn font-bold"
        >
          Return to Products
        </button>
      </div>
    );
  }

  const relatedProduct = products.find((p) => p.id !== productId);

  const [selectedMediaIndex, setSelectedMediaIndex] = useState(0);
  const [isVideoActive, setIsVideoActive] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const [isZoomed, setIsZoomed] = useState(false);
  const [zoomPos, setZoomPos] = useState({ x: 50, y: 50 });

  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - left) / width) * 100;
    const y = ((e.clientY - top) / height) * 100;
    setZoomPos({ x, y });
  };

  const handleBuyNow = () => {
    addToCart(product.id, quantity);
    navigate('/checkout');
  };

  const toggleVideoPlayback = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
        setIsPlaying(false);
      } else {
        videoRef.current.play();
        setIsPlaying(true);
      }
    }
  };

  const toggleAudio = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  const requestFullscreen = () => {
    if (videoRef.current) {
      if (videoRef.current.requestFullscreen) {
        videoRef.current.requestFullscreen();
      }
    }
  };

  return (
    <div className="min-h-screen pt-36 pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Breadcrumbs */}
      <nav className="flex items-center gap-2 text-xs text-[var(--neu-text-secondary)] mb-8 font-medium">
        <button onClick={() => navigate('/')} className="hover:text-[var(--neu-accent)] transition-colors cursor-pointer">
          Home
        </button>
        <span>/</span>
        <button onClick={() => navigate('/products')} className="hover:text-[var(--neu-accent)] transition-colors cursor-pointer">
          Collection
        </button>
        <span>/</span>
        <span className="text-[var(--neu-text-primary)] font-bold truncate">{product.name}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 mb-20">
        
        {/* Left Column: Gallery */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          <div className="relative w-full aspect-square rounded-[36px] neu-card p-6 sm:p-8 flex items-center justify-center overflow-hidden">
            {isVideoActive && product.video ? (
              <div className="relative w-full h-full flex items-center justify-center rounded-3xl neu-inset overflow-hidden p-2">
                <video
                  ref={videoRef}
                  src={product.video}
                  poster={product.videoPoster}
                  autoPlay
                  loop
                  muted={isMuted}
                  playsInline
                  className="w-full h-full object-contain rounded-2xl"
                  onPlay={() => setIsPlaying(true)}
                  onPause={() => setIsPlaying(false)}
                />

                <div className="absolute bottom-4 left-4 right-4 z-20 flex items-center justify-between p-3 rounded-2xl neu-flat bg-[var(--neu-surface)]/90 backdrop-blur-md">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={toggleVideoPlayback}
                      className="w-9 h-9 rounded-xl neu-button text-[var(--neu-text-primary)] flex items-center justify-center"
                      title={isPlaying ? 'Pause' : 'Play'}
                    >
                      {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                    </button>
                    <button
                      onClick={toggleAudio}
                      className="w-9 h-9 rounded-xl neu-button text-[var(--neu-text-primary)] flex items-center justify-center"
                      title={isMuted ? 'Unmute' : 'Mute'}
                    >
                      {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                    </button>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="text-[11px] text-[var(--neu-text-secondary)] font-mono font-bold">Original Footage</span>
                    <button
                      onClick={requestFullscreen}
                      className="w-9 h-9 rounded-xl neu-button text-[var(--neu-text-primary)] flex items-center justify-center"
                      title="Fullscreen"
                    >
                      <Maximize2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <div
                className="relative w-full h-full flex items-center justify-center overflow-hidden cursor-crosshair group rounded-[36px] neu-inset p-4"
                onMouseEnter={() => setIsZoomed(true)}
                onMouseLeave={() => setIsZoomed(false)}
                onMouseMove={handleMouseMove}
              >
                <img
                  src={product.images[selectedMediaIndex] || product.images[0]}
                  alt={product.name}
                  className={`w-full h-full object-contain rounded-[28px] filter drop-shadow-md transition-transform duration-200 ${
                    isZoomed ? 'scale-175' : 'scale-100'
                  }`}
                  style={
                    isZoomed
                      ? {
                          transformOrigin: `${zoomPos.x}% ${zoomPos.y}%`,
                        }
                      : undefined
                  }
                />

                <div className="absolute top-4 right-4 px-3 py-1 rounded-full neu-flat text-[10px] text-[var(--neu-text-secondary)] flex items-center gap-1.5 pointer-events-none group-hover:opacity-0 transition-opacity font-bold">
                  <ZoomIn className="w-3.5 h-3.5 text-[var(--neu-accent)]" />
                  <span>Hover to Zoom</span>
                </div>
              </div>
            )}
          </div>

          {/* Thumbnails */}
          <div className="flex items-center gap-4 overflow-x-auto pb-2 scrollbar-none">
            {product.images.map((img, idx) => {
              const active = !isVideoActive && selectedMediaIndex === idx;
              return (
                <button
                  key={idx}
                  onClick={() => {
                    setIsVideoActive(false);
                    setSelectedMediaIndex(idx);
                  }}
                  className={`relative w-20 sm:w-24 aspect-square rounded-[22px] p-2 transition-all flex-shrink-0 cursor-pointer overflow-hidden ${
                    active ? 'neu-inset' : 'neu-button'
                  }`}
                >
                  <img src={img} alt="" className="w-full h-full object-contain rounded-2xl" />
                </button>
              );
            })}

            {product.video && (
              <button
                onClick={() => setIsVideoActive(true)}
                className={`relative w-20 sm:w-24 aspect-square rounded-[22px] p-2 transition-all flex-shrink-0 cursor-pointer overflow-hidden group ${
                  isVideoActive ? 'neu-inset' : 'neu-button'
                }`}
              >
                <img
                  src={product.videoPoster || product.images[0]}
                  alt="Video thumbnail"
                  className="w-full h-full object-contain rounded-2xl opacity-75 group-hover:opacity-100 transition-opacity"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-8 h-8 rounded-full neu-accent-btn flex items-center justify-center shadow-md">
                    <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
                  </div>
                </div>
                <span className="absolute bottom-1.5 left-0 right-0 text-[9px] text-center font-extrabold tracking-wider uppercase text-[var(--neu-text-primary)]">
                  Video
                </span>
              </button>
            )}
          </div>
        </div>

        {/* Right Column: Info & Actions */}
        <div className="lg:col-span-5 flex flex-col justify-start text-left">
          <div className="lux-tag mb-4 w-fit">
            <span>TRENDOOOX • ENJOY THE TREND</span>
          </div>

          <h1 className="editorial-title text-3xl sm:text-5xl text-[#17191B] tracking-tight leading-tight mb-3">
            {product.name}
          </h1>

          <p className="editorial-sub text-sm sm:text-base text-[#B5A184] font-semibold mb-6">
            {product.tagline}
          </p>

          <div className="p-6 sm:p-7 rounded-3xl lux-card-light mb-8 flex items-baseline justify-between">
            <div>
              <span className="text-[10.5px] uppercase font-mono tracking-wider text-[#85898B] font-semibold block">
                Standard Valuation
              </span>
              <div className="flex items-baseline gap-3 mt-1">
                <span className="text-3xl sm:text-4xl font-extrabold text-[#17191B] font-mono">
                  ₹{product.price.toLocaleString('en-IN')}
                </span>
                {product.originalPrice && (
                  <span className="text-base text-[#85898B] line-through font-mono font-medium">
                    ₹{product.originalPrice.toLocaleString('en-IN')}
                  </span>
                )}
              </div>
            </div>

            <div className="text-right">
              {product.stock > 0 ? (
                <span className="inline-flex items-center gap-1.5 text-xs text-[#B5A184] font-bold bg-[#B5A184]/12 border border-[#B5A184]/30 px-3.5 py-1.5 rounded-full">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#B5A184]" />
                  {product.stock} available
                </span>
              ) : (
                <span className="text-xs text-[#85898B] font-bold bg-black/05 border border-black/10 px-3 py-1.5 rounded-full">
                  Out of Stock
                </span>
              )}
            </div>
          </div>

          <div className="space-y-3 mb-8">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#17191B]">
              Product Overview
            </h3>
            <p className="text-xs sm:text-sm text-[#85898B] leading-relaxed font-normal">
              {product.fullDescription}
            </p>
          </div>

          <div className="mb-8">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#17191B] mb-3">
              Physical Specifications
            </h3>
            <div className="rounded-2xl border border-[#17191B]/08 divide-y divide-[#17191B]/06 overflow-hidden bg-white/60">
              {product.specifications.map((spec, i) => (
                <div key={i} className="px-5 py-3 flex items-center justify-between text-xs">
                  <span className="text-[#85898B] font-medium">{spec.label}</span>
                  <span className="text-[#17191B] font-mono font-bold text-right">{spec.value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Quantity & CTAs */}
          <div className="space-y-4 mb-8">
            <div className="flex items-center gap-4">
              <span className="text-xs font-bold uppercase tracking-wider text-[#17191B]">
                Quantity
              </span>
              <div className="lux-pill-track flex items-center">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-7 h-7 rounded-full bg-white text-[#17191B] hover:bg-[#17191B] hover:text-white font-bold flex items-center justify-center cursor-pointer transition-colors"
                >
                  -
                </button>
                <span className="px-4 text-xs font-bold text-[#17191B] font-mono">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                  disabled={quantity >= product.stock}
                  className="w-7 h-7 rounded-full bg-white text-[#17191B] hover:bg-[#17191B] hover:text-white font-bold disabled:opacity-30 cursor-pointer flex items-center justify-center transition-colors"
                >
                  +
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <button
                onClick={() => addToCart(product.id, quantity)}
                disabled={product.stock <= 0}
                className="py-4 px-6 rounded-full border border-[#17191B]/15 hover:border-[#B5A184] text-xs font-bold tracking-wider uppercase text-[#17191B] flex items-center justify-center gap-2 cursor-pointer disabled:opacity-40 transition-colors bg-white/60"
              >
                <ShoppingBag className="w-4 h-4 text-[#B5A184]" />
                <span>Add to Cart</span>
              </button>

              <button
                onClick={handleBuyNow}
                disabled={product.stock <= 0}
                className="py-4 px-6 rounded-full bg-[#17191B] text-white hover:bg-[#25282B] text-xs font-bold tracking-wider uppercase flex items-center justify-center gap-2 cursor-pointer disabled:opacity-40 transition-colors shadow-sm"
              >
                <Zap className="w-4 h-4 text-[#B5A184]" />
                <span>Buy Now</span>
              </button>
            </div>
          </div>

          <div className="pt-6 border-t border-[var(--neu-shadow-dark)]/40 grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs text-[var(--neu-text-secondary)] font-medium">
            <div className="flex items-center gap-2.5">
              <Truck className="w-4 h-4 text-[var(--neu-accent)] flex-shrink-0" />
              <span>Complimentary Domestic Express Dispatch</span>
            </div>
            <div className="flex items-center gap-2.5">
              <ShieldCheck className="w-4 h-4 text-[var(--neu-accent)] flex-shrink-0" />
              <span>Reinforced Tamper-Proof Packaging</span>
            </div>
            <div className="flex items-center gap-2.5">
              <RotateCcw className="w-4 h-4 text-[var(--neu-accent)] flex-shrink-0" />
              <span>Direct Concierge WhatsApp Support</span>
            </div>
          </div>

        </div>

      </div>

      {/* Related Product */}
      {relatedProduct && (
        <section className="pt-16 border-t border-[var(--neu-shadow-dark)]/40 text-left">
          <div className="flex items-center justify-between mb-8">
            <div>
              <span className="text-xs font-bold tracking-wider uppercase text-[var(--neu-accent)]">
                Explore Complementary Product
              </span>
              <h3 className="text-2xl font-extrabold text-[var(--neu-text-primary)] mt-1">
                Complete The Setup
              </h3>
            </div>
            <button
              onClick={() => navigate(`/product/${relatedProduct.id}`)}
              className="text-xs font-bold text-[var(--neu-accent)] hover:underline flex items-center gap-1 cursor-pointer"
            >
              <span>View Product</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div
            onClick={() => navigate(`/product/${relatedProduct.id}`)}
            className="p-6 sm:p-8 rounded-[32px] bg-royal-glass border border-[rgba(0,102,255,0.35)] hover:border-[rgba(0,240,255,0.6)] shadow-[0_15px_40px_rgba(0,0,0,0.6),0_0_20px_rgba(0,102,255,0.25)] hover:shadow-[0_20px_50px_rgba(0,0,0,0.8),0_0_35px_rgba(0,240,255,0.35)] transition-all duration-300 flex flex-col md:flex-row items-center justify-between gap-6 cursor-pointer group"
          >
            <div className="flex items-center gap-6">
              <div className="w-24 h-24 rounded-[24px] neu-inset border border-[rgba(0,102,255,0.25)] p-3 flex-shrink-0 flex items-center justify-center overflow-hidden">
                <img
                  src={relatedProduct.images[0]}
                  alt={relatedProduct.name}
                  className="w-full h-full object-contain rounded-2xl group-hover:scale-105 transition-transform"
                />
              </div>
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#00F0FF]">
                  {relatedProduct.id === 'fan' ? '4-Blade X-Form LED Fan' : '35W High-Output Spotlight'}
                </span>
                <h4 className="text-lg font-bold text-white group-hover:text-[#00F0FF] transition-colors mt-0.5">
                  {relatedProduct.name}
                </h4>
                <p className="text-xs text-[#8EA8D1] max-w-lg mt-1 line-clamp-1 font-medium">
                  {relatedProduct.shortDescription}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-6 self-end md:self-center">
              <div className="text-right">
                <span className="text-[10px] uppercase text-[#72C8FF] font-bold block">Price</span>
                <span className="text-xl font-bold text-white font-mono drop-shadow-[0_0_8px_rgba(0,240,255,0.3)]">
                  ₹{relatedProduct.price.toLocaleString('en-IN')}
                </span>
              </div>
              <div className="px-5 py-2.5 rounded-2xl neu-button text-xs font-bold text-[#00F0FF] flex items-center gap-1.5 shadow-[0_0_15px_rgba(0,240,255,0.2)]">
                <span>View Details</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </div>
          </div>
        </section>
      )}
    </div>
  );
};
