import React, { useState, useEffect } from 'react';
import { useShop } from '../context/ShopContext';
import type { CustomerDetails, PaymentMethod, Order } from '../types';
import {
  WARRANTY_FEE,
  WARRANTY_POLICY_DETAILS,
  calculateWarrantyExpiry,
  formatWarrantyDate,
} from '../utils/warranty';
import QRCode from 'qrcode';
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
  ExternalLink,
  AlertTriangle,
  Smartphone,
} from 'lucide-react';

declare global {
  interface Window {
    Razorpay?: new (options: Record<string, unknown>) => {
      open: () => void;
    };
  }
}

const loadRazorpayScript = (): Promise<boolean> => {
  return new Promise((resolve) => {
    if (window.Razorpay) {
      resolve(true);
      return;
    }
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
};

export const CheckoutPage: React.FC = () => {
  const { cart, cartSubtotal, settings, createOrder, recordOrderUnboxingDate, navigate } = useShop();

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

  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('razorpay');
  const [warrantySelected, setWarrantySelected] = useState(false);
  const [unboxingDate, setUnboxingDate] = useState('');
  const [receiptUnboxingDate, setReceiptUnboxingDate] = useState('');
  const [receiptDateSaved, setReceiptDateSaved] = useState(false);
  const [upiTransactionRef, setUpiTransactionRef] = useState('');
  const [generatedQrUrl, setGeneratedQrUrl] = useState('');
  const [completedOrder, setCompletedOrder] = useState<Order | null>(null);
  const [pendingPaymentLink, setPendingPaymentLink] = useState('');
  const [upiCopied, setUpiCopied] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [paymentError, setPaymentError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const brandName = settings.brandName || 'Findo';
  const shipping = settings.deliveryCharge;
  const codFee = paymentMethod === 'cod' ? (settings.codCharge ?? 69) : 0;
  const warrantyFee = warrantySelected ? WARRANTY_FEE : 0;
  const total = cartSubtotal + shipping + codFee + warrantyFee;

  const upiDeepLink = `upi://pay?pa=${encodeURIComponent(settings.upiId)}&pn=${encodeURIComponent(
    brandName
  )}&am=${total.toFixed(2)}&cu=INR&tn=${encodeURIComponent(`${brandName} Order`)}`;

  // Generate real scannable UPI QR code dynamically for exact order amount
  useEffect(() => {
    if (!settings.upiId || settings.upiQrImage) return;
    QRCode.toDataURL(upiDeepLink, { width: 220, margin: 1 })
      .then((url) => setGeneratedQrUrl(url))
      .catch(() => setGeneratedQrUrl(''));
  }, [upiDeepLink, settings.upiId, settings.upiQrImage]);

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!customer.fullName.trim()) errs.fullName = 'Full Name is required';
    if (!customer.mobileNumber.trim() || customer.mobileNumber.replace(/\D/g, '').length < 10)
      errs.mobileNumber = 'Valid 10-digit Mobile Number required';
    if (!customer.email.trim() || !customer.email.includes('@'))
      errs.email = 'Valid Email Address required';
    if (!customer.houseBuilding.trim()) errs.houseBuilding = 'House / Building required';
    if (!customer.streetLocality.trim()) errs.streetLocality = 'Street / Locality required';
    if (!customer.city.trim()) errs.city = 'City required';
    if (!customer.state.trim()) errs.state = 'State required';
    if (!customer.pinCode.trim() || customer.pinCode.trim().length < 6)
      errs.pinCode = 'Valid 6-digit PIN Code required';
    if (paymentMethod === 'upi' && upiTransactionRef.trim().length < 6)
      errs.upiTransactionRef = 'Please scan QR & enter your UPI Transaction / UTR ID after paying';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handlePlaceOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    setPaymentError('');
    if (!validate()) return;

    setIsSubmitting(true);

    // 1. STRICT RAZORPAY PAYMENT GATEWAY CHECK
    if (paymentMethod === 'razorpay') {
      const keyId = settings.razorpayKeyId?.trim();
      const paymentLink = settings.razorpayPaymentLink?.trim();

      if (keyId) {
        const loaded = await loadRazorpayScript();
        if (!loaded || !window.Razorpay) {
          setPaymentError(
            'Could not load Razorpay checkout script. Check your internet connection or use Direct UPI / COD.'
          );
          setIsSubmitting(false);
          return;
        }

        const options = {
          key: keyId,
          amount: Math.round(total * 100),
          currency: 'INR',
          name: brandName,
          description: `${brandName} Order (${cart.length} item${cart.length > 1 ? 's' : ''})`,
          prefill: {
            name: customer.fullName,
            email: customer.email,
            contact: customer.mobileNumber,
          },
          notes: {
            address: `${customer.houseBuilding}, ${customer.streetLocality}, ${customer.city}, ${customer.state} - ${customer.pinCode}`,
            domain: settings.domainName || 'getfindo.in',
          },
          theme: {
            color: '#0F1619',
          },
          handler: (response: { razorpay_payment_id?: string }) => {
            // ONLY runs after actual successful payment inside Razorpay!
            const order = createOrder({
              customer,
              paymentMethod: 'razorpay',
              paymentStatus: 'paid',
              transactionId: response.razorpay_payment_id || `RZP-${Date.now()}`,
              warrantySelected,
              unboxingDate: warrantySelected ? unboxingDate : undefined,
            });
            setCompletedOrder(order);
            setIsSubmitting(false);
          },
          modal: {
            ondismiss: () => {
              setPaymentError('Payment was cancelled before completion. No order was placed.');
              setIsSubmitting(false);
            },
          },
        };

        const rzp = new window.Razorpay(options);
        rzp.open();
        return;
      }

      if (paymentLink) {
        // Payment Link flow: save as PENDING until customer completes payment on Razorpay page
        const order = createOrder({
          customer,
          paymentMethod: 'razorpay',
          paymentStatus: 'pending',
          transactionId: `RZPLINK-${Date.now().toString(36).toUpperCase()}`,
          warrantySelected,
          unboxingDate: warrantySelected ? unboxingDate : undefined,
        });
        setPendingPaymentLink(paymentLink);
        setCompletedOrder(order);
        setIsSubmitting(false);
        window.open(paymentLink, '_blank', 'noopener,noreferrer');
        return;
      }

      // NEVER mark unpaid Razorpay as confirmed if neither Key ID nor Payment Link exists!
      setPaymentError(
        'Razorpay Key ID is not added yet. Add your Razorpay Key ID (or Payment Link) in Admin Panel -> Razorpay, COD & Contact, OR use Direct UPI QR / COD below.'
      );
      setIsSubmitting(false);
      return;
    }

    // 2. DIRECT UPI QR FLOW (Marked Pending Verification with Customer UTR)
    if (paymentMethod === 'upi') {
      const order = createOrder({
        customer,
        paymentMethod: 'upi',
        paymentStatus: 'pending',
        transactionId: `UPI-${upiTransactionRef.trim()}`,
        warrantySelected,
        unboxingDate: warrantySelected ? unboxingDate : undefined,
      });
      setCompletedOrder(order);
      setIsSubmitting(false);
      return;
    }

    // 3. CASH ON DELIVERY (COD) FLOW
    const order = createOrder({
      customer,
      paymentMethod: 'cod',
      paymentStatus: 'pending',
      warrantySelected,
      unboxingDate: warrantySelected ? unboxingDate : undefined,
    });
    setCompletedOrder(order);
    setIsSubmitting(false);
  };

  const copyUpiId = () => {
    navigator.clipboard.writeText(settings.upiId);
    setUpiCopied(true);
    setTimeout(() => setUpiCopied(false), 2000);
  };

  const handleWhatsAppEnquiry = () => {
    const cleanPhone = settings.whatsappNumber.replace(/[^0-9]/g, '');
    const itemsList = cart
      .map(
        (i) =>
          `- ${i.product.name} (x${i.quantity}) - Rs.${(
            i.product.price * i.quantity
          ).toLocaleString('en-IN')}`
      )
      .join('\n');
    const msg =
      `*${brandName} ORDER ENQUIRY*\n\n` +
      `Name: ${customer.fullName || 'Customer'}\n` +
      `Phone: ${customer.mobileNumber || 'Not provided'}\n` +
      `Address: ${customer.houseBuilding}, ${customer.streetLocality}, ${customer.city}, ${customer.state} - ${customer.pinCode}\n\n` +
      `Items:\n${itemsList}\n\n` +
      `Warranty: ${warrantySelected ? `1-Year Warranty (+Rs.${WARRANTY_FEE})` : 'No Warranty'}\n` +
      `Payment Method: ${paymentMethod.toUpperCase()}${codFee > 0 ? ` (+Rs.${codFee} COD Fee)` : ''}\n` +
      `Total: Rs.${total.toLocaleString('en-IN')}`;
    window.open(`https://wa.me/${cleanPhone}?text=${encodeURIComponent(msg)}`, '_blank');
  };

  if (completedOrder) {
    const isPaid = completedOrder.paymentStatus === 'paid';
    return (
      <div className="min-h-screen py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-3xl mx-auto text-left bg-white">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-10">
          <div className="flex items-center gap-4 mb-5">
            <div
              className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${
                isPaid ? 'bg-[#F3FAF0] text-[#16A34A]' : 'bg-amber-50 text-amber-600'
              }`}
            >
              <CheckCircle2 className="w-7 h-7" />
            </div>
            <div>
              <span
                className={`text-xs font-bold uppercase tracking-wider ${
                  isPaid ? 'text-[#16A34A]' : 'text-amber-600'
                }`}
              >
                {isPaid
                  ? 'Payment Verified & Order Confirmed'
                  : completedOrder.paymentMethod === 'cod'
                  ? 'COD Order Logged'
                  : 'Order Saved — Payment Pending Verification'}
              </span>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0F1619]">
                Thank You, {completedOrder.customer.fullName}
              </h1>
            </div>
          </div>

          {pendingPaymentLink && (
            <div className="mb-6 p-4 rounded-xl bg-amber-50 border border-amber-200 space-y-3">
              <p className="text-xs sm:text-sm text-amber-900 font-medium">
                Please complete your payment of{' '}
                <strong>₹{completedOrder.total.toLocaleString('en-IN')}</strong> using the official Razorpay link below if it did not open automatically:
              </p>
              <a
                href={pendingPaymentLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#0F1619] text-white text-xs sm:text-sm font-bold"
              >
                <span>Pay ₹{completedOrder.total.toLocaleString('en-IN')} on Razorpay</span>
                <ExternalLink className="w-4 h-4 text-[#65D000]" />
              </a>
            </div>
          )}

          <p className="text-sm text-slate-600 mb-6 leading-relaxed">
            {isPaid
              ? `Your payment has been received by ${brandName} and your order is confirmed for dispatch.`
              : `Your order has been logged with ${brandName}. Once payment / COD confirmation is verified, dispatch updates will be sent via WhatsApp and email.`}
          </p>

          <div className="p-5 rounded-xl bg-slate-50 border border-slate-200 space-y-3 mb-6 text-xs sm:text-sm">
            <div className="flex justify-between items-center pb-2.5 border-b border-slate-200">
              <span className="text-slate-500">Order ID</span>
              <span className="text-[#0F1619] font-mono font-bold">{completedOrder.id}</span>
            </div>
            <div className="flex justify-between items-center pb-2.5 border-b border-slate-200">
              <span className="text-slate-500">Date</span>
              <span className="text-[#0F1619] font-medium">
                {new Date(completedOrder.createdAt).toLocaleString('en-IN')}
              </span>
            </div>
            <div className="flex justify-between items-center pb-2.5 border-b border-slate-200">
              <span className="text-slate-500">Payment Method</span>
              <span className="text-[#0F1619] font-semibold uppercase">
                {completedOrder.paymentMethod} ({completedOrder.paymentStatus})
              </span>
            </div>
            {completedOrder.codCharge ? (
              <div className="flex justify-between items-center pb-2.5 border-b border-slate-200">
                <span className="text-slate-500">Cash on Delivery Fee</span>
                <span className="text-[#0F1619] font-semibold">
                  ₹{completedOrder.codCharge.toLocaleString('en-IN')}
                </span>
              </div>
            ) : null}
            <div className="flex justify-between items-center pb-2.5 border-b border-slate-200">
              <span className="text-slate-500">Warranty Coverage</span>
              <span
                className={`font-semibold ${
                  completedOrder.warranty?.selected ? 'text-[#15803D]' : 'text-slate-600'
                }`}
              >
                {completedOrder.warranty?.selected
                  ? `1-Year Warranty (₹${completedOrder.warranty.fee}) — ${
                      completedOrder.warranty.status === 'active'
                        ? 'Active'
                        : 'Activates After Payment'
                    }`
                  : 'No Warranty'}
              </span>
            </div>
            {completedOrder.warranty?.selected && (
              <>
                <div className="flex justify-between items-center pb-2.5 border-b border-slate-200">
                  <span className="text-slate-500">Declared Unboxing Date</span>
                  <span className="text-[#0F1619] font-semibold">
                    {formatWarrantyDate(
                      receiptUnboxingDate || completedOrder.warranty.unboxingDate
                    )}
                  </span>
                </div>
                <div className="flex justify-between items-center pb-2.5 border-b border-slate-200">
                  <span className="text-slate-500">Warranty Expiry Date (12 Months)</span>
                  <span className="text-[#15803D] font-bold">
                    {completedOrder.warranty.status === 'active'
                      ? completedOrder.warranty.expiryDate
                        ? formatWarrantyDate(completedOrder.warranty.expiryDate)
                        : 'Pending Unboxing Date'
                      : 'Activates once payment succeeds'}
                  </span>
                </div>
              </>
            )}
            {completedOrder.transactionId && (
              <div className="flex justify-between items-center pb-2.5 border-b border-slate-200">
                <span className="text-slate-500">Reference / UTR ID</span>
                <span className="text-[#0F1619] font-mono text-xs">{completedOrder.transactionId}</span>
              </div>
            )}
            <div className="flex justify-between items-center pt-1">
              <span className="text-slate-700 font-bold">Total</span>
              <span className="text-[#0F1619] font-extrabold text-base">
                ₹{completedOrder.total.toLocaleString('en-IN')}
              </span>
            </div>
          </div>

          {completedOrder.warranty?.selected &&
            completedOrder.warranty.status === 'active' && (
              <div className="p-4 rounded-xl bg-[#F3FAF0] border border-[#65D000]/40 mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                <div>
                  <span className="font-bold text-[#0F1619] block">
                    Record Your Unboxing Date (Starts 12-Month Warranty)
                  </span>
                  <span className="text-slate-600">
                    When you first unbox the product, save your unboxing date below or anytime in Order History.
                  </span>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <input
                    type="date"
                    value={receiptUnboxingDate || completedOrder.warranty.unboxingDate || ''}
                    onChange={(e) => setReceiptUnboxingDate(e.target.value)}
                    className="px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white text-xs text-[#0F1619]"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      const d = (
                        receiptUnboxingDate ||
                        completedOrder.warranty?.unboxingDate ||
                        ''
                      ).trim();
                      if (!d) return;
                      recordOrderUnboxingDate(completedOrder.id, d);
                      setCompletedOrder((prev) =>
                        prev && prev.warranty
                          ? {
                              ...prev,
                              warranty: {
                                ...prev.warranty,
                                unboxingDate: d,
                                expiryDate: calculateWarrantyExpiry(d),
                              },
                            }
                          : prev
                      );
                      setReceiptDateSaved(true);
                      setTimeout(() => setReceiptDateSaved(false), 2500);
                    }}
                    className="px-3 py-1.5 rounded-lg bg-[#0F1619] text-white font-semibold text-xs cursor-pointer"
                  >
                    {receiptDateSaved ? 'Saved!' : 'Save Date'}
                  </button>
                </div>
              </div>
            )}

          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-600 space-y-1 mb-6">
            <span className="font-bold text-[#0F1619] block mb-1">Delivery Address:</span>
            <p>{completedOrder.customer.fullName}</p>
            <p>
              {completedOrder.customer.houseBuilding}, {completedOrder.customer.streetLocality}
            </p>
            <p>
              {completedOrder.customer.city}, {completedOrder.customer.state} - {completedOrder.customer.pinCode}
            </p>
            <p>
              {completedOrder.customer.mobileNumber} | {completedOrder.customer.email}
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => window.print()}
              className="px-5 py-3 rounded-lg border border-slate-300 text-xs sm:text-sm font-semibold text-[#0F1619] flex items-center gap-2 cursor-pointer hover:bg-slate-50"
            >
              <Printer className="w-4 h-4" />
              <span>Print Receipt</span>
            </button>
            <button
              onClick={() => navigate('/orders')}
              className="px-5 py-3 rounded-lg border border-[#16A34A] text-[#15803D] bg-[#F3FAF0] text-xs sm:text-sm font-semibold flex items-center gap-2 cursor-pointer hover:bg-[#e7f6de]"
            >
              <ShieldCheck className="w-4 h-4" />
              <span>Order History &amp; Warranty</span>
            </button>
            <button
              onClick={() => navigate('/')}
              className="px-5 py-3 rounded-lg bg-[#0F1619] text-white text-xs sm:text-sm font-semibold flex items-center gap-2 cursor-pointer hover:bg-slate-800"
            >
              <span>Back to {brandName} Store</span>
              <ArrowRight className="w-4 h-4 text-[#65D000]" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="min-h-screen py-24 px-4 text-center max-w-md mx-auto bg-white">
        <h2 className="text-2xl font-bold text-[#0F1619] mb-2">Your Cart is Empty</h2>
        <p className="text-sm text-slate-600 mb-6">
          Add a product to your cart before proceeding to checkout.
        </p>
        <button
          onClick={() => navigate('/products')}
          className="px-6 py-3 rounded-lg bg-[#0F1619] text-white font-semibold text-sm cursor-pointer hover:bg-slate-800"
        >
          Browse Products
        </button>
      </div>
    );
  }

  const qrToDisplay = settings.upiQrImage || generatedQrUrl;

  return (
    <div className="min-h-screen py-10 sm:py-14 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto bg-white">
      <div className="mb-8 text-left">
        <span className="text-xs font-bold uppercase tracking-wider text-[#16A34A]">
          {brandName} Checkout
        </span>
        <h1 className="text-2xl sm:text-4xl font-extrabold text-[#0F1619] mt-1">
          Shipping &amp; Payment
        </h1>
      </div>

      <form onSubmit={handlePlaceOrder} className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Customer & Payment */}
        <div className="lg:col-span-7 space-y-6 text-left">
          <div className="p-5 sm:p-7 rounded-2xl border border-slate-200 bg-white space-y-5">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <h2 className="text-base sm:text-lg font-bold text-[#0F1619]">
                1. Delivery Details
              </h2>
              <span className="text-xs text-slate-500">All fields required</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Full Name
                </label>
                <input
                  type="text"
                  placeholder="Enter full name"
                  value={customer.fullName}
                  onChange={(e) => setCustomer({ ...customer, fullName: e.target.value })}
                  className="w-full border border-slate-300 rounded-lg px-3.5 py-2.5 text-sm text-[#0F1619] focus:outline-none focus:border-[#0F1619]"
                />
                {errors.fullName && (
                  <p className="text-xs text-red-600 mt-1">{errors.fullName}</p>
                )}
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Mobile Number
                </label>
                <input
                  type="tel"
                  placeholder="10-digit mobile number"
                  value={customer.mobileNumber}
                  onChange={(e) => setCustomer({ ...customer, mobileNumber: e.target.value })}
                  className="w-full border border-slate-300 rounded-lg px-3.5 py-2.5 text-sm text-[#0F1619] focus:outline-none focus:border-[#0F1619]"
                />
                {errors.mobileNumber && (
                  <p className="text-xs text-red-600 mt-1">{errors.mobileNumber}</p>
                )}
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Email Address
                </label>
                <input
                  type="email"
                  placeholder="you@example.com"
                  value={customer.email}
                  onChange={(e) => setCustomer({ ...customer, email: e.target.value })}
                  className="w-full border border-slate-300 rounded-lg px-3.5 py-2.5 text-sm text-[#0F1619] focus:outline-none focus:border-[#0F1619]"
                />
                {errors.email && <p className="text-xs text-red-600 mt-1">{errors.email}</p>}
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  House / Shop / Building
                </label>
                <input
                  type="text"
                  placeholder="Shop 12, Main Complex"
                  value={customer.houseBuilding}
                  onChange={(e) => setCustomer({ ...customer, houseBuilding: e.target.value })}
                  className="w-full border border-slate-300 rounded-lg px-3.5 py-2.5 text-sm text-[#0F1619] focus:outline-none focus:border-[#0F1619]"
                />
                {errors.houseBuilding && (
                  <p className="text-xs text-red-600 mt-1">{errors.houseBuilding}</p>
                )}
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Street / Locality
                </label>
                <input
                  type="text"
                  placeholder="MG Road"
                  value={customer.streetLocality}
                  onChange={(e) => setCustomer({ ...customer, streetLocality: e.target.value })}
                  className="w-full border border-slate-300 rounded-lg px-3.5 py-2.5 text-sm text-[#0F1619] focus:outline-none focus:border-[#0F1619]"
                />
                {errors.streetLocality && (
                  <p className="text-xs text-red-600 mt-1">{errors.streetLocality}</p>
                )}
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">City</label>
                <input
                  type="text"
                  placeholder="Kochi"
                  value={customer.city}
                  onChange={(e) => setCustomer({ ...customer, city: e.target.value })}
                  className="w-full border border-slate-300 rounded-lg px-3.5 py-2.5 text-sm text-[#0F1619] focus:outline-none focus:border-[#0F1619]"
                />
                {errors.city && <p className="text-xs text-red-600 mt-1">{errors.city}</p>}
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">State</label>
                <input
                  type="text"
                  placeholder="Kerala"
                  value={customer.state}
                  onChange={(e) => setCustomer({ ...customer, state: e.target.value })}
                  className="w-full border border-slate-300 rounded-lg px-3.5 py-2.5 text-sm text-[#0F1619] focus:outline-none focus:border-[#0F1619]"
                />
                {errors.state && <p className="text-xs text-red-600 mt-1">{errors.state}</p>}
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  PIN Code
                </label>
                <input
                  type="text"
                  placeholder="682035"
                  value={customer.pinCode}
                  onChange={(e) => setCustomer({ ...customer, pinCode: e.target.value })}
                  className="w-full border border-slate-300 rounded-lg px-3.5 py-2.5 text-sm text-[#0F1619] focus:outline-none focus:border-[#0F1619]"
                />
                {errors.pinCode && <p className="text-xs text-red-600 mt-1">{errors.pinCode}</p>}
              </div>
            </div>
          </div>

          {/* Optional 1-Year Warranty & Damage Policy */}
          <div className="p-5 sm:p-7 rounded-2xl border border-slate-200 bg-white space-y-4">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <h2 className="text-base sm:text-lg font-bold text-[#0F1619]">
                2. Warranty Option &amp; Damage Policy
              </h2>
              <span className="text-xs font-semibold text-[#15803D]">Optional +₹{WARRANTY_FEE}</span>
            </div>

            <label
              className={`p-4 rounded-xl border-2 flex items-start justify-between gap-3 cursor-pointer ${
                warrantySelected
                  ? 'border-[#65D000] bg-[#F3FAF0]/70'
                  : 'border-slate-200 hover:border-slate-300 bg-slate-50/50'
              }`}
            >
              <div className="flex items-start gap-3">
                <input
                  type="checkbox"
                  checked={warrantySelected}
                  onChange={(e) => setWarrantySelected(e.target.checked)}
                  className="mt-1 w-4 h-4 accent-[#16A34A] cursor-pointer"
                />
                <div className="space-y-1">
                  <span className="text-sm font-bold text-[#0F1619] block">
                    Add 1-Year Extended Warranty (+ ₹{WARRANTY_FEE}/-)
                  </span>
                  <span className="text-xs text-slate-600 block leading-relaxed">
                    Valid for <strong>12 months from your unboxing date</strong>. Warranty activates only after successful payment. Leave unchecked for <strong>No Warranty</strong>.
                  </span>
                </div>
              </div>
              <span className="text-sm font-extrabold text-[#0F1619] shrink-0">
                + ₹{WARRANTY_FEE}
              </span>
            </label>

            {warrantySelected && (
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3 text-xs">
                <div>
                  <label className="font-semibold text-[#0F1619] block mb-1">
                    Declared Unboxing Date (Optional — can also be added after delivery in Order History)
                  </label>
                  <input
                    type="date"
                    value={unboxingDate}
                    onChange={(e) => setUnboxingDate(e.target.value)}
                    className="w-full sm:w-64 bg-white border border-slate-300 rounded-lg px-3 py-2 text-xs text-[#0F1619]"
                  />
                  <p className="text-[11px] text-slate-500 mt-1">
                    Retain purchase invoice &amp; unboxing proof. Expiry is calculated as 12 months from the unboxing date once payment succeeds.
                  </p>
                </div>

                <div className="pt-2 border-t border-slate-200 space-y-1 text-slate-600">
                  <span className="font-bold text-[#0F1619] block">
                    Warranty Exclusions (Not Covered Even With ₹{WARRANTY_FEE} Warranty):
                  </span>
                  <ul className="list-disc pl-4 space-y-0.5">
                    {WARRANTY_POLICY_DETAILS.exclusions.map((ex, i) => (
                      <li key={i}>{ex}</li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900 space-y-1">
              <span className="font-bold block">
                Damaged Product Reporting Policy (2-Hour Window):
              </span>
              <p className="leading-relaxed">
                Inspect your item immediately after opening. If broken, damaged, or defective upon unboxing, contact support within{' '}
                <strong>2 hours of delivery</strong> with clear photographs and a full unboxing video.{' '}
                <button
                  type="button"
                  onClick={() => navigate('/warranty-policy')}
                  className="underline font-semibold cursor-pointer"
                >
                  Read Full Policy
                </button>
              </p>
            </div>
          </div>

          {/* Payment Options */}
          <div className="p-5 sm:p-7 rounded-2xl border border-slate-200 bg-white space-y-4">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <h2 className="text-base sm:text-lg font-bold text-[#0F1619]">
                3. Payment Method
              </h2>
              <span className="text-xs font-semibold text-[#16A34A]">Select option below</span>
            </div>

            <div className="space-y-3">
              {/* Razorpay */}
              <label
                className={`p-4 rounded-xl border flex items-center justify-between cursor-pointer ${
                  paymentMethod === 'razorpay'
                    ? 'border-[#0F1619] bg-slate-50'
                    : 'border-slate-200 hover:border-slate-300'
                }`}
              >
                <div className="flex items-center gap-3">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="razorpay"
                    checked={paymentMethod === 'razorpay'}
                    onChange={() => {
                      setPaymentMethod('razorpay');
                      setPaymentError('');
                    }}
                    className="accent-[#0F1619]"
                  />
                  <div>
                    <span className="text-sm font-bold text-[#0F1619] block">
                      Razorpay (UPI, Cards, NetBanking, Wallets)
                    </span>
                    <span className="text-xs text-slate-500">
                      {settings.razorpayKeyId
                        ? 'Instant Razorpay payment popup • Zero extra fee'
                        : settings.razorpayPaymentLink
                        ? 'Opens official Razorpay payment page • Zero extra fee'
                        : 'Configure Razorpay Key ID / Link in Admin Panel'}
                    </span>
                  </div>
                </div>
                <CreditCard className="w-5 h-5 text-[#16A34A] shrink-0" />
              </label>

              {paymentMethod === 'razorpay' &&
                !settings.razorpayKeyId?.trim() &&
                !settings.razorpayPaymentLink?.trim() && (
                  <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900 flex items-start gap-2">
                    <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-amber-600" />
                    <span>
                      Razorpay Key ID is not added yet. Add it in <strong>Admin Panel &rarr; Razorpay, COD &amp; Contact</strong> (or Vercel Environment Variables as <code>VITE_RAZORPAY_KEY_ID</code>), or pay via <strong>Direct UPI QR Code</strong> below.
                    </span>
                  </div>
                )}

              {paymentMethod === 'razorpay' &&
                settings.razorpayPaymentLink &&
                !settings.razorpayKeyId && (
                  <div className="p-3 rounded-lg bg-[#F3FAF0] border border-[#65D000]/40 text-xs text-[#15803D] flex items-center justify-between gap-2">
                    <span>Clicking Pay &amp; Confirm will open your Razorpay Payment Link.</span>
                    <ExternalLink className="w-4 h-4 shrink-0" />
                  </div>
                )}

              {/* Direct UPI QR Code */}
              <label
                className={`p-4 rounded-xl border flex items-center justify-between cursor-pointer ${
                  paymentMethod === 'upi'
                    ? 'border-[#0F1619] bg-slate-50'
                    : 'border-slate-200 hover:border-slate-300'
                }`}
              >
                <div className="flex items-center gap-3">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="upi"
                    checked={paymentMethod === 'upi'}
                    onChange={() => {
                      setPaymentMethod('upi');
                      setPaymentError('');
                    }}
                    className="accent-[#0F1619]"
                  />
                  <div>
                    <span className="text-sm font-bold text-[#0F1619] block">
                      UPI QR Code / Scan &amp; Pay
                    </span>
                    <span className="text-xs text-slate-500">
                      Scan QR in GPay, PhonePe, Paytm or pay via UPI app • Zero extra fee
                    </span>
                  </div>
                </div>
                <QrCode className="w-5 h-5 text-[#16A34A] shrink-0" />
              </label>

              {paymentMethod === 'upi' && (
                <div className="p-4 sm:p-5 rounded-xl bg-slate-50 border border-slate-200 space-y-4">
                  <div className="flex flex-col sm:flex-row items-center gap-5">
                    {qrToDisplay && (
                      <div className="p-3 rounded-xl bg-white border border-slate-200 shrink-0 text-center">
                        <img
                          src={qrToDisplay}
                          alt="Scan to pay via UPI"
                          className="w-40 h-40 object-contain mx-auto"
                        />
                        <span className="text-[11px] font-bold text-[#15803D] block mt-1.5">
                          Scan to Pay ₹{total.toLocaleString('en-IN')}
                        </span>
                      </div>
                    )}

                    <div className="flex-1 space-y-3 text-xs w-full">
                      <div>
                        <span className="text-slate-500 block mb-1">Merchant UPI ID:</span>
                        <div className="flex items-center gap-2">
                          <span className="font-mono font-bold text-[#0F1619] text-sm bg-white px-2.5 py-1 rounded border border-slate-200">
                            {settings.upiId}
                          </span>
                          <button
                            type="button"
                            onClick={copyUpiId}
                            className="px-2.5 py-1.5 rounded border border-slate-300 bg-white text-slate-800 font-semibold flex items-center gap-1 cursor-pointer"
                          >
                            <Copy className="w-3 h-3" />
                            <span>{upiCopied ? 'Copied' : 'Copy'}</span>
                          </button>
                        </div>
                      </div>

                      <a
                        href={upiDeepLink}
                        className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#16A34A] hover:bg-[#15803D] text-white font-semibold text-xs w-full sm:w-auto"
                      >
                        <Smartphone className="w-4 h-4" />
                        <span>Open UPI App &amp; Pay ₹{total.toLocaleString('en-IN')}</span>
                      </a>

                      <div>
                        <label className="block font-semibold text-slate-700 mb-1">
                          Enter 12-Digit UPI Transaction / UTR ID after paying *
                        </label>
                        <input
                          type="text"
                          placeholder="e.g. 432198765432"
                          value={upiTransactionRef}
                          onChange={(e) => setUpiTransactionRef(e.target.value)}
                          className="w-full bg-white border border-slate-300 rounded-lg px-3 py-2 text-xs font-mono text-[#0F1619] focus:outline-none focus:border-[#0F1619]"
                        />
                        {errors.upiTransactionRef && (
                          <p className="text-xs text-red-600 mt-1">{errors.upiTransactionRef}</p>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* COD Option (Shown inside Payment Methods, + ₹69 COD Fee) */}
              {settings.codEnabled && (
                <label
                  className={`p-4 rounded-xl border flex items-center justify-between cursor-pointer ${
                    paymentMethod === 'cod'
                      ? 'border-[#0F1619] bg-slate-50'
                      : 'border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="cod"
                      checked={paymentMethod === 'cod'}
                      onChange={() => {
                        setPaymentMethod('cod');
                        setPaymentError('');
                      }}
                      className="accent-[#0F1619]"
                    />
                    <div>
                      <span className="text-sm font-bold text-[#0F1619] block">
                        Cash on Delivery (COD)
                      </span>
                      <span className="text-xs text-slate-600">
                        Pay cash upon delivery (+ ₹{settings.codCharge ?? 69} COD handling charge)
                      </span>
                    </div>
                  </div>
                  <Truck className="w-5 h-5 text-slate-700 shrink-0" />
                </label>
              )}
            </div>

            {paymentError && (
              <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700 font-semibold flex items-start gap-2">
                <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{paymentError}</span>
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Order Summary */}
        <div className="lg:col-span-5 text-left">
          <div className="p-5 sm:p-7 rounded-2xl border border-slate-200 bg-slate-50 space-y-5 sticky top-24">
            <h2 className="text-base sm:text-lg font-bold text-[#0F1619] border-b border-slate-200 pb-3">
              Order Summary ({cart.length} {cart.length === 1 ? 'item' : 'items'})
            </h2>

            <div className="space-y-3 max-h-60 overflow-y-auto">
              {cart.map((item) => (
                <div key={item.product.id} className="flex items-center gap-3">
                  <div className="w-14 h-14 rounded-lg bg-white border border-slate-200 p-1.5 shrink-0 flex items-center justify-center">
                    <img
                      src={item.product.images[0]}
                      alt=""
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-xs sm:text-sm font-semibold text-[#0F1619] truncate">
                      {item.product.name}
                    </h4>
                    <span className="text-xs text-slate-500">Qty: {item.quantity}</span>
                  </div>
                  <span className="text-xs sm:text-sm font-bold text-[#0F1619]">
                    ₹{(item.product.price * item.quantity).toLocaleString('en-IN')}
                  </span>
                </div>
              ))}
            </div>

            <div className="space-y-2 text-xs sm:text-sm pt-4 border-t border-slate-200">
              <div className="flex justify-between text-slate-600">
                <span>Subtotal</span>
                <span className="font-semibold text-[#0F1619]">
                  ₹{cartSubtotal.toLocaleString('en-IN')}
                </span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>Shipping</span>
                <span className="font-semibold text-[#16A34A]">
                  {shipping === 0 ? 'FREE' : `₹${shipping.toLocaleString('en-IN')}`}
                </span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>1-Year Warranty</span>
                {warrantySelected ? (
                  <span className="font-semibold text-[#15803D]">
                    + ₹{WARRANTY_FEE.toLocaleString('en-IN')}
                  </span>
                ) : (
                  <span className="font-medium text-slate-500">No Warranty</span>
                )}
              </div>
              {codFee > 0 && (
                <div className="flex justify-between text-slate-700 font-medium">
                  <span>Cash on Delivery Fee</span>
                  <span className="font-semibold text-[#0F1619]">
                    + ₹{codFee.toLocaleString('en-IN')}
                  </span>
                </div>
              )}
              <div className="pt-3 border-t border-slate-200 flex justify-between text-base font-extrabold text-[#0F1619]">
                <span>Total Payable</span>
                <span>₹{total.toLocaleString('en-IN')}</span>
              </div>
              <p className="text-[11px] text-slate-500 pt-1 leading-relaxed">
                Shipping included • 1-Year Warranty: ₹950/- additional (optional) • GST additional if required
              </p>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full min-h-[48px] py-3.5 rounded-lg bg-[#0F1619] hover:bg-slate-800 text-white font-semibold text-sm flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
            >
              {isSubmitting ? (
                <span>Opening Payment...</span>
              ) : (
                <>
                  <span>
                    {paymentMethod === 'razorpay'
                      ? `Pay ₹${total.toLocaleString('en-IN')} with Razorpay`
                      : paymentMethod === 'upi'
                      ? 'Submit Paid UPI Order'
                      : `Confirm COD Order (₹${total.toLocaleString('en-IN')})`}
                  </span>
                  <ArrowRight className="w-4 h-4 text-[#65D000]" />
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleWhatsAppEnquiry}
              className="w-full min-h-[44px] py-2.5 rounded-lg bg-white border border-slate-300 hover:bg-slate-100 text-[#15803D] text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 cursor-pointer"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Order via WhatsApp</span>
            </button>

            <div className="flex items-center justify-center gap-2 text-xs text-slate-500 pt-1">
              <ShieldCheck className="w-4 h-4 text-[#16A34A] shrink-0" />
              <span>Secured by Razorpay • {brandName}</span>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
};
