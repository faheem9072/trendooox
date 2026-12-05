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
  MessageCircle,
  ArrowRight,
  Check,
} from 'lucide-react';

interface Props {
  productId: string;
}

export const ProductDetailPage: React.FC<Props> = ({ productId }) => {
  const { products, addToCart, navigate, settings } = useShop();
  const product = products.find((p) => p.id === productId);

  const [selectedMediaIndex, setSelectedMediaIndex] = useState(0);
  const [isVideoActive, setIsVideoActive] = useState(false);
  const [quantity, setQuantity] = useState(1);

  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);

  if (!product) {
    return (
      <div className="min-h-screen py-24 px-4 text-center bg-white">
        <h2 className="text-2xl font-bold text-[#0F1619] mb-4">Product Not Found</h2>
        <button
          onClick={() => navigate('/products')}
          className="px-6 py-2.5 rounded-lg bg-[#0F1619] text-white text-sm font-semibold cursor-pointer"
        >
          Back to Products
        </button>
      </div>
    );
  }

  const relatedProduct = products.find((p) => p.id !== productId && p.isActive);
  const brandName = settings.brandName || 'Findo';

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
    if (videoRef.current?.requestFullscreen) {
      videoRef.current.requestFullscreen();
    }
  };

  return (
    <div className="min-h-screen py-10 sm:py-14 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto bg-white">
      {/* Breadcrumbs */}
      <nav className="flex items-center gap-2 text-xs text-slate-500 mb-8">
        <button onClick={() => navigate('/')} className="hover:text-[#0F1619] cursor-pointer">
          Home
        </button>
        <span>/</span>
        <button onClick={() => navigate('/products')} className="hover:text-[#0F1619] cursor-pointer">
          Products
        </button>
        <span>/</span>
        <span className="text-[#0F1619] font-semibold truncate">{product.name}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mb-16">
        {/* Left Column: Product Gallery */}
        <div className="lg:col-span-6 flex flex-col gap-4">
          <div className="relative w-full aspect-square rounded-2xl bg-slate-50 border border-slate-200 p-6 flex items-center justify-center overflow-hidden">
            {isVideoActive && product.video ? (
              <div className="relative w-full h-full flex items-center justify-center">
                <video
                  ref={videoRef}
                  src={product.video}
                  poster={product.videoPoster}
                  autoPlay
                  loop
                  muted={isMuted}
                  playsInline
                  className="w-full h-full object-contain rounded-xl"
                  onPlay={() => setIsPlaying(true)}
                  onPause={() => setIsPlaying(false)}
                />

                <div className="absolute bottom-3 left-3 right-3 z-10 flex items-center justify-between p-2.5 rounded-xl bg-white/95 border border-slate-200">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={toggleVideoPlayback}
                      className="w-8 h-8 rounded-lg bg-slate-100 text-slate-800 flex items-center justify-center cursor-pointer"
                      title={isPlaying ? 'Pause' : 'Play'}
                    >
                      {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                    </button>
                    <button
                      onClick={toggleAudio}
                      className="w-8 h-8 rounded-lg bg-slate-100 text-slate-800 flex items-center justify-center cursor-pointer"
                      title={isMuted ? 'Unmute' : 'Mute'}
                    >
                      {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                    </button>
                  </div>

                  <button
                    onClick={requestFullscreen}
                    className="w-8 h-8 rounded-lg bg-slate-100 text-slate-800 flex items-center justify-center cursor-pointer"
                    title="Fullscreen"
                  >
                    <Maximize2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ) : (
              <img
                src={product.images[selectedMediaIndex] || product.images[0]}
                alt={product.name}
                className="w-full h-full object-contain"
              />
            )}
          </div>

          {/* Thumbnails */}
          <div className="flex items-center gap-3 overflow-x-auto pb-1">
            {product.images.map((img, idx) => {
              const active = !isVideoActive && selectedMediaIndex === idx;
              return (
                <button
                  key={idx}
                  onClick={() => {
                    setIsVideoActive(false);
                    setSelectedMediaIndex(idx);
                  }}
                  className={`w-18 h-18 sm:w-20 sm:h-20 rounded-xl p-1.5 border shrink-0 cursor-pointer bg-slate-50 ${
                    active ? 'border-[#16A34A] ring-2 ring-[#65D000]/30' : 'border-slate-200'
                  }`}
                >
                  <img src={img} alt="" className="w-full h-full object-contain" />
                </button>
              );
            })}

            {product.video && (
              <button
                onClick={() => setIsVideoActive(true)}
                className={`relative w-18 h-18 sm:w-20 sm:h-20 rounded-xl p-1.5 border shrink-0 cursor-pointer bg-[#0F1619] text-white flex flex-col items-center justify-center ${
                  isVideoActive ? 'ring-2 ring-[#65D000]' : 'border-slate-800'
                }`}
              >
                <Play className="w-5 h-5 fill-current mb-1 text-[#65D000]" />
                <span className="text-[10px] font-semibold">Video</span>
              </button>
            )}
          </div>
        </div>

        {/* Right Column: Info & Actions */}
        <div className="lg:col-span-6 flex flex-col text-left">
          <span className="inline-block w-fit text-xs font-bold px-2.5 py-0.5 rounded-full bg-[#F3FAF0] text-[#15803D] border border-[#65D000]/30 mb-3">
            {brandName} • {product.power || 'Official Hardware'}
          </span>

          <h1 className="text-2xl sm:text-4xl font-extrabold text-[#0F1619] leading-tight mb-2">
            {product.name}
          </h1>

          <p className="text-sm text-slate-600 mb-6">{product.tagline}</p>

          <div className="p-5 rounded-xl bg-slate-50 border border-slate-200 mb-6 flex items-center justify-between gap-4">
            <div>
              <span className="text-xs text-slate-500 block">
                Shipping Included (GST is additional if required)
              </span>
              <div className="flex items-baseline gap-3 mt-1">
                <span className="text-3xl font-extrabold text-[#0F1619]">
                  ₹{product.price.toLocaleString('en-IN')}/-
                </span>
                {product.originalPrice && product.originalPrice > product.price && (
                  <span className="text-base text-slate-400 line-through">
                    ₹{product.originalPrice.toLocaleString('en-IN')}
                  </span>
                )}
              </div>
              <button
                type="button"
                onClick={() => navigate('/warranty-policy')}
                className="text-[11px] font-semibold text-[#15803D] hover:underline block mt-1 cursor-pointer text-left"
              >
                NB: 1 year warranty will be ₹950/- additional (starts from unboxing date • 2-hr damage claim policy) &rarr;
              </button>
            </div>

            <div>
              {product.stock > 0 ? (
                <span className="inline-block text-xs font-bold text-[#15803D] bg-[#F3FAF0] border border-[#65D000]/40 px-3 py-1 rounded-full">
                  In Stock ({product.stock})
                </span>
              ) : (
                <span className="inline-block text-xs font-semibold text-slate-500 bg-slate-100 px-3 py-1 rounded-full">
                  Out of Stock
                </span>
              )}
            </div>
          </div>

          <div className="mb-6">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#0F1619] mb-2">
              Description
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">{product.fullDescription}</p>
          </div>

          <div className="mb-6">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#0F1619] mb-2">
              Key Highlights
            </h3>
            <ul className="space-y-1.5 text-sm text-slate-700">
              {product.highlights.map((h, i) => (
                <li key={i} className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#16A34A] shrink-0" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Quantity & Actions */}
          <div className="space-y-4 mb-6 pt-2">
            <div className="flex items-center gap-4">
              <span className="text-xs font-bold uppercase text-slate-700">Quantity</span>
              <div className="inline-flex items-center border border-slate-200 rounded-lg bg-white p-1">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-8 h-8 rounded hover:bg-slate-100 text-[#0F1619] font-bold cursor-pointer"
                >
                  -
                </button>
                <span className="px-4 text-sm font-bold text-[#0F1619]">{quantity}</span>
                <button
                  onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                  disabled={quantity >= product.stock}
                  className="w-8 h-8 rounded hover:bg-slate-100 text-[#0F1619] font-bold disabled:opacity-30 cursor-pointer"
                >
                  +
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                onClick={() => addToCart(product.id, quantity)}
                disabled={product.stock <= 0}
                className="min-h-[46px] py-3 px-6 rounded-lg border border-[#0F1619] text-[#0F1619] hover:bg-slate-50 text-sm font-semibold flex items-center justify-center gap-2 cursor-pointer disabled:opacity-40"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Add to Cart</span>
              </button>

              <button
                onClick={handleBuyNow}
                disabled={product.stock <= 0}
                className="min-h-[46px] py-3 px-6 rounded-lg bg-[#0F1619] text-white hover:bg-slate-800 text-sm font-semibold flex items-center justify-center gap-2 cursor-pointer disabled:opacity-40"
              >
                <Zap className="w-4 h-4 text-[#65D000]" />
                <span>Buy Now</span>
              </button>
            </div>
          </div>

          {/* Specifications Table */}
          <div className="mb-6">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#0F1619] mb-2">
              Specifications
            </h3>
            <div className="rounded-xl border border-slate-200 divide-y divide-slate-100 bg-white">
              {product.specifications.map((spec, i) => (
                <div key={i} className="px-4 py-2.5 flex items-center justify-between text-xs sm:text-sm">
                  <span className="text-slate-500">{spec.label}</span>
                  <span className="text-[#0F1619] font-semibold text-right">{spec.value}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs text-slate-600">
            <div className="flex items-center gap-2">
              <Truck className="w-4 h-4 text-[#16A34A] shrink-0" />
              <span>Shipping Included</span>
            </div>
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#16A34A] shrink-0" />
              <span>1-Yr Warranty: +₹950</span>
            </div>
            <div className="flex items-center gap-2">
              <MessageCircle className="w-4 h-4 text-[#16A34A] shrink-0" />
              <span>WhatsApp Setup Help</span>
            </div>
          </div>
        </div>
      </div>

      {/* Related Product */}
      {relatedProduct && (
        <section className="pt-10 border-t border-slate-200 text-left">
          <h3 className="text-xl font-bold text-[#0F1619] mb-4">You may also like</h3>
          <div
            onClick={() => navigate(`/product/${relatedProduct.id}`)}
            className="p-5 rounded-2xl bg-slate-50 border border-slate-200 hover:border-[#65D000] flex flex-col sm:flex-row items-center justify-between gap-5 cursor-pointer"
          >
            <div className="flex items-center gap-4">
              <div className="w-20 h-20 rounded-xl bg-white border border-slate-200 p-2 shrink-0 flex items-center justify-center">
                <img
                  src={relatedProduct.images[0]}
                  alt={relatedProduct.name}
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <h4 className="text-base font-bold text-[#0F1619]">{relatedProduct.name}</h4>
                <p className="text-xs text-slate-600 mt-1 line-clamp-1">{relatedProduct.shortDescription}</p>
              </div>
            </div>

            <div className="flex items-center gap-4 self-end sm:self-center">
              <span className="text-lg font-extrabold text-[#15803D]">
                ₹{relatedProduct.price.toLocaleString('en-IN')}
              </span>
              <span className="px-4 py-2 rounded-lg bg-[#0F1619] text-white text-xs font-semibold flex items-center gap-1">
                <span>View</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#65D000]" />
              </span>
            </div>
          </div>
        </section>
      )}
    </div>
  );
};
