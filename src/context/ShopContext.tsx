import React, { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import type {
  Product,
  CartItem,
  Order,
  CustomerInquiry,
  SiteSettings,
  OrderStatus,
  PaymentStatus,
  CustomerDetails,
  PaymentMethod,
  WarrantyInfo,
} from '../types';
import { INITIAL_PRODUCTS, INITIAL_SETTINGS } from '../data/initialData';
import { WARRANTY_FEE, calculateWarrantyExpiry } from '../utils/warranty';
import {
  fetchTableFromSupabase,
  syncStateToSupabase,
  deleteRecordFromSupabase,
  clearTableInSupabase,
} from '../utils/supabaseClient';

interface ShopContextType {
  products: Product[];
  getProduct: (id: string) => Product | undefined;
  updateProduct: (product: Product) => void;
  addProduct: (product: Product) => void;
  deleteProduct: (productId: string) => void;
  resetProductsToDefault: () => void;

  cart: CartItem[];
  addToCart: (productId: string, quantity?: number) => void;
  removeFromCart: (productId: string) => void;
  updateCartQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  cartCount: number;
  cartSubtotal: number;

  orders: Order[];
  createOrder: (data: {
    customer: CustomerDetails;
    paymentMethod: PaymentMethod;
    transactionId?: string;
    paymentStatus?: PaymentStatus;
    warrantySelected?: boolean;
    unboxingDate?: string;
  }) => Order;
  updateOrderStatus: (orderId: string, status: OrderStatus) => void;
  updatePaymentStatus: (orderId: string, status: PaymentStatus) => void;
  recordOrderUnboxingDate: (orderId: string, unboxingDate: string) => void;
  cancelOrder: (orderId: string) => void;
  deleteOrder: (orderId: string) => void;
  clearAllOrders: () => void;

  inquiries: CustomerInquiry[];
  submitInquiry: (data: {
    name: string;
    email: string;
    phone: string;
    inquiryType: string;
    message: string;
  }) => CustomerInquiry;
  updateInquiryStatus: (id: string, status: CustomerInquiry['status']) => void;
  deleteInquiry: (id: string) => void;

  settings: SiteSettings;
  updateSettings: (newSettings: Partial<SiteSettings>) => void;

  cartOpen: boolean;
  setCartOpen: (open: boolean) => void;

  searchOpen: boolean;
  setSearchOpen: (open: boolean) => void;

  currentPath: string;
  navigate: (path: string) => void;

  isAdmin: boolean;
  loginAdmin: (passkey: string) => boolean;
  logoutAdmin: () => void;
}

const ShopContext = createContext<ShopContextType | undefined>(undefined);

const STORAGE_KEYS = {
  PRODUCTS: 'findo_products_v6',
  CART: 'findo_cart_v6',
  ORDERS: 'findo_orders_v6',
  INQUIRIES: 'findo_inquiries_v6',
  SETTINGS: 'findo_settings_v6',
  ADMIN_AUTH: 'findo_admin_auth_v6',
};

export const ShopProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [products, setProducts] = useState<Product[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.PRODUCTS);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // fallback
    }
    return INITIAL_PRODUCTS;
  });

  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.CART);
      if (saved) return JSON.parse(saved);
    } catch {
      // fallback
    }
    return [];
  });

  const [orders, setOrders] = useState<Order[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.ORDERS);
      if (saved) return JSON.parse(saved);
    } catch {
      // fallback
    }
    return [
      {
        id: 'FINDO-10428',
        createdAt: new Date(Date.now() - 3600000 * 24).toISOString(),
        customer: {
          fullName: 'Rahul Nair',
          mobileNumber: '+91 98470 11223',
          email: 'rahul.nair@example.com',
          houseBuilding: 'Shop 12, Centre Square',
          streetLocality: 'MG Road',
          city: 'Kochi',
          state: 'Kerala',
          pinCode: '682035',
        },
        items: [
          {
            productId: 'fan-35cm',
            name: '35 cm – 2 Blade 3D Hologram Fan',
            price: 3599,
            quantity: 1,
            image: '/assets/fan_2blade_35cm.png',
          },
        ],
        subtotal: 3599,
        shippingCharge: 0,
        codCharge: 0,
        warrantyCharge: 0,
        warranty: {
          selected: false,
          fee: 0,
          label: 'No Warranty',
          status: 'none',
        },
        total: 3599,
        paymentMethod: 'razorpay',
        paymentStatus: 'paid',
        orderStatus: 'confirmed',
        transactionId: 'pay_RzpDemo994218',
      },
    ];
  });

  const [inquiries, setInquiries] = useState<CustomerInquiry[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.INQUIRIES);
      if (saved) return JSON.parse(saved);
    } catch {
      // fallback
    }
    return [];
  });

  const [settings, setSettings] = useState<SiteSettings>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.SETTINGS);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (!parsed.showcaseVideoUrl || parsed.showcaseVideoUrl === '/assets/fan_video.mp4') {
          parsed.showcaseVideoUrl = '/assets/findo_demo.mp4';
        }
        return { ...INITIAL_SETTINGS, ...parsed };
      }
    } catch {
      // fallback
    }
    return INITIAL_SETTINGS;
  });

  const [cartOpen, setCartOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [isAdmin, setIsAdmin] = useState(() => {
    return localStorage.getItem(STORAGE_KEYS.ADMIN_AUTH) === 'true';
  });

  const [currentPath, setCurrentPath] = useState(() => {
    if (typeof window !== 'undefined') {
      const path = window.location.pathname;
      return path && path.length > 0 ? path : '/';
    }
    return '/';
  });

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(window.location.pathname || '/');
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Optional Supabase remote load when configured
  useEffect(() => {
    const url = settings.supabaseUrl?.trim();
    const anonKey = settings.supabaseAnonKey?.trim();
    if (!url || !anonKey) return;

    const cfg = { url, anonKey };
    (async () => {
      const [remoteProducts, remoteOrders, remoteInquiries, remoteSettings] = await Promise.all([
        fetchTableFromSupabase<Product>(cfg, 'findo_products'),
        fetchTableFromSupabase<Order>(cfg, 'findo_orders'),
        fetchTableFromSupabase<CustomerInquiry>(cfg, 'findo_inquiries'),
        fetchTableFromSupabase<SiteSettings>(cfg, 'findo_settings'),
      ]);
      if (remoteProducts && remoteProducts.length > 0) setProducts(remoteProducts);
      if (remoteOrders && remoteOrders.length > 0) setOrders(remoteOrders);
      if (remoteInquiries && remoteInquiries.length > 0) setInquiries(remoteInquiries);
      if (remoteSettings && remoteSettings[0]) setSettings((prev) => ({ ...prev, ...remoteSettings[0] }));
    })();
  }, [settings.supabaseUrl, settings.supabaseAnonKey]);

  const navigate = (path: string) => {
    setCurrentPath(path);
    window.history.pushState({}, '', path);
    window.scrollTo({ top: 0 });
  };

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(products));
    } catch {
      // ignore
    }
  }, [products]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(cart));
    } catch {
      // ignore
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(orders));
    } catch {
      // ignore
    }
  }, [orders]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.INQUIRIES, JSON.stringify(inquiries));
    } catch {
      // ignore
    }
  }, [inquiries]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(settings));
    } catch {
      // ignore
    }
  }, [settings]);

  const getSupabaseCfg = () => {
    const url = settings.supabaseUrl?.trim();
    const anonKey = settings.supabaseAnonKey?.trim();
    return url && anonKey ? { url, anonKey } : null;
  };

  const getProduct = (id: string) => products.find((p) => p.id === id);

  const updateProduct = (updated: Product) => {
    setProducts((prev) => prev.map((p) => (p.id === updated.id ? updated : p)));
    const cfg = getSupabaseCfg();
    if (cfg) syncStateToSupabase(cfg, 'findo_products', [{ id: updated.id, data: updated }]);
  };

  const addProduct = (product: Product) => {
    setProducts((prev) => [...prev, product]);
    const cfg = getSupabaseCfg();
    if (cfg) syncStateToSupabase(cfg, 'findo_products', [{ id: product.id, data: product }]);
  };

  const deleteProduct = (productId: string) => {
    setProducts((prev) => prev.filter((p) => p.id !== productId));
  };

  const resetProductsToDefault = () => {
    setProducts(INITIAL_PRODUCTS);
    const cfg = getSupabaseCfg();
    if (cfg) {
      syncStateToSupabase(
        cfg,
        'findo_products',
        INITIAL_PRODUCTS.map((p) => ({ id: p.id, data: p }))
      );
    }
  };

  const addToCart = (productId: string, quantity = 1) => {
    const targetProduct = products.find((p) => p.id === productId);
    if (!targetProduct || !targetProduct.isActive || targetProduct.stock <= 0) return;

    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === productId);
      if (existing) {
        const newQty = Math.min(existing.quantity + quantity, targetProduct.stock);
        return prev.map((item) =>
          item.product.id === productId ? { ...item, quantity: newQty } : item
        );
      }
      return [...prev, { product: targetProduct, quantity: Math.min(quantity, targetProduct.stock) }];
    });

    setCartOpen(true);
  };

  const removeFromCart = (productId: string) => {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const updateCartQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    const targetProduct = products.find((p) => p.id === productId);
    const maxStock = targetProduct ? targetProduct.stock : 99;
    const finalQty = Math.min(quantity, maxStock);

    setCart((prev) =>
      prev.map((item) =>
        item.product.id === productId ? { ...item, quantity: finalQty } : item
      )
    );
  };

  const clearCart = () => setCart([]);

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartSubtotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  const createOrder = (data: {
    customer: CustomerDetails;
    paymentMethod: PaymentMethod;
    transactionId?: string;
    paymentStatus?: PaymentStatus;
    warrantySelected?: boolean;
    unboxingDate?: string;
  }): Order => {
    const orderId = `FINDO-${Math.floor(10000 + Math.random() * 90000)}`;
    const items = cart.map((item) => ({
      productId: item.product.id,
      name: item.product.name,
      price: item.product.price,
      quantity: item.quantity,
      image: item.product.images[0] || '',
    }));

    const subtotal = cartSubtotal;
    const shippingCharge = settings.deliveryCharge;
    const codCharge = data.paymentMethod === 'cod' ? (settings.codCharge ?? 69) : 0;
    const warrantySelected = Boolean(data.warrantySelected);
    const warrantyCharge = warrantySelected ? WARRANTY_FEE : 0;
    const resolvedPaymentStatus = data.paymentStatus ?? 'pending';
    const isPaid = resolvedPaymentStatus === 'paid';
    const cleanUnboxingDate = data.unboxingDate?.trim() || undefined;

    const warranty: WarrantyInfo = warrantySelected
      ? {
          selected: true,
          fee: WARRANTY_FEE,
          label: `1-Year Warranty (+₹${WARRANTY_FEE})`,
          status: isPaid ? 'active' : 'pending_payment',
          activatedAt: isPaid ? new Date().toISOString() : undefined,
          unboxingDate: cleanUnboxingDate,
          expiryDate:
            isPaid && cleanUnboxingDate
              ? calculateWarrantyExpiry(cleanUnboxingDate)
              : undefined,
        }
      : {
          selected: false,
          fee: 0,
          label: 'No Warranty',
          status: 'none',
        };

    const total = subtotal + shippingCharge + codCharge + warrantyCharge;

    const newOrder: Order = {
      id: orderId,
      createdAt: new Date().toISOString(),
      customer: data.customer,
      items,
      subtotal,
      shippingCharge,
      codCharge,
      warrantyCharge,
      warranty,
      total,
      paymentMethod: data.paymentMethod,
      paymentStatus: resolvedPaymentStatus,
      orderStatus: isPaid ? 'confirmed' : 'pending',
      transactionId:
        data.transactionId ||
        (data.paymentMethod === 'cod'
          ? undefined
          : `REF-${Date.now().toString(36).toUpperCase()}`),
    };

    setProducts((prev) =>
      prev.map((prod) => {
        const cartItem = cart.find((ci) => ci.product.id === prod.id);
        if (cartItem) {
          return { ...prod, stock: Math.max(0, prod.stock - cartItem.quantity) };
        }
        return prod;
      })
    );

    setOrders((prev) => [newOrder, ...prev]);
    const cfg = getSupabaseCfg();
    if (cfg) syncStateToSupabase(cfg, 'findo_orders', [{ id: newOrder.id, data: newOrder }]);
    clearCart();
    return newOrder;
  };

  const updateOrderStatus = (orderId: string, status: OrderStatus) => {
    setOrders((prev) => {
      const next = prev.map((o) => (o.id === orderId ? { ...o, orderStatus: status } : o));
      const updated = next.find((o) => o.id === orderId);
      const cfg = getSupabaseCfg();
      if (cfg && updated) syncStateToSupabase(cfg, 'findo_orders', [{ id: updated.id, data: updated }]);
      return next;
    });
  };

  const updatePaymentStatus = (orderId: string, status: PaymentStatus) => {
    setOrders((prev) => {
      const next = prev.map((o) => {
        if (o.id !== orderId) return o;
        let updatedWarranty = o.warranty;
        if (o.warranty?.selected) {
          if (status === 'paid') {
            updatedWarranty = {
              ...o.warranty,
              status: 'active',
              activatedAt: o.warranty.activatedAt || new Date().toISOString(),
              expiryDate: o.warranty.unboxingDate
                ? calculateWarrantyExpiry(o.warranty.unboxingDate)
                : o.warranty.expiryDate,
            };
          } else {
            updatedWarranty = {
              ...o.warranty,
              status: 'pending_payment',
              expiryDate: undefined,
            };
          }
        }
        return { ...o, paymentStatus: status, warranty: updatedWarranty };
      });
      const updated = next.find((o) => o.id === orderId);
      const cfg = getSupabaseCfg();
      if (cfg && updated) syncStateToSupabase(cfg, 'findo_orders', [{ id: updated.id, data: updated }]);
      return next;
    });
  };

  const recordOrderUnboxingDate = (orderId: string, unboxingDate: string) => {
    const cleanDate = unboxingDate.trim();
    setOrders((prev) => {
      const next = prev.map((o) => {
        if (o.id !== orderId || !o.warranty?.selected) return o;
        const isPaid = o.paymentStatus === 'paid';
        return {
          ...o,
          warranty: {
            ...o.warranty,
            unboxingDate: cleanDate || undefined,
            expiryDate:
              isPaid && cleanDate ? calculateWarrantyExpiry(cleanDate) : undefined,
          },
        };
      });
      const updated = next.find((o) => o.id === orderId);
      const cfg = getSupabaseCfg();
      if (cfg && updated) syncStateToSupabase(cfg, 'findo_orders', [{ id: updated.id, data: updated }]);
      return next;
    });
  };

  const cancelOrder = (orderId: string) => {
    updateOrderStatus(orderId, 'cancelled');
  };

  const deleteOrder = (orderId: string) => {
    setOrders((prev) => prev.filter((o) => o.id !== orderId));
    const cfg = getSupabaseCfg();
    if (cfg) deleteRecordFromSupabase(cfg, 'findo_orders', orderId);
  };

  const clearAllOrders = () => {
    setOrders([]);
    const cfg = getSupabaseCfg();
    if (cfg) clearTableInSupabase(cfg, 'findo_orders');
  };

  const submitInquiry = (data: {
    name: string;
    email: string;
    phone: string;
    inquiryType: string;
    message: string;
  }): CustomerInquiry => {
    const item: CustomerInquiry = {
      id: `INQ-${Math.floor(10000 + Math.random() * 90000)}`,
      createdAt: new Date().toISOString(),
      name: data.name,
      email: data.email,
      phone: data.phone,
      inquiryType: data.inquiryType,
      message: data.message,
      status: 'new',
    };
    setInquiries((prev) => [item, ...prev]);
    const cfg = getSupabaseCfg();
    if (cfg) syncStateToSupabase(cfg, 'findo_inquiries', [{ id: item.id, data: item }]);
    return item;
  };

  const updateInquiryStatus = (id: string, status: CustomerInquiry['status']) => {
    setInquiries((prev) => {
      const next = prev.map((inq) => (inq.id === id ? { ...inq, status } : inq));
      const updated = next.find((inq) => inq.id === id);
      const cfg = getSupabaseCfg();
      if (cfg && updated) syncStateToSupabase(cfg, 'findo_inquiries', [{ id: updated.id, data: updated }]);
      return next;
    });
  };

  const deleteInquiry = (id: string) => {
    setInquiries((prev) => prev.filter((inq) => inq.id !== id));
    const cfg = getSupabaseCfg();
    if (cfg) deleteRecordFromSupabase(cfg, 'findo_inquiries', id);
  };

  const updateSettings = (newSettings: Partial<SiteSettings>) => {
    setSettings((prev) => {
      const merged = { ...prev, ...newSettings };
      const url = merged.supabaseUrl?.trim();
      const anonKey = merged.supabaseAnonKey?.trim();
      if (url && anonKey) {
        syncStateToSupabase({ url, anonKey }, 'findo_settings', [{ id: 'global', data: merged }]);
      }
      return merged;
    });
  };

  const loginAdmin = (passkey: string): boolean => {
    if (passkey === settings.adminPasskey) {
      setIsAdmin(true);
      localStorage.setItem(STORAGE_KEYS.ADMIN_AUTH, 'true');
      return true;
    }
    return false;
  };

  const logoutAdmin = () => {
    setIsAdmin(false);
    localStorage.removeItem(STORAGE_KEYS.ADMIN_AUTH);
  };

  return (
    <ShopContext.Provider
      value={{
        products,
        getProduct,
        updateProduct,
        addProduct,
        deleteProduct,
        resetProductsToDefault,
        cart,
        addToCart,
        removeFromCart,
        updateCartQuantity,
        clearCart,
        cartCount,
        cartSubtotal,
        orders,
        createOrder,
        updateOrderStatus,
        updatePaymentStatus,
        recordOrderUnboxingDate,
        cancelOrder,
        deleteOrder,
        clearAllOrders,
        inquiries,
        submitInquiry,
        updateInquiryStatus,
        deleteInquiry,
        settings,
        updateSettings,
        cartOpen,
        setCartOpen,
        searchOpen,
        setSearchOpen,
        currentPath,
        navigate,
        isAdmin,
        loginAdmin,
        logoutAdmin,
      }}
    >
      {children}
    </ShopContext.Provider>
  );
};

export const useShop = () => {
  const context = useContext(ShopContext);
  if (!context) {
    throw new Error('useShop must be used within a ShopProvider');
  }
  return context;
};
