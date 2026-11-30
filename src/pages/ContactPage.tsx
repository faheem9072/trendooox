import React, { useState } from 'react';
import { useShop } from '../context/ShopContext';
import { MessageCircle, Mail, MapPin, Send, CheckCircle2, Clock } from 'lucide-react';

export const ContactPage: React.FC = () => {
  const { settings } = useShop();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    inquiryType: 'Fan Information',
    message: '',
  });
  const [sent, setSent] = useState(false);

  const cleanPhone = settings.whatsappNumber.replace(/[^0-9]/g, '');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  const handleDirectWhatsApp = () => {
    const text = `Hello TRENDOOOX Concierge, I am contacting you regarding ${formData.inquiryType} (Enjoy The Trend). My name is ${formData.name || 'a customer'}.`;
    window.open(`https://wa.me/${cleanPhone}?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <div className="min-h-screen pt-36 pb-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-left bg-[#F3F1EB]">
      <div className="max-w-2xl mb-14">
        <div className="lux-tag mb-4">
          <span>SPECIALIST SUPPORT</span>
        </div>
        <h1 className="editorial-title text-4xl sm:text-6xl text-[#17191B] tracking-tight mb-4">
          Contact Concierge
        </h1>
        <p className="editorial-sub text-base text-[#85898B] leading-relaxed font-normal">
          Speak with our technical specialists at Triaqoon Dynasty for custom installation clearances, architectural layouts, or order tracking.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        
        {/* Contact Info */}
        <div className="lg:col-span-5 space-y-4">
          <div className="p-8 rounded-[32px] lux-card-light space-y-6">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#B5A184]">
              Direct Contact Channels
            </h3>
            
            <div className="flex items-start gap-4 pt-2">
              <div className="w-11 h-11 rounded-2xl bg-[#17191B] text-[#B5A184] flex items-center justify-center flex-shrink-0 shadow-sm">
                <MessageCircle className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[11px] text-[#85898B] font-semibold block">WhatsApp Concierge</span>
                <span className="text-sm font-bold text-[#17191B] font-mono">{settings.whatsappNumber}</span>
                <button
                  type="button"
                  onClick={handleDirectWhatsApp}
                  className="text-xs text-[#B5A184] hover:underline block mt-1 font-semibold cursor-pointer"
                >
                  Start Instant WhatsApp Chat →
                </button>
              </div>
            </div>

            <div className="flex items-start gap-4 pt-4 border-t border-[#17191B]/08">
              <div className="w-11 h-11 rounded-2xl bg-[#17191B] text-[#B5A184] flex items-center justify-center flex-shrink-0 shadow-sm">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[11px] text-[#85898B] font-semibold block">Support Email</span>
                <span className="text-sm font-bold text-[#17191B]">{settings.contactEmail}</span>
              </div>
            </div>

            <div className="flex items-start gap-4 pt-4 border-t border-[#17191B]/08">
              <div className="w-11 h-11 rounded-2xl bg-[#17191B] text-[#B5A184] flex items-center justify-center flex-shrink-0 shadow-sm">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[11px] text-[#85898B] font-semibold block">Headquarters</span>
                <span className="text-xs text-[#17191B] font-medium leading-relaxed">{settings.contactAddress}</span>
              </div>
            </div>

            <div className="flex items-start gap-4 pt-4 border-t border-[#17191B]/08">
              <div className="w-11 h-11 rounded-2xl bg-[#17191B] text-[#B5A184] flex items-center justify-center flex-shrink-0 shadow-sm">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[11px] text-[#85898B] font-semibold block">Concierge Hours</span>
                <span className="text-xs text-[#17191B] font-medium">Monday – Saturday: 09:00 AM – 08:00 PM IST</span>
              </div>
            </div>
          </div>
        </div>

        {/* Form */}
        <div className="lg:col-span-7">
          <div className="p-8 sm:p-10 rounded-[32px] lux-card-light">
            {sent ? (
              <div className="py-12 flex flex-col items-center text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-[#B5A184]/20 border border-[#B5A184] text-[#17191B] flex items-center justify-center">
                  <CheckCircle2 className="w-8 h-8 text-[#B5A184]" />
                </div>
                <h3 className="editorial-title text-2xl text-[#17191B]">Inquiry Received</h3>
                <p className="text-xs text-[#85898B] max-w-sm">
                  Our technical concierge at Triaqoon Dynasty will review your inquiry and respond within 24 business hours.
                </p>
                <button
                  onClick={() => setSent(false)}
                  className="mt-4 px-6 py-2.5 rounded-full border border-[#17191B]/20 text-xs font-bold text-[#17191B] hover:bg-black/05"
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <h3 className="editorial-title text-xl text-[#17191B] mb-2">Submit Technical Inquiry</h3>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-[10.5px] uppercase font-mono font-bold tracking-wider text-[#85898B] block mb-1.5">
                      Full Name
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Jane Doe"
                      className="w-full px-4 py-3 rounded-2xl bg-white/80 border border-[#17191B]/12 text-sm text-[#17191B] placeholder-[#85898B]/50 focus:outline-none focus:border-[#B5A184]"
                    />
                  </div>
                  <div>
                    <label className="text-[10.5px] uppercase font-mono font-bold tracking-wider text-[#85898B] block mb-1.5">
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="jane@architecture.com"
                      className="w-full px-4 py-3 rounded-2xl bg-white/80 border border-[#17191B]/12 text-sm text-[#17191B] placeholder-[#85898B]/50 focus:outline-none focus:border-[#B5A184]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-[10.5px] uppercase font-mono font-bold tracking-wider text-[#85898B] block mb-1.5">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+91 90000 00000"
                      className="w-full px-4 py-3 rounded-2xl bg-white/80 border border-[#17191B]/12 text-sm text-[#17191B] placeholder-[#85898B]/50 focus:outline-none focus:border-[#B5A184]"
                    />
                  </div>
                  <div>
                    <label className="text-[10.5px] uppercase font-mono font-bold tracking-wider text-[#85898B] block mb-1.5">
                      Product Subject
                    </label>
                    <select
                      value={formData.inquiryType}
                      onChange={(e) => setFormData({ ...formData, inquiryType: e.target.value })}
                      className="w-full px-4 py-3 rounded-2xl bg-white/80 border border-[#17191B]/12 text-sm text-[#17191B] focus:outline-none focus:border-[#B5A184]"
                    >
                      <option>4-Blade X-Form LED Fan</option>
                      <option>35W Projection Spotlight</option>
                      <option>Architectural Volume Order</option>
                      <option>General Support</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="text-[10.5px] uppercase font-mono font-bold tracking-wider text-[#85898B] block mb-1.5">
                    Project Details / Inquiry
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Describe your space, ceiling height, or hardware requirement..."
                    className="w-full px-4 py-3 rounded-2xl bg-white/80 border border-[#17191B]/12 text-sm text-[#17191B] placeholder-[#85898B]/50 focus:outline-none focus:border-[#B5A184]"
                  />
                </div>

                <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <button
                    type="submit"
                    className="w-full sm:w-auto px-8 py-4 rounded-full bg-[#17191B] text-white hover:bg-[#2A2E33] font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer transition-colors shadow-sm"
                  >
                    <Send className="w-3.5 h-3.5 text-[#B5A184]" />
                    <span>Submit Inquiry</span>
                  </button>
                  <span className="text-[11px] text-[#85898B]">
                    Protected by Triaqoon Dynasty Concierge Privacy
                  </span>
                </div>
              </form>
            )}
          </div>
        </div>

      </div>
    </div>
  );
};
