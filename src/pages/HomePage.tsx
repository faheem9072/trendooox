import React from 'react';
import { useShop } from '../context/ShopContext';
import {
  ShoppingBag,
  ArrowRight,
  ShieldCheck,
  Truck,
  CreditCard,
  MessageCircle,
  Check,
  Wifi,
  Upload,
  Wrench,
  Flame,
  Store,
  Coffee,
  Sparkles,
  HelpCircle,
  Play,
} from 'lucide-react';

export const HomePage: React.FC = () => {
  const { products, addToCart, navigate, settings } = useShop();

  const activeProducts = products.filter((p) => p.isActive);
  const brandName = settings.brandName || 'Findo';
  const cleanPhone = settings.whatsappNumber.replace(/[^0-9]/g, '');

  const trendingFan =
    activeProducts.find((p) => p.isTrending) ||
    activeProducts.find((p) => p.id === 'fan-35cm') ||
    activeProducts[0];

  const fanModels = activeProducts.filter((p) => p.id !== 'spotlight');
  const spotlightProduct = activeProducts.find((p) => p.id === 'spotlight');

  const handleBuyTrending = () => {
    if (!trendingFan) return;
    addToCart(trendingFan.id, 1);
    navigate('/checkout');
  };

  return (
    <div className="w-full bg-white text-[#0F1619]">
      {/* 1. Hero Section — 35 cm Product Photo First on Mobile & Desktop */}
      <section className="bg-gradient-to-b from-[#F3FAF0] via-[#F9FCF7] to-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-14 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Primary 35 cm Product Photo Showcase — First visible on open */}
            {trendingFan && (
              <div className="lg:col-span-6 order-1">
                <div
                  onClick={() => navigate(`/product/${trendingFan.id}`)}
                  className="bg-white border-2 border-[#65D000]/50 hover:border-[#65D000] rounded-2xl p-5 sm:p-8 cursor-pointer text-left"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                    <span className="text-xs font-bold px-3 py-1 rounded-full bg-[#0F1619] text-[#65D000]">
                      #1 Trending in India
                    </span>
                    <span className="text-xs font-bold text-[#15803D] bg-[#F3FAF0] px-3 py-1 rounded-full border border-[#65D000]/40">
                      35 cm – 2 Blade • Only at Findo
                    </span>
                  </div>

                  <div className="w-full aspect-[4/3] bg-slate-50 rounded-xl p-4 sm:p-6 flex items-center justify-center mb-5">
                    <img
                      src={trendingFan.images[0]}
                      alt={trendingFan.name}
                      className="w-full h-full object-contain"
                    />
                  </div>

                  <div className="grid grid-cols-3 gap-3 text-center pt-4 border-t border-slate-100">
                    <div>
                      <span className="text-xs text-slate-500 block">Size &amp; Design</span>
                      <span className="text-sm font-extrabold text-[#0F1619]">35 cm • 2 Blade</span>
                    </div>
                    <div>
                      <span className="text-xs text-slate-500 block">Price</span>
                      <span className="text-sm font-extrabold text-[#16A34A]">
                        ₹{trendingFan.price.toLocaleString('en-IN')}/-
                      </span>
                    </div>
                    <div>
                      <span className="text-xs text-slate-500 block">Shipping</span>
                      <span className="text-sm font-extrabold text-[#0F1619]">Included</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Hero Copy & Quick Buy */}
            <div className="lg:col-span-6 order-2 space-y-5 text-left">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0F1619] text-[#65D000] text-xs font-bold tracking-wide">
                <Flame className="w-3.5 h-3.5 fill-current" />
                <span>{settings.heroBadge || '#1 TRENDING • EXCLUSIVE IN INDIA BY FINDO'}</span>
              </div>

              <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#0F1619] leading-[1.12]">
                {settings.heroHeadline || '35 cm – 2 Blade 3D Hologram Fan.'}
              </h1>

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-xl">
                {settings.heroSubtext}
              </p>

              {/* Highlighted Features */}
              <div className="flex flex-wrap gap-2">
                {['Mobile App', 'WiFi connectivity', 'Bluetooth', 'Audio', 'Remote control'].map(
                  (feat) => (
                    <span
                      key={feat}
                      className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-md bg-white border border-slate-200 text-[#0F1619]"
                    >
                      <Check className="w-3 h-3 text-[#16A34A]" />
                      {feat}
                    </span>
                  )
                )}
              </div>

              {/* Exclusive Highlight Price Card */}
              {trendingFan && (
                <div className="p-4 sm:p-5 rounded-xl bg-white border-2 border-[#65D000] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#15803D] block">
                      {trendingFan.badgeText || 'Exclusive in India • Sold Only by Findo'}
                    </span>
                    <div className="flex items-baseline gap-2.5 mt-1">
                      <span className="text-2xl sm:text-3xl font-extrabold text-[#0F1619]">
                        ₹{trendingFan.price.toLocaleString('en-IN')}/-
                      </span>
                      {trendingFan.originalPrice && trendingFan.originalPrice > trendingFan.price && (
                        <span className="text-sm text-slate-400 line-through">
                          ₹{trendingFan.originalPrice.toLocaleString('en-IN')}
                        </span>
                      )}
                      <span className="text-xs font-bold text-[#15803D] bg-[#E8F8DC] px-2.5 py-0.5 rounded-full">
                        Shipping Included
                      </span>
                    </div>
                  </div>
                  <button
                    onClick={handleBuyTrending}
                    className="px-5 py-3 rounded-lg bg-[#65D000] hover:bg-[#58b800] text-[#0F1619] font-extrabold text-xs sm:text-sm flex items-center justify-center gap-1.5 cursor-pointer shrink-0"
                  >
                    <span>Buy 35 cm Now</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              )}

              <div className="flex flex-col sm:flex-row gap-3 pt-1">
                <button
                  onClick={() => navigate('/products')}
                  className="px-6 py-3.5 rounded-lg bg-[#0F1619] hover:bg-slate-800 text-white font-semibold text-sm flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>View All Models (35, 42 &amp; 45 cm)</span>
                  <ArrowRight className="w-4 h-4 text-[#65D000]" />
                </button>
                <a
                  href={`https://wa.me/${cleanPhone}?text=${encodeURIComponent(
                    `Hi ${brandName}, I want to order India's Exclusive 35 cm 2-Blade 3D Hologram Fan (₹3,599/-).`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3.5 rounded-lg bg-white border border-slate-300 hover:border-[#16A34A] text-[#0F1619] font-semibold text-sm flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-4 h-4 text-[#16A34A]" />
                  <span>Order on WhatsApp</span>
                </a>
              </div>

              <div className="grid grid-cols-3 gap-3 pt-4 border-t border-slate-200 text-xs text-slate-700 font-medium">
                <div className="flex items-center gap-1.5">
                  <CreditCard className="w-4 h-4 text-[#16A34A] shrink-0" />
                  <span>Razorpay &amp; UPI</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Truck className="w-4 h-4 text-[#16A34A] shrink-0" />
                  <span>Shipping Included</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-[#16A34A] shrink-0" />
                  <span>1-Yr Warranty +₹950</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Why Only Findo Sells 35 cm in India */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="rounded-2xl bg-[#0F1619] text-white p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center text-left">
          <div className="lg:col-span-5 space-y-3">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#65D000]">
              <Flame className="w-3.5 h-3.5" />
              <span>India Exclusive Product</span>
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold leading-tight">
              {settings.exclusiveTitle || 'Only We Sell the 35 cm 2-Blade Model in India.'}
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              {settings.exclusiveDescription ||
                'No other seller in India stocks this compact 35 cm 2-blade size. Designed specifically for billing counters, cafes, boutiques & reception walls where oversized fans do not fit.'}
            </p>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-4 rounded-xl bg-white/5 border border-white/10">
              <Store className="w-5 h-5 text-[#65D000] mb-2.5" />
              <h3 className="text-sm font-bold text-white mb-1">Billing Counters</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Displays QR offers, brand logos &amp; deals right at checkout without crowding space.
              </p>
            </div>
            <div className="p-4 rounded-xl bg-white/5 border border-white/10">
              <Coffee className="w-5 h-5 text-[#65D000] mb-2.5" />
              <h3 className="text-sm font-bold text-white mb-1">Cafes &amp; Salons</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Compact, low-noise 2-blade operation ideal for indoor receptions, menus &amp; mirrors.
              </p>
            </div>
            <div className="p-4 rounded-xl bg-white/5 border border-white/10">
              <Sparkles className="w-5 h-5 text-[#65D000] mb-2.5" />
              <h3 className="text-sm font-bold text-white mb-1">Boutique Windows</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Fits slim display shelves and jewelry/optical showcases where large fans don&apos;t fit.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Product Demo Video Section */}
      {settings.showcaseVideoUrl && (
        <section className="py-6 sm:py-10 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5 sm:p-8 text-left">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-5">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#16A34A] flex items-center gap-1.5">
                  <Play className="w-3.5 h-3.5 fill-current" />
                  <span>Product Demo Video</span>
                </span>
                <h2 className="text-xl sm:text-2xl font-extrabold text-[#0F1619] mt-1">
                  {settings.showcaseVideoTitle || 'See Findo 3D Hologram Fan in Action'}
                </h2>
              </div>
            </div>

            <div className="w-full rounded-xl overflow-hidden bg-black border border-slate-200 flex justify-center">
              <video
                src={settings.showcaseVideoUrl}
                poster={
                  settings.showcaseVideoUrl === '/assets/findo_demo.mp4'
                    ? '/assets/findo_demo_poster.jpg'
                    : undefined
                }
                controls
                playsInline
                preload="metadata"
                className="w-full max-h-[540px] object-contain mx-auto"
              />
            </div>
          </div>
        </section>
      )}

      {/* 4. 3D Hologram Fan Models Grid (Projector moved to bottom) */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 text-left">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#16A34A]">
              3D Hologram Fan Lineup
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F1619] mt-1">
              Shop Our 3D Hologram Fans
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              1. 35 cm – 2 Blade (₹3,599/-) • 2. 42 cm – 2 Blade (₹3,999/-) • 3. 45 cm – 4 Blade (₹9,999/-)
            </p>
          </div>
          <button
            onClick={() => navigate('/products')}
            className="text-sm font-semibold text-[#15803D] hover:underline flex items-center gap-1 cursor-pointer self-start sm:self-auto"
          >
            <span>View all ({activeProducts.length})</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {fanModels.map((product) => {
            const isTrending = Boolean(product.isTrending || product.id === 'fan-35cm');
            return (
              <div
                key={product.id}
                className={`rounded-2xl bg-white p-5 sm:p-6 flex flex-col justify-between text-left ${isTrending
                    ? 'border-2 border-[#65D000]'
                    : 'border border-slate-200 hover:border-slate-300'
                  }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span
                      className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full ${isTrending
                          ? 'bg-[#0F1619] text-[#65D000]'
                          : 'bg-[#F3FAF0] text-[#15803D] border border-[#65D000]/30'
                        }`}
                    >
                      {isTrending ? 'Trending #1 • India Only' : product.power || '3D Hologram Fan'}
                    </span>
                    <span
                      className={`text-[11px] font-semibold ${product.stock > 0 ? 'text-[#16A34A]' : 'text-slate-500'
                        }`}
                    >
                      {product.stock > 0 ? `Stock: ${product.stock}` : 'Out of Stock'}
                    </span>
                  </div>

                  <div
                    onClick={() => navigate(`/product/${product.id}`)}
                    className="w-full aspect-square rounded-xl bg-slate-50 border border-slate-100 p-4 mb-4 flex items-center justify-center cursor-pointer"
                  >
                    <img
                      src={product.images[0]}
                      alt={product.name}
                      className="w-full h-full object-contain"
                    />
                  </div>

                  <h3
                    onClick={() => navigate(`/product/${product.id}`)}
                    className="text-lg font-extrabold text-[#0F1619] mb-2 cursor-pointer hover:text-[#15803D]"
                  >
                    {product.name}
                  </h3>

                  <ul className="space-y-1.5 mb-5 text-xs sm:text-sm text-slate-700">
                    {product.highlights.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <Check className="w-4 h-4 text-[#16A34A] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-3 border-t border-slate-100 space-y-3">
                  <div className="flex items-baseline justify-between">
                    <div className="flex items-baseline gap-2">
                      <span className="text-2xl font-extrabold text-[#0F1619]">
                        ₹{product.price.toLocaleString('en-IN')}/-
                      </span>
                      {product.originalPrice && product.originalPrice > product.price && (
                        <span className="text-xs text-slate-400 line-through">
                          ₹{product.originalPrice.toLocaleString('en-IN')}
                        </span>
                      )}
                    </div>
                    <span className="text-[11px] font-semibold text-[#15803D]">Shipping Included</span>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => navigate(`/product/${product.id}`)}
                      className="py-2.5 px-2 rounded-lg border border-slate-300 hover:bg-slate-50 text-xs font-semibold text-[#0F1619] cursor-pointer"
                    >
                      Details
                    </button>
                    <button
                      onClick={() => addToCart(product.id, 1)}
                      disabled={product.stock <= 0}
                      className="py-2.5 px-2 rounded-lg bg-[#0F1619] hover:bg-slate-800 text-white text-xs font-semibold flex items-center justify-center gap-1 cursor-pointer disabled:opacity-40"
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

        {/* Warranty, Shipping & GST Notice */}
        <div className="mt-6 rounded-xl bg-[#F3FAF0] border border-[#65D000]/40 px-4 py-3.5 text-left flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs sm:text-sm">
          <span className="font-bold text-[#0F1619]">
            NB: 1 year warranty will be ₹950/- additional
          </span>
          <span className="text-slate-700 font-medium">
            Above products include shipping (GST is additional if required)
          </span>
        </div>
      </section>

      {/* 5. Simple 3-Step Setup Guide */}
      <section className="bg-slate-50 border-t border-slate-200 py-14 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-left">
          <div className="max-w-xl mb-8">
            <span className="text-xs font-bold uppercase tracking-wider text-[#16A34A]">
              How It Works
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F1619] mt-1">
              Setup in 3 Simple Steps
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-xl bg-white border border-slate-200">
              <div className="w-10 h-10 rounded-lg bg-[#F3FAF0] text-[#16A34A] flex items-center justify-center mb-4">
                <Wrench className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-[#0F1619] mb-1">1. Mount in Minutes</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Fix the included wall bracket to any wall, counter, or stand with standard screws and plug in power.
              </p>
            </div>

            <div className="p-6 rounded-xl bg-white border border-slate-200">
              <div className="w-10 h-10 rounded-lg bg-[#F3FAF0] text-[#16A34A] flex items-center justify-center mb-4">
                <Wifi className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-[#0F1619] mb-1">2. Connect Phone WiFi</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Open the app on your Android or iPhone and connect directly to the fan&apos;s built-in WiFi hotspot.
              </p>
            </div>

            <div className="p-6 rounded-xl bg-white border border-slate-200">
              <div className="w-10 h-10 rounded-lg bg-[#F3FAF0] text-[#16A34A] flex items-center justify-center mb-4">
                <Upload className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-[#0F1619] mb-1">3. Upload Logo or Video</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Send any MP4, GIF, or transparent PNG logo to float live in 3D. Change visuals anytime in seconds.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. FAQ & Guarantees */}
      <section className="py-14 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-left">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-3">
            <span className="text-xs font-bold uppercase tracking-wider text-[#16A34A]">
              Common Questions
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F1619]">
              Everything You Need to Know
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Need custom installation advice or bulk pricing for multiple stores? Message our support team directly on WhatsApp.
            </p>
            <a
              href={`https://wa.me/${cleanPhone}?text=${encodeURIComponent(
                `Hi ${brandName}, I have a question about the 35 cm 2-Blade Hologram LED Fan.`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#16A34A] hover:bg-[#15803D] text-white text-xs font-semibold mt-2"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Ask on WhatsApp</span>
            </a>
          </div>

          <div className="lg:col-span-7 space-y-3">
            {[
              {
                q: 'Is the 35 cm 2-Blade model sold only by Findo in India?',
                a: 'Yes. The compact 35 cm – 2 Blade edition is stocked and sold exclusively in India by Findo (₹3,599/- including shipping).',
              },
              {
                q: 'What is included with warranty, damage claims, shipping, and GST?',
                a: 'All prices include shipping (GST is additional if required). Optional 1-Year Warranty (₹950/- additional at checkout) activates only after successful payment and is valid 12 months from unboxing date. Physical/body, water, short-circuit, accidental, or unauthorized repair damage is excluded. Damaged deliveries must be reported within 2 hours of delivery with photos & unboxing video.',
              },
              {
                q: 'What is the difference between 35 cm, 42 cm, and 45 cm 4-Blade?',
                a: '35 cm (₹3,599/-) & 42 cm Detachable (₹3,999/-) are 2-Blade fans with Mobile App, WiFi, Bluetooth, Audio & Remote Control. The 45 cm 4-Blade (₹9,999/-) adds Live Screen Sharing & Sync / Wall-Making Capability.',
              },
              {
                q: 'Can I upload my own shop logo or offer text?',
                a: 'Yes. You can upload any logo (PNG/JPG), promotional video (MP4), or animated GIF directly from your smartphone Mobile App over WiFi.',
              },
            ].map((item, idx) => (
              <div
                key={idx}
                className="p-4 sm:p-5 rounded-xl bg-slate-50 border border-slate-200"
              >
                <h3 className="text-sm font-bold text-[#0F1619] flex items-center gap-2 mb-1">
                  <HelpCircle className="w-4 h-4 text-[#16A34A] shrink-0" />
                  <span>{item.q}</span>
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 pl-6 leading-relaxed">
                  {item.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Bottom Section — Projector / 35W Spotlight Photo at Very Bottom */}
      {spotlightProduct && (
        <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-slate-200 text-left">
          <div className="rounded-2xl bg-slate-50 border border-slate-200 p-6 sm:p-8 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-5">
              <div
                onClick={() => navigate(`/product/${spotlightProduct.id}`)}
                className="w-full aspect-[4/3] rounded-xl bg-white border border-slate-200 p-6 flex items-center justify-center cursor-pointer"
              >
                <img
                  src={spotlightProduct.images[0]}
                  alt={spotlightProduct.name}
                  className="w-full h-full object-contain"
                />
              </div>
            </div>

            <div className="md:col-span-7 space-y-4">
              <span className="inline-block text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-[#F3FAF0] text-[#15803D] border border-[#65D000]/30">
                {spotlightProduct.power || '35W LED Spotlight'}
              </span>
              <h2
                onClick={() => navigate(`/product/${spotlightProduct.id}`)}
                className="text-xl sm:text-2xl font-extrabold text-[#0F1619] cursor-pointer hover:text-[#15803D]"
              >
                {spotlightProduct.name}
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                {spotlightProduct.shortDescription}
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <span className="text-2xl font-extrabold text-[#0F1619]">
                  ₹{spotlightProduct.price.toLocaleString('en-IN')}/-
                </span>
                <button
                  onClick={() => navigate(`/product/${spotlightProduct.id}`)}
                  className="px-4 py-2.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-xs font-semibold text-[#0F1619] cursor-pointer"
                >
                  View Details
                </button>
                <button
                  onClick={() => addToCart(spotlightProduct.id, 1)}
                  disabled={spotlightProduct.stock <= 0}
                  className="px-4 py-2.5 rounded-lg bg-[#0F1619] hover:bg-slate-800 text-white text-xs font-semibold flex items-center gap-1.5 cursor-pointer disabled:opacity-40"
                >
                  <ShoppingBag className="w-3.5 h-3.5 text-[#65D000]" />
                  <span>Add to Cart</span>
                </button>
              </div>
            </div>
          </div>
        </section>
      )}
    </div>
  );
};
