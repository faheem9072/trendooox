import React from 'react';
import { useShop } from '../context/ShopContext';
import { ShoppingBag, ArrowRight, ShieldCheck, Truck, CreditCard, MessageCircle, Check } from 'lucide-react';

export const HomePage: React.FC = () => {
  const { products, addToCart, navigate, settings } = useShop();

  const activeProducts = products.filter((p) => p.isActive);
  const featuredProduct = activeProducts[0] || products[0];
  const brandName = settings.brandName || 'FINDO';
  const cleanPhone = settings.whatsappNumber.replace(/[^0-9]/g, '');

  return (
    <div className="w-full bg-white text-slate-900">
      {/* 1. Simple Hero Section */}
      <section className="bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <div className="space-y-6 text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-xs font-semibold text-blue-700">
                <span>{brandName} Official Store</span>
              </div>

              <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 leading-tight">
                {settings.heroHeadline || '3D Hologram LED Fan & Smart Lighting'}
              </h1>

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-xl">
                {settings.heroSubtext}
              </p>

              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <button
                  onClick={() => navigate('/products')}
                  className="px-6 py-3.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white font-semibold text-sm flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Shop Now</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <a
                  href={`https://wa.me/${cleanPhone}?text=${encodeURIComponent(`Hi ${brandName}, I want to know more about your LED Hologram Fan.`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3.5 rounded-lg bg-white border border-slate-300 hover:bg-slate-50 text-slate-800 font-semibold text-sm flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-4 h-4 text-emerald-600" />
                  <span>Order on WhatsApp</span>
                </a>
              </div>

              <div className="grid grid-cols-3 gap-4 pt-4 border-t border-slate-200 text-xs text-slate-600">
                <div className="flex items-center gap-1.5">
                  <CreditCard className="w-4 h-4 text-blue-600 shrink-0" />
                  <span>Razorpay & UPI</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Truck className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Free Shipping</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-slate-700 shrink-0" />
                  <span>1-Year Warranty</span>
                </div>
              </div>
            </div>

            {/* Clean Static Product Image */}
            {featuredProduct && (
              <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-10 flex items-center justify-center">
                <img
                  src={featuredProduct.images[0]}
                  alt={featuredProduct.name}
                  className="w-full max-w-md aspect-square object-contain"
                />
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 2. Products Section */}
      <section className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 text-left">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              Our Products
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Ready-to-ship commercial & architectural hardware from {brandName}.
            </p>
          </div>
          <button
            onClick={() => navigate('/products')}
            className="text-sm font-semibold text-blue-600 hover:underline flex items-center gap-1 cursor-pointer self-start sm:self-auto"
          >
            <span>View all products</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {activeProducts.map((product) => (
            <div
              key={product.id}
              className="rounded-2xl bg-white border border-slate-200 p-5 sm:p-7 flex flex-col justify-between text-left"
            >
              <div>
                <div
                  onClick={() => navigate(`/product/${product.id}`)}
                  className="w-full aspect-[4/3] rounded-xl bg-slate-50 border border-slate-100 p-6 mb-5 flex items-center justify-center cursor-pointer"
                >
                  <img
                    src={product.images[0]}
                    alt={product.name}
                    className="w-full h-full object-contain"
                  />
                </div>

                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-xs font-semibold text-blue-600">
                    {product.power || 'LED Hardware'}
                  </span>
                  <span
                    className={`text-xs font-semibold px-2.5 py-0.5 rounded-full ${
                      product.stock > 0
                        ? 'bg-emerald-50 text-emerald-700'
                        : 'bg-slate-100 text-slate-500'
                    }`}
                  >
                    {product.stock > 0 ? `In Stock (${product.stock})` : 'Out of Stock'}
                  </span>
                </div>

                <h3
                  onClick={() => navigate(`/product/${product.id}`)}
                  className="text-lg sm:text-xl font-bold text-slate-900 mb-2 cursor-pointer hover:text-blue-600"
                >
                  {product.name}
                </h3>

                <p className="text-xs sm:text-sm text-slate-600 mb-4 leading-relaxed">
                  {product.shortDescription}
                </p>

                <ul className="space-y-1.5 mb-6 text-xs text-slate-700">
                  {product.highlights.slice(0, 3).map((item, idx) => (
                    <li key={idx} className="flex items-center gap-2">
                      <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-2xl font-extrabold text-slate-900">
                      ₹{product.price.toLocaleString('en-IN')}
                    </span>
                    {product.originalPrice && product.originalPrice > product.price && (
                      <span className="text-sm text-slate-400 line-through">
                        ₹{product.originalPrice.toLocaleString('en-IN')}
                      </span>
                    )}
                  </div>
                  <span className="text-[11px] text-slate-500">Inclusive of all taxes</span>
                </div>

                <div className="flex items-center gap-2.5">
                  <button
                    onClick={() => navigate(`/product/${product.id}`)}
                    className="flex-1 sm:flex-initial px-4 py-2.5 rounded-lg border border-slate-300 hover:bg-slate-50 text-xs font-semibold text-slate-800 cursor-pointer"
                  >
                    Details
                  </button>
                  <button
                    onClick={() => addToCart(product.id, 1)}
                    disabled={product.stock <= 0}
                    className="flex-1 sm:flex-initial px-5 py-2.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-40"
                  >
                    <ShoppingBag className="w-3.5 h-3.5" />
                    <span>Add to Cart</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Simple Trust / Benefits Section */}
      <section className="bg-slate-50 border-t border-slate-200 py-14 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
          <div className="p-6 rounded-xl bg-white border border-slate-200">
            <CreditCard className="w-6 h-6 text-blue-600 mb-3" />
            <h3 className="text-base font-bold text-slate-900 mb-1">
              Razorpay Verified Payments
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Pay safely using UPI (GPay, PhonePe, Paytm), Debit/Credit Cards, NetBanking, or Cash on Delivery.
            </p>
          </div>
          <div className="p-6 rounded-xl bg-white border border-slate-200">
            <Truck className="w-6 h-6 text-emerald-600 mb-3" />
            <h3 className="text-base font-bold text-slate-900 mb-1">
              Fast Pan-India Delivery
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Orders are packed safely and dispatched within 24–48 hours with tracking across India.
            </p>
          </div>
          <div className="p-6 rounded-xl bg-white border border-slate-200">
            <ShieldCheck className="w-6 h-6 text-slate-900 mb-3" />
            <h3 className="text-base font-bold text-slate-900 mb-1">
              Direct Setup & Warranty
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Includes 1-year warranty and direct WhatsApp assistance for WiFi setup and logo uploads.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};
