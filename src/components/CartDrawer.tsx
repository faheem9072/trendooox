import React from 'react';
import { useShop } from '../context/ShopContext';
import { X, Trash2, Plus, Minus, ShoppingBag, ArrowRight, ShieldCheck } from 'lucide-react';

export const CartDrawer: React.FC = () => {
  const {
    cart,
    cartOpen,
    setCartOpen,
    removeFromCart,
    updateCartQuantity,
    cartSubtotal,
    cartCount,
    settings,
    navigate,
  } = useShop();

  if (!cartOpen) return null;

  const shipping = settings.deliveryCharge;
  const total = cartSubtotal + shipping;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      <div
        className="absolute inset-0 bg-black/50"
        onClick={() => setCartOpen(false)}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex">
        <div className="w-screen max-w-full sm:max-w-md bg-white text-[#0F1619] border-l border-slate-200 shadow-xl flex flex-col justify-between">
          {/* Header */}
          <div className="p-5 border-b border-slate-200 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-[#0F1619] text-[#65D000] flex items-center justify-center">
                <ShoppingBag className="w-4 h-4" />
              </div>
              <div className="text-left">
                <h3 className="text-base font-bold text-[#0F1619]">Your Cart</h3>
                <span className="text-xs text-slate-500">
                  {cartCount} {cartCount === 1 ? 'item' : 'items'}
                </span>
              </div>
            </div>

            <button
              onClick={() => setCartOpen(false)}
              className="w-9 h-9 rounded-lg border border-slate-200 text-slate-500 hover:text-[#0F1619] hover:bg-slate-50 flex items-center justify-center cursor-pointer"
              aria-label="Close cart"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Cart Items */}
          <div className="flex-1 overflow-y-auto p-5 space-y-3">
            {cart.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-12">
                <ShoppingBag className="w-10 h-10 text-slate-300 mb-3" />
                <h4 className="text-base font-bold text-[#0F1619] mb-1">Your cart is empty</h4>
                <p className="text-xs text-slate-500 max-w-xs mb-6">
                  Add products from our store to place an order.
                </p>
                <button
                  onClick={() => {
                    setCartOpen(false);
                    navigate('/products');
                  }}
                  className="px-5 py-2.5 rounded-lg bg-[#0F1619] text-white text-xs font-semibold hover:bg-slate-800 cursor-pointer"
                >
                  Browse Products
                </button>
              </div>
            ) : (
              cart.map((item) => (
                <div
                  key={item.product.id}
                  className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex gap-3 text-left"
                >
                  <div className="w-16 h-16 rounded-lg bg-white border border-slate-200 p-1.5 flex items-center justify-center shrink-0">
                    <img
                      src={item.product.images[0]}
                      alt={item.product.name}
                      className="w-full h-full object-contain"
                    />
                  </div>

                  <div className="flex-1 flex flex-col justify-between min-w-0">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <h4 className="text-xs sm:text-sm font-semibold text-[#0F1619] line-clamp-1">
                          {item.product.name}
                        </h4>
                        <button
                          onClick={() => removeFromCart(item.product.id)}
                          className="text-slate-400 hover:text-red-600 cursor-pointer p-1"
                          title="Remove item"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <span className="text-xs text-[#15803D] font-bold block">
                        ₹{item.product.price.toLocaleString('en-IN')}
                      </span>
                    </div>

                    <div className="flex items-center justify-between pt-2">
                      <div className="flex items-center gap-1 bg-white border border-slate-200 rounded-lg p-0.5">
                        <button
                          onClick={() => updateCartQuantity(item.product.id, item.quantity - 1)}
                          className="w-6 h-6 rounded text-slate-700 hover:bg-slate-100 flex items-center justify-center cursor-pointer"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="px-2 text-xs font-semibold text-[#0F1619]">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateCartQuantity(item.product.id, item.quantity + 1)}
                          disabled={item.quantity >= item.product.stock}
                          className="w-6 h-6 rounded text-slate-700 hover:bg-slate-100 flex items-center justify-center cursor-pointer disabled:opacity-30"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      <span className="text-xs sm:text-sm font-bold text-[#0F1619]">
                        ₹{(item.product.price * item.quantity).toLocaleString('en-IN')}
                      </span>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer CTA */}
          {cart.length > 0 && (
            <div className="p-5 border-t border-slate-200 space-y-3 text-left bg-slate-50">
              <div className="space-y-1.5 text-xs sm:text-sm">
                <div className="flex justify-between text-slate-600">
                  <span>Subtotal</span>
                  <span className="font-semibold text-[#0F1619]">₹{cartSubtotal.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>Shipping</span>
                  <span className="text-[#15803D] font-semibold">
                    {shipping === 0 ? 'Free' : `₹${shipping.toLocaleString('en-IN')}`}
                  </span>
                </div>
                <div className="flex justify-between text-sm sm:text-base font-bold text-[#0F1619] pt-2 border-t border-slate-200">
                  <span>Total</span>
                  <span>₹{total.toLocaleString('en-IN')}</span>
                </div>
              </div>

              <div className="flex items-center gap-2 text-xs text-slate-500">
                <ShieldCheck className="w-4 h-4 text-[#16A34A] shrink-0" />
                <span>Secure Razorpay UPI, Cards &amp; NetBanking Checkout</span>
              </div>

              <button
                onClick={() => {
                  setCartOpen(false);
                  navigate('/checkout');
                }}
                className="w-full min-h-[46px] py-3 rounded-lg bg-[#0F1619] hover:bg-slate-800 text-white font-semibold text-sm flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Proceed to Checkout</span>
                <ArrowRight className="w-4 h-4 text-[#65D000]" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
