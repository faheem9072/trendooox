import React from 'react';
import { useShop } from '../../context/ShopContext';
import { Check, MessageCircle, ShieldCheck, Truck, Zap } from 'lucide-react';

interface FanModel {
  id: string;
  name: string;
  sizeCm: number;
  price: number;
  originalPrice: number;
  popular?: boolean;
  specs: string[];
}

const FAN_MODELS: FanModel[] = [
  {
    id: 'fan-30',
    name: 'trendooox Holo Fan 30 cm',
    sizeCm: 30,
    price: 6999,
    originalPrice: 8999,
    specs: [
      '30 cm display diameter',
      '256 ultra-bright micro LEDs',
      'WiFi phone upload + App',
      'Table stand & wall bracket included',
    ],
  },
  {
    id: 'fan-42',
    name: 'trendooox Holo Fan 42 cm',
    sizeCm: 42,
    price: 9999,
    originalPrice: 12999,
    popular: true,
    specs: [
      '42 cm display diameter',
      '510 high-density LEDs',
      '1080p high-speed POV motor',
      'Most popular for shops & reception',
    ],
  },
  {
    id: 'fan-56',
    name: 'trendooox Holo Fan 56 cm',
    sizeCm: 56,
    price: 14999,
    originalPrice: 18999,
    specs: [
      '56 cm giant architectural diameter',
      '672 high-lumen RGB diodes',
      'Full cloud scheduling & sync',
      'Commercial grade 24/7 durability',
    ],
  },
];

export const PrototypeShopSection: React.FC = () => {
  const { addToCart, setCartOpen, settings } = useShop();

  const handleAddToCart = (_model: FanModel) => {
    // Add default fan item to cart context
    addToCart('fan', 1);
    setCartOpen(true);
  };

  const handleWhatsAppOrder = (model: FanModel) => {
    const phone = settings.whatsappNumber || '91XXXXXXXXXX';
    const msg = `Hi Triqooon Dynasty, I want to order the ${model.name} (₹${model.price.toLocaleString('en-IN')}). Please provide order & delivery details!`;
    window.open(`https://wa.me/${phone}?text=${encodeURIComponent(msg)}`, '_blank');
  };

  return (
    <section id="shop" className="relative z-20 bg-[#04050c] text-[#e9f0ff] py-24 px-[6vw] border-t border-white/10">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-950/40 border border-[#4cc9ff]/30 text-xs font-semibold text-[#4cc9ff] tracking-widest uppercase mb-4 backdrop-blur-md">
            <Zap className="w-3.5 h-3.5" />
            Official Pricing & Hardware
          </div>
          <h2 className="text-3xl md:text-5xl font-black tracking-tight text-[#e9f0ff] mb-4">
            Choose your size
          </h2>
          <p className="text-[#a9b6d6] text-base md:text-lg max-w-xl mx-auto">
            Engineered by Triqooon Dynasty for retail showrooms, restaurants, exhibition stalls, and premium living spaces.
          </p>
        </div>

        {/* Product Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {FAN_MODELS.map((model) => (
            <div
              key={model.id}
              className={`relative rounded-3xl p-7 transition-all duration-300 backdrop-blur-xl flex flex-col justify-between ${
                model.popular
                  ? 'bg-gradient-to-b from-white/[0.09] to-white/[0.04] border-2 border-[#4cc9ff] shadow-[0_0_35px_rgba(76,201,255,0.25)]'
                  : 'bg-white/[0.05] border border-white/10 hover:border-white/25 shadow-lg'
              }`}
            >
              {model.popular && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-[#4cc9ff] to-[#b86bff] text-[11px] font-black uppercase tracking-widest text-[#04050c] shadow-md">
                  Most Popular
                </div>
              )}

              <div>
                {/* Spinning Blade Hologram Animation Thumbnail */}
                <div className="proto-thumb mb-6" />

                <h3 className="text-xl font-bold text-[#e9f0ff] mb-2">{model.name}</h3>

                <div className="flex items-baseline gap-2 mb-6">
                  <span className="text-3xl font-black text-[#4cc9ff]">
                    ₹{model.price.toLocaleString('en-IN')}
                  </span>
                  <span className="text-sm line-through text-[#7d8bb0]">
                    ₹{model.originalPrice.toLocaleString('en-IN')}
                  </span>
                  <span className="text-xs font-bold text-[#25d366] bg-[#25d366]/10 px-2 py-0.5 rounded-full ml-auto">
                    Save ₹{(model.originalPrice - model.price).toLocaleString('en-IN')}
                  </span>
                </div>

                <div className="space-y-2.5 mb-8 border-t border-white/10 pt-4 text-sm text-[#cfe0ff]">
                  {model.specs.map((spec, i) => (
                    <div key={i} className="flex items-center gap-2.5">
                      <Check className="w-4 h-4 text-[#4cc9ff] shrink-0" />
                      <span>{spec}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-3">
                <button
                  onClick={() => handleAddToCart(model)}
                  className="w-full py-3.5 px-6 rounded-full font-bold text-sm tracking-wide text-[#04050c] bg-gradient-to-r from-[#4cc9ff] to-[#b86bff] hover:opacity-95 active:scale-98 transition-all shadow-[0_0_20px_rgba(76,201,255,0.35)] cursor-pointer"
                >
                  Add to cart
                </button>
                <button
                  onClick={() => handleWhatsAppOrder(model)}
                  className="w-full py-3 px-6 rounded-full font-semibold text-xs tracking-wide text-[#25d366] border border-[#25d366]/40 hover:bg-[#25d366]/10 active:scale-98 transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4" />
                  Fast Order via WhatsApp
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Confidence Assurance Badges */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-16 pt-12 border-t border-white/10 text-center">
          <div className="flex flex-col items-center">
            <Truck className="w-6 h-6 text-[#4cc9ff] mb-2" />
            <h4 className="text-sm font-bold text-[#e9f0ff]">Free All-India Shipping</h4>
            <p className="text-xs text-[#7d8bb0] mt-1">Dispatched within 24 hours with tracking</p>
          </div>
          <div className="flex flex-col items-center">
            <ShieldCheck className="w-6 h-6 text-[#b86bff] mb-2" />
            <h4 className="text-sm font-bold text-[#e9f0ff]">1-Year Official Warranty</h4>
            <p className="text-xs text-[#7d8bb0] mt-1">Direct replacement support by Triqooon Dynasty</p>
          </div>
          <div className="flex flex-col items-center">
            <MessageCircle className="w-6 h-6 text-[#25d366] mb-2" />
            <h4 className="text-sm font-bold text-[#e9f0ff]">Setup & Video Assistance</h4>
            <p className="text-xs text-[#7d8bb0] mt-1">Free 3D video formatting app + 200 ready animations</p>
          </div>
        </div>
      </div>
    </section>
  );
};
