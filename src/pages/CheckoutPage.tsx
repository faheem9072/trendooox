import React, { useState } from 'react';
import { useShop } from '../context/ShopContext';
import type { CustomerDetails, PaymentMethod } from '../types';
import confetti from 'canvas-confetti';
import {
  ShieldCheck,
  CreditCard,
  QrCode,
  Truck,
  MessageCircle,
  CheckCircle2,
  ArrowRight,
  Copy,
  Printer,
  Sparkles,
} from 'lucide-react';

export const CheckoutPage: React.FC = () => {
  const { cart, cartSubtotal, settings, createOrder, navigate } = useShop();

  const [customer, setCustomer] = useState<CustomerDetails>({
    fullName: '',
    mobileNumber: '',
    email: '',
    houseBuilding: '',
    streetLocality: '',
    city: '',
    state: '',
    pinCode: '',
  });

  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('upi');
  const [completedOrder, setCompletedOrder] = useState<any>(null);
  const [upiCopied, setUpiCopied] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const shipping = settings.deliveryCharge;
  const total = cartSubtotal + shipping;

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!customer.fullName.trim()) errs.fullName = 'Full Name is required';
    if (!customer.mobileNumber.trim() || customer.mobileNumber.length < 10)
      errs.mobileNumber = 'Valid 10-digit Mobile Number required';
    if (!customer.email.trim() || !customer.email.includes('@'))
      errs.email = 'Valid Email Address required';
    if (!customer.houseBuilding.trim()) errs.houseBuilding = 'House / Building required';
    if (!customer.streetLocality.trim()) errs.streetLocality = 'Street / Locality required';
    if (!customer.city.trim()) errs.city = 'City required';
    if (!customer.state.trim()) errs.state = 'State required';
    if (!customer.pinCode.trim() || customer.pinCode.length < 6)
      errs.pinCode = 'Valid 6-digit PIN Code required';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    setTimeout(() => {
      const order = createOrder({
        customer,
        paymentMethod,
      });
      setCompletedOrder(order);
      setIsSubmitting(false);

      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#2563EB', '#60A5FA', '#38BDF8', '#1E293B'],
        });
      } catch {
        // fallback
      }
    }, 800);
  };

  const copyUpiId = () => {
    navigator.clipboard.writeText(settings.upiId);
    setUpiCopied(true);
    setTimeout(() => setUpiCopied(false), 2000);
  };

  const handleWhatsAppEnquiry = () => {
    const cleanPhone = settings.whatsappNumber.replace(/[^0-9]/g, '');
    const itemsList = cart.map((i) => `• ${i.product.name} (x${i.quantity}) - ₹${(i.product.price * i.quantity).toLocaleString('en-IN')}`).join('\n');
    const msg = `*TRENDOOOX ORDER ENQUIRY (ENJOY THE TREND)*\n\n` +
      `*Customer:* ${customer.fullName || 'Prospective Customer'}\n` +
      `*Phone:* ${customer.mobileNumber || 'Not specified'}\n` +
      `*Address:* ${customer.houseBuilding}, ${customer.streetLocality}, ${customer.city}, ${customer.state} - ${customer.pinCode}\n\n` +
      `*Items Requested:*\n${itemsList}\n\n` +
      `*Subtotal:* ₹${cartSubtotal.toLocaleString('en-IN')}\n` +
      `*Delivery:* ${shipping === 0 ? 'Complimentary' : `₹${shipping}`}\n` +
      `*Total:* ₹${total.toLocaleString('en-IN')}\n\n` +
      `Please confirm stock availability and dispatch time.`;
    window.open(`https://wa.me/${cleanPhone}?text=${encodeURIComponent(msg)}`, '_blank');
  };

  if (completedOrder) {
    return (
      <div className="min-h-screen pt-36 pb-24 px-4 sm:px-6 lg:px-8 max-w-3xl mx-auto text-left">
        <div className="rounded-[40px] neu-card p-8 sm:p-12">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-14 h-14 rounded-2xl neu-button flex items-center justify-center text-emerald-600">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[var(--neu-accent)]">
                Order Placed Successfully
              </span>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-[var(--neu-text-primary)]">
                Thank You, {completedOrder.customer.fullName}
              </h1>
            </div>
          </div>

          <p className="text-sm text-[var(--neu-text-secondary)] mb-8 leading-relaxed font-medium">
            Your official order has been logged into the TRENDOOOX registry. Our dispatch team has initiated hardware preparation and tamper-proof packaging. Enjoy The Trend.
          </p>

          <div className="p-6 rounded-3xl neu-inset space-y-4 mb-8">
            <div className="flex justify-between items-center text-xs pb-3 border-b border-[var(--neu-shadow-dark)]/30">
              <span className="text-[var(--neu-text-secondary)] font-semibold">Order Reference Number</span>
              <span className="text-[var(--neu-accent)] font-mono font-extrabold text-sm tracking-wider">
                {completedOrder.id}
              </span>
            </div>
            <div className="flex justify-between items-center text-xs pb-3 border-b border-[var(--neu-shadow-dark)]/30">
              <span className="text-[var(--neu-text-secondary)] font-semibold">Date & Time</span>
              <span className="text-[var(--neu-text-primary)] font-mono font-medium">
                {new Date(completedOrder.createdAt).toLocaleString('en-IN')}
              </span>
            </div>
            <div className="flex justify-between items-center text-xs pb-3 border-b border-[var(--neu-shadow-dark)]/30">
              <span className="text-[var(--neu-text-secondary)] font-semibold">Payment Mode</span>
              <span className="text-[var(--neu-text-primary)] font-bold uppercase">{completedOrder.paymentMethod}</span>
            </div>
            <div className="flex justify-between items-center text-xs">
              <span className="text-[var(--neu-text-secondary)] font-semibold">Total Amount</span>
              <span className="text-[var(--neu-text-primary)] font-mono font-extrabold text-base">
                ₹{completedOrder.total.toLocaleString('en-IN')}
              </span>
            </div>
          </div>

          <div className="p-5 rounded-2xl neu-flat text-xs text-[var(--neu-text-secondary)] space-y-1 mb-8 font-medium">
            <span className="font-extrabold text-[var(--neu-text-primary)] block mb-1">
              Insured Shipping Destination:
            </span>
            <p>{completedOrder.customer.fullName}</p>
            <p>{completedOrder.customer.houseBuilding}, {completedOrder.customer.streetLocality}</p>
            <p>{completedOrder.customer.city}, {completedOrder.customer.state} - {completedOrder.customer.pinCode}</p>
            <p>Contact: {completedOrder.customer.mobileNumber} | {completedOrder.customer.email}</p>
          </div>

          <div className="flex flex-wrap gap-4 pt-4 border-t border-[var(--neu-shadow-dark)]/30">
            <button
              onClick={() => window.print()}
              className="px-6 py-3.5 rounded-2xl neu-button text-xs font-bold text-[var(--neu-text-primary)] flex items-center gap-2 cursor-pointer"
            >
              <Printer className="w-4 h-4" />
              <span>Print Order Receipt</span>
            </button>
            <button
              onClick={() => navigate('/')}
              className="px-6 py-3.5 rounded-2xl neu-accent-btn text-xs font-bold flex items-center gap-2 cursor-pointer"
            >
              <span>Return to TRENDOOOX Store</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="min-h-screen pt-36 pb-24 px-4 text-center max-w-md mx-auto">
        <h2 className="text-2xl font-bold text-[var(--neu-text-primary)] mb-3">Your Cart is Empty</h2>
        <p className="text-sm text-[var(--neu-text-secondary)] mb-8 font-medium">
          Please add a product to your cart before proceeding to checkout.
        </p>
        <button
          onClick={() => navigate('/products')}
          className="px-8 py-3.5 rounded-2xl neu-accent-btn font-bold text-xs uppercase tracking-wider cursor-pointer"
        >
          Explore Collection
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-36 pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="mb-10 text-left">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full neu-flat text-xs font-bold text-[var(--neu-accent)] tracking-[0.2em] uppercase mb-3">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Secure Checkout</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-[var(--neu-text-primary)] tracking-tight">
          Complete Your Order
        </h1>
      </div>

      <form onSubmit={handlePlaceOrder} className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        
        {/* Left Column: Customer & Delivery Details */}
        <div className="lg:col-span-7 space-y-8 text-left">
          
          <div className="p-6 sm:p-8 rounded-[36px] neu-card space-y-6">
            <div className="flex items-center justify-between border-b border-[var(--neu-shadow-dark)]/40 pb-4">
              <h2 className="text-lg font-extrabold text-[var(--neu-text-primary)]">1. Delivery & Contact Details</h2>
              <span className="text-xs text-[var(--neu-text-secondary)] font-medium">All fields required</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-[var(--neu-text-secondary)] mb-1.5">Full Name</label>
                <input
                  type="text"
                  placeholder="e.g. Vikram Sharma"
                  value={customer.fullName}
                  onChange={(e) => setCustomer({ ...customer, fullName: e.target.value })}
                  className="w-full neu-inset rounded-2xl px-4 py-3 text-sm text-[var(--neu-text-primary)] focus:outline-none font-medium"
                />
                {errors.fullName && <p className="text-xs text-red-500 mt-1 font-semibold">{errors.fullName}</p>}
              </div>

              <div>
                <label className="block text-xs font-bold text-[var(--neu-text-secondary)] mb-1.5">Mobile Number</label>
                <input
                  type="tel"
                  placeholder="10-digit mobile number"
                  value={customer.mobileNumber}
                  onChange={(e) => setCustomer({ ...customer, mobileNumber: e.target.value })}
                  className="w-full neu-inset rounded-2xl px-4 py-3 text-sm text-[var(--neu-text-primary)] focus:outline-none font-medium"
                />
                {errors.mobileNumber && <p className="text-xs text-red-500 mt-1 font-semibold">{errors.mobileNumber}</p>}
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-bold text-[var(--neu-text-secondary)] mb-1.5">Email Address</label>
                <input
                  type="email"
                  placeholder="for invoice and tracking updates"
                  value={customer.email}
                  onChange={(e) => setCustomer({ ...customer, email: e.target.value })}
                  className="w-full neu-inset rounded-2xl px-4 py-3 text-sm text-[var(--neu-text-primary)] focus:outline-none font-medium"
                />
                {errors.email && <p className="text-xs text-red-500 mt-1 font-semibold">{errors.email}</p>}
              </div>

              <div>
                <label className="block text-xs font-bold text-[var(--neu-text-secondary)] mb-1.5">House / Flat / Building</label>
                <input
                  type="text"
                  placeholder="Flat 402, Signature Tower"
                  value={customer.houseBuilding}
                  onChange={(e) => setCustomer({ ...customer, houseBuilding: e.target.value })}
                  className="w-full neu-inset rounded-2xl px-4 py-3 text-sm text-[var(--neu-text-primary)] focus:outline-none font-medium"
                />
                {errors.houseBuilding && <p className="text-xs text-red-500 mt-1 font-semibold">{errors.houseBuilding}</p>}
              </div>

              <div>
                <label className="block text-xs font-bold text-[var(--neu-text-secondary)] mb-1.5">Street / Locality</label>
                <input
                  type="text"
                  placeholder="Golf Course Road"
                  value={customer.streetLocality}
                  onChange={(e) => setCustomer({ ...customer, streetLocality: e.target.value })}
                  className="w-full neu-inset rounded-2xl px-4 py-3 text-sm text-[var(--neu-text-primary)] focus:outline-none font-medium"
                />
                {errors.streetLocality && <p className="text-xs text-red-500 mt-1 font-semibold">{errors.streetLocality}</p>}
              </div>

              <div>
                <label className="block text-xs font-bold text-[var(--neu-text-secondary)] mb-1.5">City</label>
                <input
                  type="text"
                  placeholder="Gurugram"
                  value={customer.city}
                  onChange={(e) => setCustomer({ ...customer, city: e.target.value })}
                  className="w-full neu-inset rounded-2xl px-4 py-3 text-sm text-[var(--neu-text-primary)] focus:outline-none font-medium"
                />
                {errors.city && <p className="text-xs text-red-500 mt-1 font-semibold">{errors.city}</p>}
              </div>

              <div>
                <label className="block text-xs font-bold text-[var(--neu-text-secondary)] mb-1.5">State</label>
                <input
                  type="text"
                  placeholder="Haryana"
                  value={customer.state}
                  onChange={(e) => setCustomer({ ...customer, state: e.target.value })}
                  className="w-full neu-inset rounded-2xl px-4 py-3 text-sm text-[var(--neu-text-primary)] focus:outline-none font-medium"
                />
                {errors.state && <p className="text-xs text-red-500 mt-1 font-semibold">{errors.state}</p>}
              </div>

              <div>
                <label className="block text-xs font-bold text-[var(--neu-text-secondary)] mb-1.5">PIN Code</label>
                <input
                  type="text"
                  placeholder="122002"
                  value={customer.pinCode}
                  onChange={(e) => setCustomer({ ...customer, pinCode: e.target.value })}
                  className="w-full neu-inset rounded-2xl px-4 py-3 text-sm text-[var(--neu-text-primary)] focus:outline-none font-medium"
                />
                {errors.pinCode && <p className="text-xs text-red-500 mt-1 font-semibold">{errors.pinCode}</p>}
              </div>
            </div>
          </div>

          {/* Payment Method Selector */}
          <div className="p-6 sm:p-8 rounded-[36px] neu-card space-y-6">
            <div className="flex items-center justify-between border-b border-[var(--neu-shadow-dark)]/40 pb-4">
              <h2 className="text-lg font-extrabold text-[var(--neu-text-primary)]">2. Select Payment Mode</h2>
              <span className="text-xs text-[var(--neu-accent)] font-bold">Zero Surcharge</span>
            </div>

            <div className="space-y-3">
              <label
                className={`p-4 rounded-2xl flex items-center justify-between cursor-pointer transition-all ${
                  paymentMethod === 'upi' ? 'neu-inset' : 'neu-button'
                }`}
              >
                <div className="flex items-center gap-3">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="upi"
                    checked={paymentMethod === 'upi'}
                    onChange={() => setPaymentMethod('upi')}
                    className="accent-[var(--neu-accent)]"
                  />
                  <div>
                    <span className="text-sm font-extrabold text-[var(--neu-text-primary)] block">
                      UPI Instant Payment (QR / VPA)
                    </span>
                    <span className="text-xs text-[var(--neu-text-secondary)] font-medium">
                      Google Pay, PhonePe, Paytm, BHIM
                    </span>
                  </div>
                </div>
                <QrCode className="w-5 h-5 text-[var(--neu-accent)]" />
              </label>

              {paymentMethod === 'upi' && (
                <div className="p-4 rounded-2xl neu-inset space-y-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-[var(--neu-text-secondary)] font-medium">Official UPI VPA:</span>
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[var(--neu-text-primary)] font-bold">{settings.upiId}</span>
                      <button
                        type="button"
                        onClick={copyUpiId}
                        className="px-2.5 py-1 rounded-xl neu-button text-[var(--neu-accent)] text-[11px] font-bold flex items-center gap-1 cursor-pointer"
                      >
                        <Copy className="w-3 h-3" />
                        <span>{upiCopied ? 'Copied!' : 'Copy'}</span>
                      </button>
                    </div>
                  </div>
                  <p className="text-[11px] text-[var(--neu-text-secondary)] font-medium">
                    Scan QR or transfer directly to the official merchant VPA. Payment is tracked and verified.
                  </p>
                </div>
              )}

              <label
                className={`p-4 rounded-2xl flex items-center justify-between cursor-pointer transition-all ${
                  paymentMethod === 'gateway' ? 'neu-inset' : 'neu-button'
                }`}
              >
                <div className="flex items-center gap-3">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="gateway"
                    checked={paymentMethod === 'gateway'}
                    onChange={() => setPaymentMethod('gateway')}
                    className="accent-[var(--neu-accent)]"
                  />
                  <div>
                    <span className="text-sm font-extrabold text-[var(--neu-text-primary)] block">
                      Credit / Debit Card / NetBanking
                    </span>
                    <span className="text-xs text-[var(--neu-text-secondary)] font-medium">
                      Prepared for Razorpay / Stripe Gateway Integration
                    </span>
                  </div>
                </div>
                <CreditCard className="w-5 h-5 text-[var(--neu-accent)]" />
              </label>

              <label
                className={`p-4 rounded-2xl flex items-center justify-between transition-all ${
                  !settings.codEnabled
                    ? 'opacity-40 cursor-not-allowed neu-inset'
                    : paymentMethod === 'cod'
                    ? 'neu-inset cursor-pointer'
                    : 'neu-button cursor-pointer'
                }`}
              >
                <div className="flex items-center gap-3">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="cod"
                    disabled={!settings.codEnabled}
                    checked={paymentMethod === 'cod'}
                    onChange={() => setPaymentMethod('cod')}
                    className="accent-[var(--neu-accent)]"
                  />
                  <div>
                    <span className="text-sm font-extrabold text-[var(--neu-text-primary)] block">
                      Cash on Delivery (COD)
                    </span>
                    <span className="text-xs text-[var(--neu-text-secondary)] font-medium">
                      {settings.codEnabled ? 'Pay via cash or UPI upon courier arrival' : 'COD is currently disabled by Admin'}
                    </span>
                  </div>
                </div>
                <Truck className="w-5 h-5 text-[var(--neu-accent)]" />
              </label>
            </div>
          </div>

        </div>

        {/* Right Column: Order Summary */}
        <div className="lg:col-span-5 space-y-6 text-left">
          <div className="p-6 sm:p-8 rounded-[36px] neu-card space-y-6 sticky top-28">
            <h2 className="text-lg font-extrabold text-[var(--neu-text-primary)] border-b border-[var(--neu-shadow-dark)]/40 pb-4">
              Order Summary ({cart.length} {cart.length === 1 ? 'item' : 'items'})
            </h2>

            <div className="space-y-4 max-h-64 overflow-y-auto pr-1">
              {cart.map((item) => (
                <div key={item.product.id} className="flex items-center gap-3">
                  <div className="w-14 h-14 rounded-[20px] neu-inset p-1.5 flex-shrink-0 flex items-center justify-center overflow-hidden">
                    <img src={item.product.images[0]} alt="" className="w-full h-full object-contain rounded-xl" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-xs font-bold text-[var(--neu-text-primary)] truncate">{item.product.name}</h4>
                    <span className="text-[11px] text-[var(--neu-text-secondary)] font-medium">Qty: {item.quantity}</span>
                  </div>
                  <span className="text-xs font-mono font-bold text-[var(--neu-accent)]">
                    ₹{(item.product.price * item.quantity).toLocaleString('en-IN')}
                  </span>
                </div>
              ))}
            </div>

            <div className="space-y-2.5 text-xs pt-4 border-t border-[var(--neu-shadow-dark)]/40">
              <div className="flex justify-between text-[var(--neu-text-secondary)] font-medium">
                <span>Items Subtotal</span>
                <span className="font-mono text-[var(--neu-text-primary)] font-bold">₹{cartSubtotal.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between text-[var(--neu-text-secondary)] font-medium">
                <span>Insured Express Shipping</span>
                <span className="font-mono text-[var(--neu-accent)] font-bold">
                  {shipping === 0 ? 'FREE' : `₹${shipping.toLocaleString('en-IN')}`}
                </span>
              </div>
              <div className="pt-3 border-t border-[var(--neu-shadow-dark)]/40 flex justify-between text-base font-extrabold text-[var(--neu-text-primary)]">
                <span>Final Payable</span>
                <span className="font-mono text-xl text-[var(--neu-accent)]">₹{total.toLocaleString('en-IN')}</span>
              </div>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-4 rounded-2xl neu-accent-btn font-extrabold text-xs tracking-wider uppercase flex items-center justify-center gap-2 cursor-pointer active:scale-98 disabled:opacity-50"
            >
              {isSubmitting ? (
                <span>Registering Order...</span>
              ) : (
                <>
                  <span>CONFIRM & PLACE ORDER</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>

            <div className="text-center pt-2">
              <span className="text-[11px] text-[var(--neu-text-secondary)] block mb-2 font-medium">
                Prefer to order via WhatsApp?
              </span>
              <button
                type="button"
                onClick={handleWhatsAppEnquiry}
                className="w-full py-3.5 rounded-2xl neu-button text-emerald-600 text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Place Order via WhatsApp Concierge</span>
              </button>
            </div>

            <div className="flex items-center justify-center gap-2 text-[11px] text-[var(--neu-text-secondary)] pt-2 font-medium">
              <ShieldCheck className="w-4 h-4 text-[var(--neu-accent)]" />
              <span>Official TRENDOOOX Encrypted Checkout • Enjoy The Trend</span>
            </div>
          </div>
        </div>

      </form>
    </div>
  );
};
