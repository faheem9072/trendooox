import React from 'react';
import { useShop } from '../context/ShopContext';
import { ArrowLeft } from 'lucide-react';

interface PolicyPageProps {
  type: 'privacy' | 'terms' | 'refund' | 'shipping';
}

export const PolicyPage: React.FC<PolicyPageProps> = ({ type }) => {
  const { settings, navigate } = useShop();
  const brandName = settings.brandName || 'Findo';
  const domain = settings.domainName || 'getfindo.in';

  const titles: Record<PolicyPageProps['type'], string> = {
    privacy: 'Privacy Policy',
    terms: 'Terms & Conditions',
    refund: 'Refund & Cancellation Policy',
    shipping: 'Shipping & Delivery Policy',
  };

  return (
    <div className="min-h-screen py-14 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto text-left bg-white">
      <button
        onClick={() => navigate('/')}
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-slate-900 mb-6 cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Store</span>
      </button>

      <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mb-2">
        {titles[type]}
      </h1>
      <p className="text-xs text-slate-500 mb-8">
        {brandName} ({domain}) • Last updated {new Date().getFullYear()}
      </p>

      <div className="space-y-6 text-sm text-slate-700 leading-relaxed">
        {type === 'privacy' && (
          <>
            <p>
              At <strong>{brandName}</strong> ({domain}), we respect your privacy and protect your personal information. We collect only the information needed to process and deliver your order, such as your name, mobile number, email address, and shipping address.
            </p>
            <p>
              Online payments are processed securely through <strong>Razorpay</strong>. We do not store your credit/debit card details or UPI PIN on our servers.
            </p>
            <p>
              For any privacy concerns, contact us at <strong>{settings.contactEmail}</strong> or <strong>{settings.whatsappNumber}</strong>.
            </p>
          </>
        )}

        {type === 'terms' && (
          <>
            <p>
              By accessing or placing an order on <strong>{domain}</strong>, operated by <strong>{brandName}</strong>, you agree to the terms outlined here.
            </p>
            <p>
              All prices listed on our website are in Indian Rupees (INR). We reserve the right to update product prices, specifications, or availability without prior notice.
            </p>
            <p>
              Orders placed via Razorpay online payment or Cash on Delivery are subject to confirmation and serviceable pin-code availability.
            </p>
          </>
        )}

        {type === 'refund' && (
          <>
            <p>
              Orders placed on <strong>{brandName}</strong> may be cancelled before dispatch by contacting us at <strong>{settings.contactEmail}</strong> or WhatsApp <strong>{settings.whatsappNumber}</strong>.
            </p>
            <p>
              If you receive a damaged or defective item, please report it within 48 hours of delivery with unboxing photos/video. Eligible replacements or refunds are processed within 5–7 business days to your original Razorpay / UPI / bank payment method.
            </p>
          </>
        )}

        {type === 'shipping' && (
          <>
            <p>
              <strong>{brandName}</strong> dispatches orders across India within 24–48 business hours of order confirmation.
            </p>
            <p>
              Standard delivery takes 3–7 business days depending on your city and pin code. Shipping tracking details are shared via WhatsApp/SMS or email once dispatched.
            </p>
          </>
        )}
      </div>
    </div>
  );
};
