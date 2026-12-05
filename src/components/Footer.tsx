import React from 'react';
import { useShop } from '../context/ShopContext';
import { MessageCircle, Mail, Phone, AtSign } from 'lucide-react';

export const Footer: React.FC = () => {
  const { settings, navigate } = useShop();
  const brandName = settings.brandName || 'Findo';

  return (
    <footer className="bg-[#0F1619] text-slate-300 border-t border-slate-800 pt-14 pb-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-10 border-b border-slate-800 text-left">
          {/* Brand Info */}
          <div className="space-y-3">
            <div className="inline-block bg-white rounded-xl px-3 py-1.5">
              <img
                src="/logos/findo_logo.png"
                alt={brandName}
                className="h-7 w-auto object-contain"
              />
            </div>
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed pt-1">
              {settings.tagline || '3D Hologram LED Fans & Smart Display Hardware'}. India&apos;s exclusive store for 35 cm 2-Blade Hologram LED Fans.
            </p>
            <p className="text-xs text-slate-400 font-medium">
              Website: <span className="text-[#65D000]">{settings.domainName || 'getfindo.in'}</span>
            </p>
          </div>

          {/* Shop Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">Products</h4>
            <ul className="space-y-2 text-xs sm:text-sm text-slate-400">
              <li>
                <button
                  onClick={() => navigate('/products')}
                  className="hover:text-[#65D000] cursor-pointer text-left"
                >
                  All Products
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigate('/product/fan-35cm')}
                  className="hover:text-[#65D000] cursor-pointer text-left"
                >
                  35 cm 2-Blade Fan (Exclusive)
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigate('/product/fan-42cm-2blade')}
                  className="hover:text-[#65D000] cursor-pointer text-left"
                >
                  42 cm 2-Blade Fan
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigate('/product/fan')}
                  className="hover:text-[#65D000] cursor-pointer text-left"
                >
                  45 cm – 4 Blade Fan
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigate('/product/spotlight')}
                  className="hover:text-[#65D000] cursor-pointer text-left"
                >
                  35W LED Spotlight
                </button>
              </li>
            </ul>
          </div>

          {/* Policies (Razorpay Compliance) */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">Policies</h4>
            <ul className="space-y-2 text-xs sm:text-sm text-slate-400">
              <li>
                <button
                  onClick={() => navigate('/privacy-policy')}
                  className="hover:text-[#65D000] cursor-pointer text-left"
                >
                  Privacy Policy
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigate('/terms')}
                  className="hover:text-[#65D000] cursor-pointer text-left"
                >
                  Terms &amp; Conditions
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigate('/refund-policy')}
                  className="hover:text-[#65D000] cursor-pointer text-left"
                >
                  Refund &amp; Cancellation
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigate('/warranty-policy')}
                  className="hover:text-[#65D000] cursor-pointer text-left"
                >
                  Warranty &amp; Damage Policy
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigate('/shipping-policy')}
                  className="hover:text-[#65D000] cursor-pointer text-left"
                >
                  Shipping Policy
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigate('/orders')}
                  className="hover:text-[#65D000] cursor-pointer text-left"
                >
                  My Orders &amp; Warranty
                </button>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">Contact Us</h4>
            <ul className="space-y-2.5 text-xs sm:text-sm text-slate-400">
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#65D000] shrink-0" />
                <span>Call: {settings.callNumber || '070 2538 7764'}</span>
              </li>
              <li className="flex items-center gap-2">
                <MessageCircle className="w-4 h-4 text-[#65D000] shrink-0" />
                <span>WhatsApp: {settings.whatsappNumber}</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#65D000] shrink-0" />
                <span>{settings.contactEmail}</span>
              </li>
              <li className="flex items-center gap-2">
                <AtSign className="w-4 h-4 text-[#65D000] shrink-0" />
                <span>@{settings.instagramHandle || 'findo.hub'}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            &copy; {new Date().getFullYear()} {brandName} ({settings.domainName || 'getfindo.in'}). All rights reserved.
          </div>
          <div>Secured by Razorpay • UPI • Cards • NetBanking</div>
        </div>
      </div>
    </footer>
  );
};
