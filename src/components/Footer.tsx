import React from 'react';
import { useShop } from '../context/ShopContext';
import { Shield, MessageCircle, Mail, MapPin } from 'lucide-react';

export const Footer: React.FC = () => {
  const { settings, navigate } = useShop();
  const brandName = settings.brandName || 'FINDO';

  return (
    <footer className="bg-slate-900 text-slate-300 border-t border-slate-800 pt-14 pb-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-10 border-b border-slate-800 text-left">
          {/* Brand Info */}
          <div className="space-y-3">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-white text-slate-900 flex items-center justify-center font-extrabold text-base">
                {brandName.charAt(0).toUpperCase()}
              </div>
              <span className="font-extrabold text-lg tracking-tight text-white uppercase">
                {brandName}
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
              {settings.tagline || 'Smart 3D Display & LED Hardware'}. Official online store with Razorpay verified payments and Pan-India shipping.
            </p>
            <p className="text-xs text-slate-400 font-medium">
              Domain: <span className="text-white">{settings.domainName || 'findo.in'}</span>
            </p>
          </div>

          {/* Shop Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">Products</h4>
            <ul className="space-y-2 text-xs sm:text-sm text-slate-400">
              <li>
                <button
                  onClick={() => navigate('/products')}
                  className="hover:text-white cursor-pointer text-left"
                >
                  All Products
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigate('/product/fan')}
                  className="hover:text-white cursor-pointer text-left"
                >
                  3D Hologram LED Fan
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigate('/product/spotlight')}
                  className="hover:text-white cursor-pointer text-left"
                >
                  35W LED Spotlight
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigate('/about')}
                  className="hover:text-white cursor-pointer text-left"
                >
                  About {brandName}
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
                  className="hover:text-white cursor-pointer text-left"
                >
                  Privacy Policy
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigate('/terms')}
                  className="hover:text-white cursor-pointer text-left"
                >
                  Terms & Conditions
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigate('/refund-policy')}
                  className="hover:text-white cursor-pointer text-left"
                >
                  Refund & Cancellation
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigate('/shipping-policy')}
                  className="hover:text-white cursor-pointer text-left"
                >
                  Shipping Policy
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigate('/admin')}
                  className="hover:text-white cursor-pointer text-left flex items-center gap-1.5 pt-1 text-slate-300"
                >
                  <Shield className="w-3.5 h-3.5" />
                  <span>Admin Panel</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">Contact Us</h4>
            <ul className="space-y-2.5 text-xs sm:text-sm text-slate-400">
              <li className="flex items-center gap-2">
                <MessageCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>{settings.whatsappNumber}</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-blue-400 shrink-0" />
                <span>{settings.contactEmail}</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                <span>{settings.contactAddress}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            &copy; {new Date().getFullYear()} {brandName}. All rights reserved.
          </div>
          <div>Secured by Razorpay • UPI • Cards • COD</div>
        </div>
      </div>
    </footer>
  );
};
