import React, { useState } from 'react';
import { useShop } from '../context/ShopContext';
import { MessageCircle, Mail, MapPin, Send, CheckCircle2, Clock } from 'lucide-react';

export const ContactPage: React.FC = () => {
  const { settings } = useShop();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    inquiryType: 'Order / Product Support',
    message: '',
  });
  const [sent, setSent] = useState(false);

  const brandName = settings.brandName || 'FINDO';
  const cleanPhone = settings.whatsappNumber.replace(/[^0-9]/g, '');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  const handleDirectWhatsApp = () => {
    const text = `Hello ${brandName} Support, I am contacting regarding ${formData.inquiryType}. Name: ${formData.name || 'Customer'}.`;
    window.open(`https://wa.me/${cleanPhone}?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <div className="min-h-screen py-14 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto text-left bg-white">
      <div className="max-w-2xl mb-12">
        <span className="text-xs font-bold uppercase tracking-wider text-[#16A34A]">
          Customer Support
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0F1619] mt-1 mb-3">
          Contact {brandName}
        </h1>
        <p className="text-sm sm:text-base text-slate-600">
          Reach our support team for product details, bulk quotes, order status, or payment questions.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Contact Details */}
        <div className="lg:col-span-5">
          <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-5">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900">
              Official Business Details
            </h3>

            <div className="flex items-start gap-3">
              <MessageCircle className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
              <div>
                <span className="text-xs text-slate-500 block">Phone / WhatsApp</span>
                <span className="text-sm font-bold text-slate-900">{settings.whatsappNumber}</span>
                <button
                  type="button"
                  onClick={handleDirectWhatsApp}
                  className="text-xs text-blue-600 hover:underline block mt-1 font-semibold cursor-pointer"
                >
                  Chat on WhatsApp &rarr;
                </button>
              </div>
            </div>

            <div className="flex items-start gap-3 pt-4 border-t border-slate-200">
              <Mail className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
              <div>
                <span className="text-xs text-slate-500 block">Email</span>
                <span className="text-sm font-bold text-slate-900">{settings.contactEmail}</span>
              </div>
            </div>

            <div className="flex items-start gap-3 pt-4 border-t border-slate-200">
              <MapPin className="w-5 h-5 text-slate-700 shrink-0 mt-0.5" />
              <div>
                <span className="text-xs text-slate-500 block">Address</span>
                <span className="text-xs sm:text-sm text-slate-800 leading-relaxed">
                  {settings.contactAddress}
                </span>
              </div>
            </div>

            <div className="flex items-start gap-3 pt-4 border-t border-slate-200">
              <Clock className="w-5 h-5 text-slate-700 shrink-0 mt-0.5" />
              <div>
                <span className="text-xs text-slate-500 block">Support Hours</span>
                <span className="text-xs sm:text-sm text-slate-800">
                  {settings.supportHours || 'Mon – Sat: 9:30 AM – 7:30 PM IST'}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="lg:col-span-7">
          <div className="p-6 sm:p-8 rounded-2xl bg-white border border-slate-200">
            {sent ? (
              <div className="py-10 flex flex-col items-center text-center space-y-3">
                <CheckCircle2 className="w-10 h-10 text-emerald-600" />
                <h3 className="text-xl font-bold text-slate-900">Message Sent</h3>
                <p className="text-xs sm:text-sm text-slate-600 max-w-sm">
                  Thank you for contacting {brandName}. We will respond within 24 hours.
                </p>
                <button
                  onClick={() => setSent(false)}
                  className="mt-2 px-5 py-2 rounded-lg border border-slate-300 text-xs font-semibold text-slate-800 cursor-pointer"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <h3 className="text-lg font-bold text-slate-900">Send a Message</h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-semibold text-slate-700 block mb-1">
                      Full Name
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Your name"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-slate-900 focus:outline-none focus:border-slate-900"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-slate-700 block mb-1">
                      Email
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="you@example.com"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-slate-900 focus:outline-none focus:border-slate-900"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-semibold text-slate-700 block mb-1">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+91"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-slate-900 focus:outline-none focus:border-slate-900"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-slate-700 block mb-1">
                      Topic
                    </label>
                    <select
                      value={formData.inquiryType}
                      onChange={(e) => setFormData({ ...formData, inquiryType: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-slate-900 bg-white focus:outline-none focus:border-slate-900"
                    >
                      <option>Order / Product Support</option>
                      <option>3D Hologram LED Fan Inquiry</option>
                      <option>35W Spotlight Inquiry</option>
                      <option>Bulk / B2B Order</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-700 block mb-1">
                    Message
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="How can we help you?"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-slate-900 focus:outline-none focus:border-slate-900"
                  />
                </div>

                <button
                  type="submit"
                  className="px-6 py-3 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold flex items-center gap-2 cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>Submit</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
