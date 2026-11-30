import React, { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import type { Product, CartItem, Order, SiteSettings, OrderStatus, PaymentStatus, CustomerDetails, PaymentMethod } from '../types';
import { INITIAL_PRODUCTS, INITIAL_SETTINGS } from '../data/initialData';
import { playClick, playChime, playSwell, isSoundEnabled, setSoundEnabled } from '../utils/sound';

interface ShopContextType {
  products: Product[];
  getProduct: (id: string) => Product | undefined;
  updateProduct: (product: Product) => void;
  resetProductsToDefault: () => void;
  
  cart: CartItem[];
  addToCart: (productId: 'fan' | 'spotlight', quantity?: number) => void;
  removeFromCart: (productId: string) => void;
  updateCartQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  cartCount: number;
  cartSubtotal: number;
  
  orders: Order[];
  createOrder: (data: { customer: CustomerDetails; paymentMethod: PaymentMethod }) => Order;
  updateOrderStatus: (orderId: string, status: OrderStatus) => void;
  updatePaymentStatus: (orderId: string, status: PaymentStatus) => void;
  cancelOrder: (orderId: string) => void;
  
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

  soundActive: boolean;
  toggleSound: () => void;

  theme: 'light' | 'dark';
  toggleTheme: () => void;
}

const ShopContext = createContext<ShopContextType | undefined>(undefined);

const STORAGE_KEYS = {
  PRODUCTS: 'trendooox_products_v3',
  CART: 'trendooox_cart_v3',
  ORDERS: 'trendooox_orders_v3',
  SETTINGS: 'trendooox_settings_v3',
  ADMIN_AUTH: 'trendooox_admin_auth_v3',
  THEME: 'trendooox_theme_v3',
};

export const ShopProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  // Theme state: defaults to 'light' to match the user's uploaded Neumorphism screenshot
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem(STORAGE_KEYS.THEME);
      if (stored === 'dark' || stored === 'light') return stored;
    }
    return 'light';
  });

  useEffect(() => {
    if (typeof document !== 'undefined') {
      if (theme === 'dark') {
        document.documentElement.setAttribute('data-theme', 'dark');
      } else {
        document.documentElement.removeAttribute('data-theme');
      }
      localStorage.setItem(STORAGE_KEYS.THEME, theme);
    }
  }, [theme]);

  const toggleTheme = () => {
    playClick();
    setTheme(prev => (prev === 'light' ? 'dark' : 'light'));
  };

  // Products state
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

  // Cart state
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.CART);
      if (saved) return JSON.parse(saved);
    } catch {
      // fallback
    }
    return [];
  });

  // Orders state
  const [orders, setOrders] = useState<Order[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.ORDERS);
      if (saved) return JSON.parse(saved);
    } catch {
      // fallback
    }
    return [
      {
        id: 'EKORE-94812',
        createdAt: new Date(Date.now() - 3600000 * 48).toISOString(),
        customer: {
          fullName: 'Arjun Mehta',
          mobileNumber: '+91 98201 54321',
          email: 'arjun.mehta@example.com',
          houseBuilding: 'Penthouse 14B, Luminara Tower',
          streetLocality: 'Golf Course Extension Road',
          city: 'Gurugram',
          state: 'Haryana',
          pinCode: '122002',
        },
        items: [
          {
            productId: 'fan',
            name: 'TRENDOOOX Premium 4-Blade X-Design LED Ceiling Fan',
            price: 18999,
            quantity: 1,
            image: '/assets/fan_x_front.png',
          },
        ],
        subtotal: 18999,
        shippingCharge: 0,
        total: 18999,
        paymentMethod: 'upi',
        paymentStatus: 'paid',
        orderStatus: 'shipped',
        transactionId: 'UPI-REF-9921820491',
      },
    ];
  });

  // Settings state
  const [settings, setSettings] = useState<SiteSettings>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.SETTINGS);
      if (saved) return JSON.parse(saved);
    } catch {
      // fallback
    }
    return INITIAL_SETTINGS;
  });

  // UI state
  const [cartOpen, setCartOpenState] = useState(false);
  const [searchOpen, setSearchOpenState] = useState(false);
  const [isAdmin, setIsAdmin] = useState(() => {
    return localStorage.getItem(STORAGE_KEYS.ADMIN_AUTH) === 'true';
  });
  const [soundActive, setSoundActive] = useState(() => isSoundEnabled());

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

  const navigate = (path: string) => {
    playClick();
    setCurrentPath(path);
    window.history.pushState({}, '', path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(products));
    } catch {
      // fallback
    }
  }, [products]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(cart));
    } catch {
      // fallback
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(orders));
    } catch {
      // fallback
    }
  }, [orders]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(settings));
    } catch {
      // fallback
    }
  }, [settings]);

  const toggleSound = () => {
    const next = !soundActive;
    setSoundActive(next);
    setSoundEnabled(next);
    if (next) playChime();
  };

  const setCartOpen = (open: boolean) => {
    if (open) playSwell();
    else playClick();
    setCartOpenState(open);
  };

  const setSearchOpen = (open: boolean) => {
    if (open) playSwell();
    else playClick();
    setSearchOpenState(open);
  };

  const getProduct = (id: string) => {
    return products.find(p => p.id === id);
  };

  const updateProduct = (updated: Product) => {
    setProducts(prev => prev.map(p => (p.id === updated.id ? updated : p)));
    playClick();
  };

  const resetProductsToDefault = () => {
    setProducts(INITIAL_PRODUCTS);
    playClick();
  };

  const addToCart = (productId: 'fan' | 'spotlight', quantity = 1) => {
    const targetProduct = products.find(p => p.id === productId);
    if (!targetProduct || !targetProduct.isActive || targetProduct.stock <= 0) return;

    setCart(prev => {
      const existing = prev.find(item => item.product.id === productId);
      if (existing) {
        const newQty = Math.min(existing.quantity + quantity, targetProduct.stock);
        return prev.map(item =>
          item.product.id === productId ? { ...item, quantity: newQty } : item
        );
      }
      return [...prev, { product: targetProduct, quantity: Math.min(quantity, targetProduct.stock) }];
    });

    playChime();
    setCartOpenState(true);
  };

  const removeFromCart = (productId: string) => {
    playClick();
    setCart(prev => prev.filter(item => item.product.id !== productId));
  };

  const updateCartQuantity = (productId: string, quantity: number) => {
    playClick();
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    const targetProduct = products.find(p => p.id === productId);
    const maxStock = targetProduct ? targetProduct.stock : 99;
    const finalQty = Math.min(quantity, maxStock);

    setCart(prev =>
      prev.map(item =>
        item.product.id === productId ? { ...item, quantity: finalQty } : item
      )
    );
  };

  const clearCart = () => {
    setCart([]);
  };

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartSubtotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  const createOrder = (data: { customer: CustomerDetails; paymentMethod: PaymentMethod }): Order => {
    const orderId = `EKORE-${Math.floor(10000 + Math.random() * 90000)}`;
    const items = cart.map(item => ({
      productId: item.product.id,
      name: item.product.name,
      price: item.product.price,
      quantity: item.quantity,
      image: item.product.images[0] || '',
    }));

    const subtotal = cartSubtotal;
    const shippingCharge = settings.deliveryCharge;
    const total = subtotal + shippingCharge;

    const newOrder: Order = {
      id: orderId,
      createdAt: new Date().toISOString(),
      customer: data.customer,
      items,
      subtotal,
      shippingCharge,
      total,
      paymentMethod: data.paymentMethod,
      paymentStatus: data.paymentMethod === 'cod' ? 'pending' : 'paid',
      orderStatus: 'confirmed',
      transactionId: data.paymentMethod === 'cod' ? undefined : `TXN-${Date.now().toString(36).toUpperCase()}`,
    };

    setProducts(prev =>
      prev.map(prod => {
        const cartItem = cart.find(ci => ci.product.id === prod.id);
        if (cartItem) {
          return { ...prod, stock: Math.max(0, prod.stock - cartItem.quantity) };
        }
        return prod;
      })
    );

    setOrders(prev => [newOrder, ...prev]);
    clearCart();
    playChime();
    return newOrder;
  };

  const updateOrderStatus = (orderId: string, status: OrderStatus) => {
    playClick();
    setOrders(prev =>
      prev.map(o => (o.id === orderId ? { ...o, orderStatus: status } : o))
    );
  };

  const updatePaymentStatus = (orderId: string, status: PaymentStatus) => {
    playClick();
    setOrders(prev =>
      prev.map(o => (o.id === orderId ? { ...o, paymentStatus: status } : o))
    );
  };

  const cancelOrder = (orderId: string) => {
    playClick();
    updateOrderStatus(orderId, 'cancelled');
  };

  const updateSettings = (newSettings: Partial<SiteSettings>) => {
    playClick();
    setSettings(prev => ({ ...prev, ...newSettings }));
  };

  const loginAdmin = (passkey: string): boolean => {
    if (passkey === settings.adminPasskey) {
      setIsAdmin(true);
      localStorage.setItem(STORAGE_KEYS.ADMIN_AUTH, 'true');
      playChime();
      return true;
    }
    return false;
  };

  const logoutAdmin = () => {
    setIsAdmin(false);
    localStorage.removeItem(STORAGE_KEYS.ADMIN_AUTH);
    playClick();
  };

  return (
    <ShopContext.Provider
      value={{
        products,
        getProduct,
        updateProduct,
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
        cancelOrder,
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
        soundActive,
        toggleSound,
        theme,
        toggleTheme,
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
