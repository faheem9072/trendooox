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
  Star,
  Store,
  Coffee,
  Sparkles,
  HelpCircle,
} from 'lucide-react';

export const HomePage: React.FC = () => {
  const { products, addToCart, navigate, settings } = useShop();

  const activeProducts = products.filter((p) => p.isActive);
  const brandName = settings.brandName || 'Findo';
  const cleanPhone = settings.whatsappNumber.replace(/[^0-9]/g, '');

  const fan35 = products.find((p) => p.id === 'fan-35cm') || activeProducts[0];

  const handleBuyExclusive35 = () => {
    if (!fan35) return;
    addToCart(fan35.id, 1);
    navigate('/checkout');
  };

  return (
    <div className="w-full bg-white text-[#0F1619]">
      {/* 1. Flagship Exclusive Hero Section */}
      <section className="bg-gradient-to-b from-[#F3FAF0] via-[#F9FCF7] to-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left Copy */}
            <div className="lg:col-span-6 space-y-5 text-left">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0F1619] text-[#65D000] text-xs font-bold tracking-wide">
                <Star className="w-3.5 h-3.5 fill-current" />
                <span>ONLY AT FINDO • EXCLUSIVE 35 CM MODEL</span>
              </div>

              <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#0F1619] leading-[1.1]">
                The Original <span className="text-[#16A34A]">35 cm 2-Blade</span> 3D Hologram Fan.
              </h1>

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-xl">
                {settings.heroSubtext}
              </p>

              {/* Highlight Box for Exclusive 35 cm */}
              {fan35 && (
                <div className="p-4 rounded-xl bg-white border border-[#65D000]/50 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#15803D] block">
                      Findo Exclusive Edition • Direct Price
                    </span>
                    <div className="flex items-baseline gap-2.5 mt-0.5">
                      <span className="text-2xl sm:text-3xl font-extrabold text-[#0F1619]">
                        ₹{fan35.price.toLocaleString('en-IN')}
                      </span>
                      {fan35.originalPrice && (
                        <span className="text-sm text-slate-400 line-through">
                          ₹{fan35.originalPrice.toLocaleString('en-IN')}
                        </span>
                      )}
                      <span className="text-xs font-bold text-[#15803D] bg-[#E8F8DC] px-2 py-0.5 rounded-full">
                        In Stock
                      </span>
                    </div>
                  </div>
                  <button
                    onClick={handleBuyExclusive35}
                    className="px-5 py-3 rounded-lg bg-[#65D000] hover:bg-[#58b800] text-[#0F1619] font-extrabold text-xs sm:text-sm flex items-center justify-center gap-1.5 cursor-pointer shrink-0"
                  >
                    <span>Buy 35 cm Fan</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              )}

              <div className="flex flex-col sm:flex-row gap-3 pt-1">
                <button
                  onClick={() => navigate('/products')}
                  className="px-6 py-3.5 rounded-lg bg-[#0F1619] hover:bg-slate-800 text-white font-semibold text-sm flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Explore All Products</span>
                  <ArrowRight className="w-4 h-4 text-[#65D000]" />
                </button>
                <a
                  href={`https://wa.me/${cleanPhone}?text=${encodeURIComponent(
                    `Hi ${brandName}, I want to order the Exclusive 35 cm 2-Blade 3D Hologram LED Fan.`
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
                  <span>Free Shipping</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-[#16A34A] shrink-0" />
                  <span>1-Year Warranty</span>
                </div>
              </div>
            </div>

            {/* Right Hero Showcase: Spotlight on Exclusive 35cm 2-Blade Photo */}
            {fan35 && (
              <div className="lg:col-span-6">
                <div
                  onClick={() => navigate(`/product/${fan35.id}`)}
                  className="bg-white border border-slate-200 hover:border-[#65D000] rounded-2xl p-6 sm:p-8 cursor-pointer text-left"
                >
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-bold px-3 py-1 rounded-full bg-[#E8F8DC] text-[#15803D]">
                      Findo Exclusive • 35 cm
                    </span>
                    <span className="text-xs font-semibold text-slate-500">
                      2-Blade Compact Body
                    </span>
                  </div>

                  <div className="w-full aspect-[4/3] bg-slate-50 rounded-xl p-4 sm:p-6 flex items-center justify-center mb-5">
                    <img
                      src={fan35.images[0]}
                      alt={fan35.name}
                      className="w-full h-full object-contain"
                    />
                  </div>

                  <div className="grid grid-cols-3 gap-3 text-center pt-4 border-t border-slate-100">
                    <div>
                      <span className="text-xs text-slate-500 block">Diameter</span>
                      <span className="text-sm font-extrabold text-[#0F1619]">35 cm</span>
                    </div>
                    <div>
                      <span className="text-xs text-slate-500 block">Rotor</span>
                      <span className="text-sm font-extrabold text-[#0F1619]">2-Blade</span>
                    </div>
                    <div>
                      <span className="text-xs text-slate-500 block">Upload</span>
                      <span className="text-sm font-extrabold text-[#16A34A]">WiFi App</span>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 2. Why Only Findo Sells 35 cm — Exclusive Feature Section */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="rounded-2xl bg-[#0F1619] text-white p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center text-left">
          <div className="lg:col-span-5 space-y-3">
            <span className="inline-block text-xs font-bold uppercase tracking-wider text-[#65D000]">
              Why Choose 35 cm?
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold leading-tight">
              Sized Right for Every Shop &amp; Counter — Exclusive to Findo.
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Standard 45–56 cm hologram fans are too bulky for billing desks, glass windows, or narrow walls. Our exclusive <strong>35 cm 2-blade unit</strong> delivers crisp 3D floating visuals anywhere you need customer attention.
            </p>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-4 rounded-xl bg-white/5 border border-white/10">
              <Store className="w-5 h-5 text-[#65D000] mb-2.5" />
              <h3 className="text-sm font-bold text-white mb-1">Billing Counters</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Displays QR offers, brand logos &amp; new arrivals right at checkout without blocking space.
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

      {/* 3. Full Product Catalogue Grid */}
      <section className="py-10 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 text-left">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#16A34A]">
              Findo Storefront
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F1619] mt-1">
              Shop Our Hardware
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Exclusive 35 cm 2-Blade Fan, Pro 4-Blade Fan, and 35W LED Spotlight.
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

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
          {activeProducts.map((product) => {
            const isExclusive = product.id === 'fan-35cm';
            return (
              <div
                key={product.id}
                className={`rounded-2xl bg-white p-5 sm:p-6 flex flex-col justify-between text-left ${
                  isExclusive
                    ? 'border-2 border-[#65D000]'
                    : 'border border-slate-200 hover:border-slate-300'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span
                      className={`text-xs font-bold px-2.5 py-0.5 rounded-full ${
                        isExclusive
                          ? 'bg-[#0F1619] text-[#65D000]'
                          : 'bg-[#F3FAF0] text-[#15803D] border border-[#65D000]/30'
                      }`}
                    >
                      {isExclusive ? 'Only at Findo • 35 cm' : product.power || 'Findo Hardware'}
                    </span>
                    <span
                      className={`text-xs font-semibold ${
                        product.stock > 0 ? 'text-[#16A34A]' : 'text-slate-500'
                      }`}
                    >
                      {product.stock > 0 ? `In Stock (${product.stock})` : 'Out of Stock'}
                    </span>
                  </div>

                  <div
                    onClick={() => navigate(`/product/${product.id}`)}
                    className="w-full aspect-[4/3] rounded-xl bg-slate-50 border border-slate-100 p-5 mb-5 flex items-center justify-center cursor-pointer"
                  >
                    <img
                      src={product.images[0]}
                      alt={product.name}
                      className="w-full h-full object-contain"
                    />
                  </div>

                  <h3
                    onClick={() => navigate(`/product/${product.id}`)}
                    className="text-lg font-bold text-[#0F1619] mb-2 cursor-pointer hover:text-[#15803D]"
                  >
                    {product.name}
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-600 mb-4 leading-relaxed">
                    {product.shortDescription}
                  </p>

                  <ul className="space-y-1.5 mb-5 text-xs text-slate-700">
                    {product.highlights.slice(0, 3).map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <Check className="w-3.5 h-3.5 text-[#16A34A] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-slate-100 space-y-3">
                  <div className="flex items-baseline justify-between">
                    <div className="flex items-baseline gap-2">
                      <span className="text-2xl font-extrabold text-[#0F1619]">
                        ₹{product.price.toLocaleString('en-IN')}
                      </span>
                      {product.originalPrice && product.originalPrice > product.price && (
                        <span className="text-xs text-slate-400 line-through">
                          ₹{product.originalPrice.toLocaleString('en-IN')}
                        </span>
                      )}
                    </div>
                    <span className="text-[11px] text-slate-500">Free Shipping</span>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5">
                    <button
                      onClick={() => navigate(`/product/${product.id}`)}
                      className="py-2.5 px-3 rounded-lg border border-slate-300 hover:bg-slate-50 text-xs font-semibold text-[#0F1619] cursor-pointer"
                    >
                      Details
                    </button>
                    <button
                      onClick={() => addToCart(product.id, 1)}
                      disabled={product.stock <= 0}
                      className="py-2.5 px-3 rounded-lg bg-[#0F1619] hover:bg-slate-800 text-white text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-40"
                    >
                      <ShoppingBag className="w-3.5 h-3.5 text-[#65D000]" />
                      <span>Add to Cart</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 4. Simple 3-Step Setup Guide */}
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

      {/* 5. Quick FAQ & Trust Guarantees */}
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
                q: 'Is the 35 cm 2-Blade model exclusive to Findo?',
                a: 'Yes. The compact 35 cm 2-Blade edition is stocked and sold exclusively by Findo, backed by our 1-year warranty and direct WhatsApp setup guidance.',
              },
              {
                q: 'Can I upload my own shop logo or offer text?',
                a: 'Yes. You can upload any logo (PNG/JPG), promotional video (MP4), or animated GIF directly from your smartphone over WiFi.',
              },
              {
                q: 'What payment options are available?',
                a: 'You can pay securely online via Razorpay (GPay, PhonePe, Paytm, Cards, NetBanking) or choose Cash on Delivery (COD) across India.',
              },
              {
                q: 'How long does delivery take?',
                a: 'Orders ship within 24–48 business hours and arrive across India in 3–7 business days with tracking details.',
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
    </div>
  );
};
