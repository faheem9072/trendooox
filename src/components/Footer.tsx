import React from 'react';
import { useShop } from '../context/ShopContext';
import { Shield, MessageCircle, Mail, MapPin } from 'lucide-react';
import { TrendoooxLogo } from './TrendoooxLogo';

export const Footer: React.FC = () => {
  const { settings, navigate } = useShop();

  return (
    <footer className="relative bg-[#17191B] text-[#F3F1EB] border-t border-[#B5A184]/20 pt-20 pb-14 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8 pb-14 border-b border-white/10 text-left">
          
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-4">
            <TrendoooxLogo
              size="md"
              showMotto={true}
              dark={true}
              onClick={() => navigate('/')}
            />
            <p className="editorial-sub text-sm text-[#85898B] max-w-sm leading-relaxed font-normal">
              Modern Electrical, Architectural Lighting and Aerodynamic Systems. Sculpted with luxury titanium finishes, warm ivory minimalism, and precision industrial engineering.
            </p>
            <div className="text-xs text-[#B5A184] tracking-widest uppercase font-mono font-bold pt-1">
              {settings.parentBrand || 'by TRIAQOON DYNASTY'}
            </div>
          </div>

          {/* Navigation Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">Catalogue</h4>
            <ul className="space-y-2.5 text-xs text-[#85898B] font-medium">
              <li>
                <button
                  onClick={() => navigate('/product/fan')}
                  className="hover:text-[#B5A184] transition-colors cursor-pointer text-left"
                >
                  4-Blade X-Form LED Fan
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigate('/product/spotlight')}
                  className="hover:text-[#B5A184] transition-colors cursor-pointer text-left"
                >
                  35W LED Projection Spotlight
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigate('/products')}
                  className="hover:text-[#B5A184] transition-colors cursor-pointer text-left"
                >
                  Hardware Catalogue
                </button>
              </li>
            </ul>
          </div>

          {/* Company Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">Architecture</h4>
            <ul className="space-y-2.5 text-xs text-[#85898B] font-medium">
              <li>
                <button
                  onClick={() => navigate('/about')}
                  className="hover:text-[#B5A184] transition-colors cursor-pointer text-left"
                >
                  About Triaqoon Dynasty
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigate('/contact')}
                  className="hover:text-[#B5A184] transition-colors cursor-pointer text-left"
                >
                  Concierge & Clearances
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigate('/admin')}
                  className="hover:text-[#B5A184] transition-colors cursor-pointer text-left flex items-center gap-1.5"
                >
                  <Shield className="w-3.5 h-3.5 text-[#B5A184]" />
                  <span>Admin Dashboard</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">Direct Connect</h4>
            <ul className="space-y-2.5 text-xs text-[#85898B] font-medium">
              <li className="flex items-center gap-2">
                <MessageCircle className="w-3.5 h-3.5 text-[#B5A184] flex-shrink-0" />
                <span>{settings.whatsappNumber}</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-[#B5A184] flex-shrink-0" />
                <span>{settings.contactEmail}</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#B5A184] flex-shrink-0 mt-0.5" />
                <span>{settings.contactAddress}</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#85898B] font-medium">
          <div>
            © {new Date().getFullYear()} {settings.brandName || 'TRENDOOOX'} ({settings.parentBrand}). All rights reserved. Enjoy The Trend.
          </div>
          <div className="flex items-center gap-4">
            <span className="text-[#B5A184]">Warm Ivory & Titanium Architecture</span>
            <span>•</span>
            <span>Strictly 2 Physical Products</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
