import React, { useState } from 'react';
import { useShop } from '../context/ShopContext';
import { MessageCircle, X, Send } from 'lucide-react';

export const WhatsAppButton: React.FC = () => {
  const { settings } = useShop();
  const [isOpen, setIsOpen] = useState(false);
  const [customMsg, setCustomMsg] = useState('');

  const brandName = settings.brandName || 'Findo';
  const cleanPhone = settings.whatsappNumber.replace(/[^0-9]/g, '');

  const openWhatsApp = (text: string) => {
    const url = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
    setIsOpen(false);
  };

  const quickPrompts = [
    `Hi ${brandName}, I want details about the 35 cm 2-Blade LED Hologram Fan.`,
    `Hi ${brandName}, I want details about the 4-Blade 3D Hologram Fan.`,
    `Hi ${brandName}, I need help with my order.`,
  ];

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end">
      {isOpen && (
        <div className="mb-3 w-80 max-w-[calc(100vw-2.5rem)] rounded-2xl p-4 bg-white text-[#0F1619] border border-slate-200 shadow-xl text-left">
          <div className="flex items-center justify-between pb-3 border-b border-slate-200 mb-3">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-[#16A34A] text-white flex items-center justify-center">
                <MessageCircle className="w-4 h-4" />
              </div>
              <div>
                <span className="text-xs font-bold text-[#0F1619] block">
                  {brandName} Support
                </span>
                <span className="text-[11px] text-slate-500">WhatsApp Chat</span>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="w-7 h-7 rounded-lg text-slate-400 hover:text-[#0F1619] flex items-center justify-center cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="space-y-2 mb-3">
            {quickPrompts.map((prompt, idx) => (
              <button
                key={idx}
                onClick={() => openWhatsApp(prompt)}
                className="w-full text-left p-2.5 rounded-lg border border-slate-200 hover:bg-[#F3FAF0] hover:border-[#65D000]/50 text-xs text-slate-700 cursor-pointer"
              >
                {prompt}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2 pt-2 border-t border-slate-200">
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
              className="flex-1 border border-slate-300 rounded-lg px-3 py-2 text-xs text-[#0F1619] focus:outline-none focus:border-[#16A34A]"
            />
            <button
              onClick={() => {
                if (customMsg.trim()) openWhatsApp(customMsg.trim());
                else openWhatsApp(`Hi ${brandName}, I would like to inquire about your products.`);
              }}
              className="w-9 h-9 rounded-lg bg-[#16A34A] hover:bg-[#15803D] text-white flex items-center justify-center cursor-pointer shrink-0"
              aria-label="Send WhatsApp message"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-12 h-12 rounded-full bg-[#16A34A] hover:bg-[#15803D] text-white flex items-center justify-center cursor-pointer shadow-lg"
        aria-label="Chat on WhatsApp"
        title="Chat on WhatsApp"
      >
        <MessageCircle className="w-5 h-5" />
      </button>
    </div>
  );
};
