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
        className="absolute inset-0 bg-black/75 backdrop-blur-sm transition-opacity"
        onClick={() => setCartOpen(false)}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-0 sm:pl-10">
        <div className="w-screen max-w-full sm:max-w-md bg-[#0a0d1a] text-[#e9f0ff] border-l border-white/12 shadow-2xl flex flex-col justify-between">
          
          {/* Header */}
          <div className="p-5 sm:p-6 border-b border-white/10 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-2xl bg-white/[0.06] border border-white/12 text-[#4cc9ff] flex items-center justify-center font-bold">
                <ShoppingBag className="w-4 h-4 sm:w-5 sm:h-5" />
              </div>
              <div className="text-left">
                <h3 className="text-sm sm:text-base font-bold text-[#e9f0ff]">Shopping Cart</h3>
                <span className="text-[11px] sm:text-xs text-[#7d8bb0] font-medium">
                  {cartCount} {cartCount === 1 ? 'item' : 'items'}
                </span>
              </div>
            </div>

            <button
              onClick={() => setCartOpen(false)}
              className="w-8 h-8 sm:w-9 sm:h-9 rounded-full border border-white/15 hover:border-[#4cc9ff] text-[#7d8bb0] hover:text-[#e9f0ff] flex items-center justify-center cursor-pointer transition-colors bg-white/[0.04]"
              aria-label="Close cart"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Cart Item List */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-3 sm:space-y-4">
            {cart.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-12">
                <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-3xl bg-white/[0.04] border border-white/10 flex items-center justify-center text-[#7d8bb0] mb-4">
                  <ShoppingBag className="w-7 h-7 sm:w-8 sm:h-8 opacity-40 text-[#4cc9ff]" />
                </div>
                <h4 className="text-base font-bold text-[#e9f0ff] mb-1">Your cart is empty</h4>
                <p className="text-xs text-[#7d8bb0] max-w-xs mb-6 font-medium">
                  Choose a 3D hologram fan from our hardware collection to get started.
                </p>
                <button
                  onClick={() => {
                    setCartOpen(false);
                    const shopEl = document.getElementById('shop');
                    if (shopEl) shopEl.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="px-6 py-2.5 rounded-full bg-gradient-to-r from-[#4cc9ff] to-[#b86bff] text-[#04050c] text-xs font-bold transition-all shadow-md active:scale-95 cursor-pointer"
                >
                  Explore Hologram Fans
                </button>
              </div>
            ) : (
              cart.map((item) => (
                <div
                  key={item.product.id}
                  className="p-3.5 sm:p-4 rounded-2xl bg-white/[0.04] border border-white/10 flex gap-3 sm:gap-4 text-left"
                >
                  <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl bg-[#04050c] border border-white/10 p-1.5 flex items-center justify-center flex-shrink-0">
                    <img
                      src={item.product.images[0]}
                      alt={item.product.name}
                      className="w-full h-full object-contain"
                    />
                  </div>

                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <h4 className="text-xs font-bold text-[#e9f0ff] line-clamp-1">
                          {item.product.name}
                        </h4>
                        <button
                          onClick={() => removeFromCart(item.product.id)}
                          className="text-[#7d8bb0] hover:text-red-400 cursor-pointer p-1"
                          title="Remove item"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <span className="text-xs font-mono text-[#4cc9ff] font-bold block mt-0.5">
                        ₹{item.product.price.toLocaleString('en-IN')}
                      </span>
                    </div>

                    <div className="flex items-center justify-between pt-2">
                      <div className="flex items-center gap-1 bg-white/[0.06] border border-white/12 rounded-full p-1">
                        <button
                          onClick={() => updateCartQuantity(item.product.id, item.quantity - 1)}
                          className="w-5 h-5 rounded-full bg-white/[0.1] text-white font-bold flex items-center justify-center cursor-pointer text-xs"
                        >
                          <Minus className="w-2.5 h-2.5" />
                        </button>
                        <span className="px-2 text-xs font-mono font-bold text-white">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateCartQuantity(item.product.id, item.quantity + 1)}
                          disabled={item.quantity >= item.product.stock}
                          className="w-5 h-5 rounded-full bg-white/[0.1] text-white font-bold flex items-center justify-center cursor-pointer text-xs disabled:opacity-30"
                        >
                          <Plus className="w-2.5 h-2.5" />
                        </button>
                      </div>

                      <span className="text-xs font-mono font-bold text-[#e9f0ff]">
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
            <div className="p-4 sm:p-6 border-t border-white/10 space-y-3.5 text-left bg-white/[0.02]">
              <div className="space-y-1.5 text-xs">
                <div className="flex justify-between text-[#7d8bb0]">
                  <span>Subtotal</span>
                  <span className="font-mono text-[#e9f0ff]">₹{cartSubtotal.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between text-[#7d8bb0]">
                  <span>Complimentary Shipping</span>
                  <span className="text-[#25d366] font-semibold">Free</span>
                </div>
                <div className="flex justify-between text-sm font-bold text-[#e9f0ff] pt-2 border-t border-white/10">
                  <span>Total Due</span>
                  <span className="font-mono text-base text-[#4cc9ff]">₹{total.toLocaleString('en-IN')}</span>
                </div>
              </div>

              <div className="flex items-center gap-2 text-[10.5px] text-[#7d8bb0] font-medium">
                <ShieldCheck className="w-3.5 h-3.5 text-[#4cc9ff] flex-shrink-0" />
                <span>1-Year Triqooon Dynasty Warranty & All-India Doorstep Transit</span>
              </div>

              <button
                onClick={() => {
                  setCartOpen(false);
                  navigate('/checkout');
                }}
                className="w-full min-h-[46px] py-3.5 rounded-full bg-gradient-to-r from-[#4cc9ff] to-[#b86bff] text-[#04050c] font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer transition-all shadow-[0_0_20px_rgba(76,201,255,0.4)] active:scale-95"
              >
                <span>Proceed to Checkout</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};
