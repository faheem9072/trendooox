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
    <div className="fixed inset-0 z-50 overflow-hidden animate-fadeIn">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
        onClick={() => setCartOpen(false)}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-6 sm:pl-10">
        <div className="w-screen max-w-md bg-[#F3F1EB] text-[#17191B] border-l border-[#17191B]/10 shadow-2xl flex flex-col justify-between">
          
          {/* Header */}
          <div className="p-6 border-b border-[#17191B]/08 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-[#17191B] text-[#B5A184] flex items-center justify-center font-bold">
                <ShoppingBag className="w-5 h-5" />
              </div>
              <div className="text-left">
                <h3 className="text-base font-bold text-[#17191B]">Acquisition Bag</h3>
                <span className="text-xs text-[#85898B] font-medium">
                  {cartCount} {cartCount === 1 ? 'hardware unit' : 'hardware units'}
                </span>
              </div>
            </div>

            <button
              onClick={() => setCartOpen(false)}
              className="w-9 h-9 rounded-full border border-[#17191B]/12 hover:border-[#B5A184] text-[#85898B] hover:text-[#17191B] flex items-center justify-center cursor-pointer transition-colors"
              aria-label="Close cart"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Cart Item List */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {cart.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-12">
                <div className="w-16 h-16 rounded-3xl bg-[#EAE6DE]/60 flex items-center justify-center text-[#85898B] mb-4">
                  <ShoppingBag className="w-8 h-8 opacity-40" />
                </div>
                <h4 className="text-base font-bold text-[#17191B] mb-1">Your bag is empty</h4>
                <p className="text-xs text-[#85898B] max-w-xs mb-6 font-medium">
                  Select an architectural piece from our curated two-product hardware collection.
                </p>
                <button
                  onClick={() => {
                    setCartOpen(false);
                    navigate('/products');
                  }}
                  className="px-6 py-2.5 rounded-full bg-[#17191B] text-white text-xs font-bold hover:bg-[#2A2E33] transition-colors"
                >
                  Explore Hardware
                </button>
              </div>
            ) : (
              cart.map((item) => (
                <div
                  key={item.product.id}
                  className="p-4 rounded-2xl bg-white/80 border border-[#17191B]/08 flex gap-4 text-left"
                >
                  <div className="w-20 h-20 rounded-xl bg-[#EAE6DE]/60 p-2 flex items-center justify-center flex-shrink-0">
                    <img
                      src={item.product.images[0]}
                      alt={item.product.name}
                      className="w-full h-full object-contain"
                    />
                  </div>

                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between">
                        <h4 className="text-xs font-bold text-[#17191B] line-clamp-1">
                          {item.product.name}
                        </h4>
                        <button
                          onClick={() => removeFromCart(item.product.id)}
                          className="text-[#85898B] hover:text-red-500 cursor-pointer p-1"
                          title="Remove item"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <span className="text-[11px] font-mono text-[#B5A184] font-bold block mt-0.5">
                        ₹{item.product.price.toLocaleString('en-IN')}
                      </span>
                    </div>

                    <div className="flex items-center justify-between pt-2">
                      <div className="lux-pill-track flex items-center">
                        <button
                          onClick={() => updateCartQuantity(item.product.id, item.quantity - 1)}
                          className="w-6 h-6 rounded-full bg-white text-[#17191B] font-bold flex items-center justify-center cursor-pointer text-xs"
                        >
                          <Minus className="w-2.5 h-2.5" />
                        </button>
                        <span className="px-3 text-xs font-mono font-bold text-[#17191B]">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateCartQuantity(item.product.id, item.quantity + 1)}
                          disabled={item.quantity >= item.product.stock}
                          className="w-6 h-6 rounded-full bg-white text-[#17191B] font-bold flex items-center justify-center cursor-pointer text-xs disabled:opacity-30"
                        >
                          <Plus className="w-2.5 h-2.5" />
                        </button>
                      </div>

                      <span className="text-xs font-mono font-bold text-[#17191B]">
                        ₹{(item.product.price * item.quantity).toLocaleString('en-IN')}
                      </span>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer & Checkout CTA */}
          {cart.length > 0 && (
            <div className="p-6 border-t border-[#17191B]/08 space-y-4 text-left bg-white/40">
              <div className="space-y-2 text-xs">
                <div className="flex justify-between text-[#85898B]">
                  <span>Subtotal</span>
                  <span className="font-mono text-[#17191B]">₹{cartSubtotal.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between text-[#85898B]">
                  <span>Complimentary Insured Dispatch</span>
                  <span className="text-[#B5A184] font-semibold">Free</span>
                </div>
                <div className="flex justify-between text-sm font-bold text-[#17191B] pt-2 border-t border-[#17191B]/08">
                  <span>Total Due</span>
                  <span className="font-mono text-base">₹{total.toLocaleString('en-IN')}</span>
                </div>
              </div>

              <div className="flex items-center gap-2 text-[10.5px] text-[#85898B] font-medium">
                <ShieldCheck className="w-3.5 h-3.5 text-[#B5A184] flex-shrink-0" />
                <span>Reinforced tamper-proof crating & insured doorstep transit</span>
              </div>

              <button
                onClick={() => {
                  setCartOpen(false);
                  navigate('/checkout');
                }}
                className="w-full py-4 rounded-full bg-[#17191B] text-white hover:bg-[#25282B] font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer transition-colors shadow-sm"
              >
                <span>Proceed to Checkout</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#B5A184]" />
              </button>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};
