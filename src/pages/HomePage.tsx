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
} from 'lucide-react';

export const HomePage: React.FC = () => {
  const { products, addToCart, navigate, settings } = useShop();

  const activeProducts = products.filter((p) => p.isActive);
  const brandName = settings.brandName || 'Findo';
  const cleanPhone = settings.whatsappNumber.replace(/[^0-9]/g, '');

  const fan35 = products.find((p) => p.id === 'fan-35cm') || activeProducts[0];
  const fan4Blade = products.find((p) => p.id === 'fan') || activeProducts[1] || activeProducts[0];

  return (
    <div className="w-full bg-white text-[#0F1619]">
      {/* 1. Clean Brand Hero Section */}
      <section className="bg-gradient-to-b from-[#F5FAF3] to-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-5 text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E8F8DC] border border-[#65D000]/40 text-xs font-bold text-[#15803D]">
                <span className="w-2 h-2 rounded-full bg-[#65D000]" />
                <span>{brandName} Official Store • Pan-India Shipping</span>
              </div>

              <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#0F1619] leading-[1.12]">
                {settings.heroHeadline || 'Make Your Brand Stand Out with 3D Hologram Displays.'}
              </h1>

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-xl">
                {settings.heroSubtext}
              </p>

              <div className="flex flex-col sm:flex-row gap-3 pt-1">
                <button
                  onClick={() => navigate('/products')}
                  className="px-6 py-3.5 rounded-lg bg-[#0F1619] hover:bg-slate-800 text-white font-semibold text-sm flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Shop Hologram Fans</span>
                  <ArrowRight className="w-4 h-4 text-[#65D000]" />
                </button>
                <a
                  href={`https://wa.me/${cleanPhone}?text=${encodeURIComponent(
                    `Hi ${brandName}, I want details about your 35 cm & 4-Blade 3D Hologram LED Fans.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3.5 rounded-lg bg-white border border-slate-300 hover:border-[#16A34A] text-[#0F1619] font-semibold text-sm flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-4 h-4 text-[#16A34A]" />
                  <span>Order on WhatsApp</span>
                </a>
              </div>

              <div className="grid grid-cols-3 gap-3 pt-5 border-t border-slate-200 text-xs text-slate-700 font-medium">
                <div className="flex items-center gap-1.5">
                  <CreditCard className="w-4 h-4 text-[#16A34A] shrink-0" />
                  <span>Razorpay &amp; UPI</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Truck className="w-4 h-4 text-[#16A34A] shrink-0" />
                  <span>Free Delivery</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-[#16A34A] shrink-0" />
                  <span>1-Year Warranty</span>
                </div>
              </div>
            </div>

            {/* Clean Dual Showcase Cards (35cm 2-Blade + 4-Blade) */}
            <div className="lg:col-span-6 grid grid-cols-2 gap-4">
              {fan35 && (
                <div
                  onClick={() => navigate(`/product/${fan35.id}`)}
                  className="bg-white border border-slate-200 hover:border-[#65D000] rounded-2xl p-4 sm:p-5 flex flex-col justify-between cursor-pointer text-left"
                >
                  <span className="inline-block w-fit text-[10px] sm:text-xs font-bold px-2.5 py-0.5 rounded-full bg-[#F3FAF0] text-[#15803D] border border-[#65D000]/30 mb-3">
                    35 cm • 2-Blade
                  </span>
                  <div className="w-full aspect-square bg-slate-50 rounded-xl p-3 flex items-center justify-center mb-3">
                    <img
                      src={fan35.images[0]}
                      alt={fan35.name}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div>
                    <h3 className="text-xs sm:text-sm font-bold text-[#0F1619] line-clamp-1">
                      35 cm 2-Blade Fan
                    </h3>
                    <span className="text-sm sm:text-base font-extrabold text-[#15803D]">
                      ₹{fan35.price.toLocaleString('en-IN')}
                    </span>
                  </div>
                </div>
              )}

              {fan4Blade && (
                <div
                  onClick={() => navigate(`/product/${fan4Blade.id}`)}
                  className="bg-white border border-slate-200 hover:border-[#65D000] rounded-2xl p-4 sm:p-5 flex flex-col justify-between cursor-pointer text-left"
                >
                  <span className="inline-block w-fit text-[10px] sm:text-xs font-bold px-2.5 py-0.5 rounded-full bg-[#0F1619] text-[#65D000] mb-3">
                    Pro • 4-Blade
                  </span>
                  <div className="w-full aspect-square bg-slate-50 rounded-xl p-3 flex items-center justify-center mb-3">
                    <img
                      src={fan4Blade.images[0]}
                      alt={fan4Blade.name}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div>
                    <h3 className="text-xs sm:text-sm font-bold text-[#0F1619] line-clamp-1">
                      4-Blade Hologram Fan
                    </h3>
                    <span className="text-sm sm:text-base font-extrabold text-[#15803D]">
                      ₹{fan4Blade.price.toLocaleString('en-IN')}
                    </span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 2. All Products Grid */}
      <section className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 text-left">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#16A34A]">
              Findo Storefront
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F1619] mt-1">
              Our Products
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Ready-to-ship 3D hologram LED fans and commercial spotlights across India.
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
          {activeProducts.map((product) => (
            <div
              key={product.id}
              className="rounded-2xl bg-white border border-slate-200 hover:border-[#65D000]/70 p-5 sm:p-6 flex flex-col justify-between text-left"
            >
              <div>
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

                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-[#F3FAF0] text-[#15803D] border border-[#65D000]/30">
                    {product.power || 'LED Hardware'}
                  </span>
                  <span
                    className={`text-xs font-semibold ${
                      product.stock > 0 ? 'text-[#16A34A]' : 'text-slate-500'
                    }`}
                  >
                    {product.stock > 0 ? `In Stock (${product.stock})` : 'Out of Stock'}
                  </span>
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
          ))}
        </div>
      </section>

      {/* 3. Simple 3-Step Setup Guide */}
      <section className="bg-[#0F1619] text-white py-14 sm:py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-xl mb-10 text-left">
            <span className="text-xs font-bold uppercase tracking-wider text-[#65D000]">
              Plug &amp; Display
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
              Ready in 3 Simple Steps
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
            <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
              <div className="w-10 h-10 rounded-xl bg-[#65D000]/15 text-[#65D000] flex items-center justify-center mb-4">
                <Wrench className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-white mb-1">1. Easy Wall Mount</h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Fix the metal bracket onto any shop wall, counter stand, or pillar using standard screws.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
              <div className="w-10 h-10 rounded-xl bg-[#65D000]/15 text-[#65D000] flex items-center justify-center mb-4">
                <Wifi className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-white mb-1">2. Connect Phone WiFi</h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Power on your Findo fan and connect directly via the built-in WiFi hotspot on iOS or Android.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
              <div className="w-10 h-10 rounded-xl bg-[#65D000]/15 text-[#65D000] flex items-center justify-center mb-4">
                <Upload className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-white mb-1">3. Upload Logo or Video</h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Upload your brand logo, price offer, or 3D animation clip in seconds.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Trust & Payment Strip */}
      <section className="bg-slate-50 border-t border-slate-200 py-14 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
          <div className="p-6 rounded-xl bg-white border border-slate-200">
            <CreditCard className="w-6 h-6 text-[#16A34A] mb-3" />
            <h3 className="text-base font-bold text-[#0F1619] mb-1">
              Razorpay Verified Checkout
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Pay safely with UPI (GPay, PhonePe, Paytm), Credit/Debit Cards, NetBanking, or Cash on Delivery.
            </p>
          </div>
          <div className="p-6 rounded-xl bg-white border border-slate-200">
            <Truck className="w-6 h-6 text-[#16A34A] mb-3" />
            <h3 className="text-base font-bold text-[#0F1619] mb-1">
              Pan-India Doorstep Delivery
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Dispatched within 24–48 hours in protective foam packaging with courier tracking.
            </p>
          </div>
          <div className="p-6 rounded-xl bg-white border border-slate-200">
            <ShieldCheck className="w-6 h-6 text-[#16A34A] mb-3" />
            <h3 className="text-base font-bold text-[#0F1619] mb-1">
              1-Year Warranty &amp; Support
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Includes 1-year official warranty and dedicated WhatsApp technical support.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};
