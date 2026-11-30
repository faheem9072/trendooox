import React, { useState } from 'react';
import { useShop } from '../context/ShopContext';
import { MessageCircle, X, Send } from 'lucide-react';

export const WhatsAppButton: React.FC = () => {
  const { settings } = useShop();
  const [isOpen, setIsOpen] = useState(false);
  const [customMsg, setCustomMsg] = useState('');

  const cleanPhone = settings.whatsappNumber.replace(/[^0-9]/g, '');

  const openWhatsApp = (text: string) => {
    const encoded = encodeURIComponent(text);
    const url = `https://wa.me/${cleanPhone}?text=${encoded}`;
    window.open(url, '_blank');
    setIsOpen(false);
  };

  const quickPrompts = [
    'Hello TRENDOOOX team, I would like to inquire about the 4-Blade X-Design LED Ceiling Fan.',
    'Hello, I would like details regarding the TRENDOOOX 35W LED Spotlight mounting and beam throw.',
    'Hi, I would like assistance with an architectural lighting order from TRENDOOOX (Enjoy The Trend).',
  ];

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end">
      {/* Quick Chat Popup */}
      {isOpen && (
        <div className="mb-3 w-80 sm:w-96 rounded-[28px] p-6 bg-[#17191B] text-[#F3F1EB] border border-[#B5A184]/30 shadow-2xl animate-fadeIn text-left">
          <div className="flex items-center justify-between pb-3 border-b border-white/10 mb-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-[#B5A184] text-[#17191B] flex items-center justify-center font-bold">
                <MessageCircle className="w-5 h-5" />
              </div>
              <div className="flex flex-col">
                <span className="text-xs font-bold text-white tracking-wide">
                  TRENDOOOX Concierge
                </span>
                <span className="text-[10px] text-[#B5A184] flex items-center gap-1 font-semibold">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#B5A184]" />
                  Enjoy The Trend • Concierge
                </span>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="w-8 h-8 rounded-full border border-white/10 hover:border-[#B5A184] text-[#85898B] hover:text-white flex items-center justify-center cursor-pointer transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="space-y-2 mb-4">
            <p className="text-xs text-[#85898B] font-medium">
              Select a quick prompt or type directly to our engineering desk:
            </p>
            {quickPrompts.map((prompt, idx) => (
              <button
                key={idx}
                onClick={() => openWhatsApp(prompt)}
                className="w-full text-left p-3 rounded-xl border border-white/08 hover:border-[#B5A184]/40 bg-white/05 text-xs text-white hover:text-[#B5A184] transition-all cursor-pointer font-medium"
              >
                {prompt}
              </button>
            ))}
          </div>

          {/* Custom Message input */}
          <div className="flex items-center gap-2 pt-2 border-t border-white/10">
            <input
              type="text"
              placeholder="Type your message..."
              value={customMsg}
              onChange={(e) => setCustomMsg(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && customMsg.trim()) {
                  openWhatsApp(customMsg.trim());
                }
              }}
              className="flex-1 bg-white/08 border border-white/12 rounded-xl px-3.5 py-2 text-xs text-white placeholder-[#85898B] focus:outline-none focus:border-[#B5A184]"
            />
            <button
              onClick={() => {
                if (customMsg.trim()) openWhatsApp(customMsg.trim());
                else openWhatsApp('Hello TRENDOOOX team, I would like to inquire about your products (Enjoy The Trend).');
              }}
              className="w-9 h-9 rounded-xl bg-[#B5A184] text-[#17191B] hover:bg-[#C5B398] flex items-center justify-center cursor-pointer flex-shrink-0 transition-colors"
              aria-label="Send WhatsApp message"
            >
              <Send className="w-4 h-4 text-[#17191B]" />
            </button>
          </div>
        </div>
      )}

      {/* Floating Action Trigger Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="group relative w-12 h-12 rounded-full bg-[#17191B] text-[#B5A184] border border-[#B5A184]/40 flex items-center justify-center cursor-pointer active:scale-95 shadow-xl hover:bg-[#25282B] transition-all"
        aria-label="Contact on WhatsApp"
        title="Chat on WhatsApp"
      >
        <span className="absolute -top-0.5 -right-0.5 flex h-2.5 w-2.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#B5A184] opacity-75" />
          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#B5A184]" />
        </span>
        <MessageCircle className="w-5 h-5 transition-transform group-hover:scale-110" />
      </button>
    </div>
  );
};
