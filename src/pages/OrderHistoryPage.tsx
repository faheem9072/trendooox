import React, { useState } from 'react';
import { useShop } from '../context/ShopContext';
import { formatWarrantyDate, WARRANTY_POLICY_DETAILS } from '../utils/warranty';
import {
  ShieldCheck,
  ShieldOff,
  Clock,
  Calendar,
  Search,
  ArrowRight,
  AlertTriangle,
  Package,
} from 'lucide-react';

export const OrderHistoryPage: React.FC = () => {
  const { orders, recordOrderUnboxingDate, navigate, settings } = useShop();
  const [lookupQuery, setLookupQuery] = useState('');
  const [dateInputs, setDateInputs] = useState<Record<string, string>>({});
  const [savedNoticeId, setSavedNoticeId] = useState<string | null>(null);

  const brandName = settings.brandName || 'Findo';

  const visibleOrders = orders.filter((ord) => {
    const q = lookupQuery.trim().toLowerCase();
    if (!q) return true;
    return (
      ord.id.toLowerCase().includes(q) ||
      ord.customer.mobileNumber.replace(/\D/g, '').includes(q.replace(/\D/g, '')) ||
      ord.customer.email.toLowerCase().includes(q)
    );
  });

  const handleSaveUnboxingDate = (orderId: string, existingDate?: string) => {
    const chosen = (dateInputs[orderId] ?? existingDate ?? '').trim();
    if (!chosen) return;
    recordOrderUnboxingDate(orderId, chosen);
    setSavedNoticeId(orderId);
    setTimeout(() => setSavedNoticeId(null), 2500);
  };

  return (
    <div className="min-h-screen py-10 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto text-left bg-white">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-[#16A34A]">
            {brandName} Order History &amp; Warranty
          </span>
          <h1 className="text-2xl sm:text-4xl font-extrabold text-[#0F1619] mt-1">
            My Orders &amp; Warranty Status
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 mt-1">
            Track order status, warranty coverage, and declare your unboxing date to view your 12-month warranty expiry.
          </p>
        </div>

        <button
          onClick={() => navigate('/warranty-policy')}
          className="text-xs sm:text-sm font-semibold text-[#15803D] hover:underline self-start sm:self-auto cursor-pointer"
        >
          Read Full Warranty &amp; 2-Hr Damage Policy &rarr;
        </button>
      </div>

      {/* Search Bar */}
      <div className="relative mb-6">
        <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          value={lookupQuery}
          onChange={(e) => setLookupQuery(e.target.value)}
          placeholder="Search by Order ID (e.g. FINDO-10428), mobile number, or email..."
          className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 text-sm text-[#0F1619] focus:outline-none focus:border-[#0F1619]"
        />
      </div>

      {visibleOrders.length === 0 ? (
        <div className="p-10 rounded-2xl border border-slate-200 bg-slate-50 text-center space-y-4">
          <Package className="w-10 h-10 text-slate-400 mx-auto" />
          <h2 className="text-lg font-bold text-[#0F1619]">No Matching Orders Found</h2>
          <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto">
            Place an order to view warranty details, or check your Order ID / mobile number.
          </p>
          <button
            onClick={() => navigate('/products')}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#0F1619] text-white text-xs sm:text-sm font-semibold cursor-pointer"
          >
            <span>Browse Products</span>
            <ArrowRight className="w-4 h-4 text-[#65D000]" />
          </button>
        </div>
      ) : (
        <div className="space-y-5">
          {visibleOrders.map((ord) => {
            const hasWarranty = Boolean(ord.warranty?.selected);
            const isPaid = ord.paymentStatus === 'paid';
            const isActiveWarranty = hasWarranty && isPaid && ord.warranty?.status === 'active';
            const currentInput = dateInputs[ord.id] ?? ord.warranty?.unboxingDate ?? '';

            return (
              <div
                key={ord.id}
                className="p-5 sm:p-6 rounded-2xl border border-slate-200 bg-white space-y-4"
              >
                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-200">
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="font-mono font-extrabold text-base text-[#0F1619]">
                        {ord.id}
                      </span>
                      <span className="text-xs text-slate-500">
                        {new Date(ord.createdAt).toLocaleString('en-IN')}
                      </span>
                      <span
                        className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full uppercase ${
                          isPaid
                            ? 'bg-[#F3FAF0] text-[#15803D]'
                            : 'bg-amber-50 text-amber-700'
                        }`}
                      >
                        {ord.paymentMethod} • {ord.paymentStatus}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 mt-1">
                      {ord.customer.fullName} • {ord.customer.city}, {ord.customer.state} • Total:{' '}
                      <strong className="text-[#0F1619]">
                        ₹{ord.total.toLocaleString('en-IN')}/-
                      </strong>
                    </p>
                  </div>

                  <div>
                    {!hasWarranty ? (
                      <span className="inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-full bg-slate-100 text-slate-700 border border-slate-200">
                        <ShieldOff className="w-3.5 h-3.5 text-slate-500" />
                        <span>No Warranty</span>
                      </span>
                    ) : isActiveWarranty ? (
                      <span className="inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-full bg-[#F3FAF0] text-[#15803D] border border-[#65D000]/40">
                        <ShieldCheck className="w-3.5 h-3.5 text-[#16A34A]" />
                        <span>1-Year Warranty Active (₹950)</span>
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-full bg-amber-50 text-amber-800 border border-amber-200">
                        <Clock className="w-3.5 h-3.5 text-amber-600" />
                        <span>Warranty Pending Payment Verification</span>
                      </span>
                    )}
                  </div>
                </div>

                {/* Items */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {ord.items.map((it, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs"
                    >
                      <img
                        src={it.image}
                        alt=""
                        className="w-11 h-11 object-contain rounded bg-white p-1 shrink-0"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="font-semibold text-[#0F1619] truncate">{it.name}</p>
                        <p className="text-slate-500">
                          Qty: {it.quantity} × ₹{it.price.toLocaleString('en-IN')}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Warranty Tracking & Declared Unboxing Date */}
                {hasWarranty ? (
                  <div className="p-4 rounded-xl bg-[#F9FCF7] border border-[#65D000]/40 space-y-3 text-xs">
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div>
                        <span className="text-slate-500 block">Warranty Plan</span>
                        <span className="font-bold text-[#0F1619]">
                          1-Year Extended Warranty (₹950/-)
                        </span>
                      </div>
                      <div>
                        <span className="text-slate-500 block">
                          Activation / Declared Unboxing Date
                        </span>
                        <span className="font-bold text-[#0F1619]">
                          {formatWarrantyDate(ord.warranty?.unboxingDate)}
                        </span>
                      </div>
                      <div>
                        <span className="text-slate-500 block">
                          Warranty Expiry Date (12 Months)
                        </span>
                        <span className="font-bold text-[#15803D]">
                          {isActiveWarranty
                            ? ord.warranty?.expiryDate
                              ? formatWarrantyDate(ord.warranty.expiryDate)
                              : 'Enter Unboxing Date Below'
                            : 'Activates after payment'}
                        </span>
                      </div>
                    </div>

                    {isActiveWarranty ? (
                      <div className="pt-3 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div className="text-slate-600">
                          <span className="font-semibold text-[#0F1619]">
                            Record / Update Unboxing Date:
                          </span>{' '}
                          Starts 12-month coverage from first unboxing (keep invoice &amp; unboxing proof).
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          <div className="relative flex items-center">
                            <Calendar className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 pointer-events-none" />
                            <input
                              type="date"
                              value={currentInput}
                              onChange={(e) =>
                                setDateInputs((prev) => ({
                                  ...prev,
                                  [ord.id]: e.target.value,
                                }))
                              }
                              className="pl-8 pr-2.5 py-1.5 rounded-lg border border-slate-300 bg-white text-xs text-[#0F1619]"
                            />
                          </div>
                          <button
                            type="button"
                            onClick={() =>
                              handleSaveUnboxingDate(ord.id, ord.warranty?.unboxingDate)
                            }
                            className="px-3 py-1.5 rounded-lg bg-[#0F1619] text-white font-semibold text-xs cursor-pointer hover:bg-slate-800"
                          >
                            {savedNoticeId === ord.id ? 'Saved!' : 'Save Date'}
                          </button>
                        </div>
                      </div>
                    ) : (
                      <p className="text-amber-800 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2 flex items-center gap-2">
                        <AlertTriangle className="w-4 h-4 shrink-0 text-amber-600" />
                        <span>
                          Warranty activates only after successful payment verification. Once confirmed as paid, you can record your unboxing date here.
                        </span>
                      </p>
                    )}
                  </div>
                ) : (
                  <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-600 flex items-center justify-between gap-2">
                    <span>
                      <strong>Warranty Coverage:</strong> No Warranty (Optional ₹950 warranty was not selected at checkout).
                    </span>
                    <span className="text-[11px] text-slate-500">
                      Damage claims must still be reported within 2 hours of delivery with unboxing video.
                    </span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Key Exclusions & 2-Hour Damage Reporting Reminder */}
      <div className="mt-10 p-5 sm:p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-3 text-xs text-slate-600">
        <h2 className="text-sm font-bold text-[#0F1619]">
          Quick Policy Reminder (2-Hour Damage Claim &amp; Warranty Exclusions)
        </h2>
        <p>
          <strong>Damaged Product Policy:</strong> Inspect immediately after opening. Report broken, physically damaged, or defective items within{' '}
          <strong>2 hours of delivery</strong> with clear photographs and an unboxing video.
        </p>
        <p>
          <strong>Warranty Exclusions (Not Covered):</strong>{' '}
          {WARRANTY_POLICY_DETAILS.exclusions.join(' ')}
        </p>
      </div>
    </div>
  );
};
