import React from 'react';
import { useShop } from '../context/ShopContext';
import { WARRANTY_FEE, WARRANTY_POLICY_DETAILS } from '../utils/warranty';
import { ArrowLeft } from 'lucide-react';

interface PolicyPageProps {
  type: 'privacy' | 'terms' | 'refund' | 'shipping' | 'warranty';
}

export const PolicyPage: React.FC<PolicyPageProps> = ({ type }) => {
  const { settings, navigate } = useShop();
  const brandName = settings.brandName || 'Findo';
  const domain = settings.domainName || 'getfindo.in';

  const titles: Record<PolicyPageProps['type'], string> = {
    privacy: 'Privacy Policy',
    terms: 'Terms & Conditions',
    refund: 'Refund, Damage & Cancellation Policy',
    shipping: 'Shipping & Delivery Policy',
    warranty: 'Warranty & Damage Claim Policy',
  };

  const renderWarrantySections = () => (
    <div className="space-y-6 pt-2">
      <div className="p-5 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
        <h2 className="text-base font-bold text-slate-900">
          1. Warranty Activation Date (Optional 1-Year Warranty: +₹{WARRANTY_FEE}/-)
        </h2>
        <ul className="list-disc pl-5 space-y-1.5 text-slate-700">
          {WARRANTY_POLICY_DETAILS.activationPoints.map((pt, i) => (
            <li key={i}>{pt}</li>
          ))}
        </ul>
      </div>

      <div className="p-5 rounded-xl bg-amber-50/70 border border-amber-200 space-y-2">
        <h2 className="text-base font-bold text-slate-900">
          2. Damaged Product Reporting Policy (Within 2 Hours of Delivery)
        </h2>
        <ul className="list-disc pl-5 space-y-1.5 text-slate-700">
          {WARRANTY_POLICY_DETAILS.damageReportingPoints.map((pt, i) => (
            <li key={i}>{pt}</li>
          ))}
        </ul>
      </div>

      <div className="p-5 rounded-xl bg-red-50/60 border border-red-200 space-y-2">
        <h2 className="text-base font-bold text-slate-900">
          3. Important Warranty Exclusions
        </h2>
        <p className="text-slate-700">
          The following are <strong>not covered</strong> under the warranty, even if the customer has purchased the additional ₹{WARRANTY_FEE} warranty:
        </p>
        <ul className="list-disc pl-5 space-y-1.5 text-slate-700">
          {WARRANTY_POLICY_DETAILS.exclusions.map((ex, i) => (
            <li key={i}>{ex}</li>
          ))}
        </ul>
      </div>
    </div>
  );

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
              All prices listed on our website are in Indian Rupees (INR). Product prices include shipping; GST is additional if required. The optional 1-Year Warranty is ₹{WARRANTY_FEE}/- additional at checkout and activates only after successful payment based on the declared unboxing date.
            </p>
            <p>
              Orders placed via Razorpay online payment, UPI, or Cash on Delivery are subject to confirmation and serviceable pin-code availability.
            </p>
          </>
        )}

        {type === 'refund' && (
          <>
            <p>
              Orders placed on <strong>{brandName}</strong> may be cancelled before dispatch by contacting us at <strong>{settings.contactEmail}</strong> or WhatsApp <strong>{settings.whatsappNumber}</strong>.
            </p>
            <p>
              Eligible replacements or refunds for verified claims are processed within 5–7 business days to your original Razorpay / UPI / bank payment method.
            </p>
            {renderWarrantySections()}
          </>
        )}

        {type === 'warranty' && (
          <>
            <p>
              Optional 1-Year Extended Warranty (₹{WARRANTY_FEE}/- additional) can be selected at checkout and activates only upon successful payment confirmation. Orders without this selection are marked as <strong>No Warranty</strong>.
            </p>
            {renderWarrantySections()}
            <p>
              Need to report a damaged delivery within 2 hours or check your unboxing activation date? Contact us immediately via WhatsApp <strong>{settings.whatsappNumber}</strong> or check{' '}
              <button
                onClick={() => navigate('/orders')}
                className="underline font-semibold text-[#15803D] cursor-pointer"
              >
                My Orders &amp; Warranty
              </button>
              .
            </p>
          </>
        )}

        {type === 'shipping' && (
          <>
            <p>
              <strong>{brandName}</strong> dispatches orders across India within 24–48 business hours of order confirmation. Above product prices include pan-India shipping.
            </p>
            <p>
              Standard delivery takes 3–7 business days depending on your city and pin code. Shipping tracking details are shared via WhatsApp/SMS or email once dispatched. Customers must inspect products immediately upon delivery and report any physical damage within 2 hours with clear photos and an unboxing video.
            </p>
          </>
        )}
      </div>
    </div>
  );
};
