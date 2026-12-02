import React, { useState } from 'react';
import { useShop } from '../context/ShopContext';
import type { Product, OrderStatus, PaymentStatus } from '../types';
import {
  Shield,
  Package,
  ShoppingCart,
  Sliders,
  LogOut,
  Save,
  RotateCcw,
  CheckCircle2,
  MessageCircle,
  ArrowLeft,
  Download,
  AlertTriangle,
  Plus,
  Trash2,
} from 'lucide-react';

export const AdminDashboard: React.FC = () => {
  const {
    products,
    updateProduct,
    addProduct,
    deleteProduct,
    resetProductsToDefault,
    orders,
    updateOrderStatus,
    updatePaymentStatus,
    cancelOrder,
    settings,
    updateSettings,
    isAdmin,
    loginAdmin,
    logoutAdmin,
    navigate,
  } = useShop();

  const [passkeyInput, setPasskeyInput] = useState('');
  const [loginError, setLoginError] = useState(false);
  const [activeTab, setActiveTab] = useState<'products' | 'orders' | 'settings'>('products');
  const [saveSuccessMsg, setSaveSuccessMsg] = useState('');

  const [selectedProduct, setSelectedProduct] = useState<Product>(products[0]);
  const [localSettings, setLocalSettings] = useState(settings);
  const [orderFilter, setOrderFilter] = useState<string>('all');

  const brandName = settings.brandName || 'FINDO';

  const showNotification = (msg: string) => {
    setSaveSuccessMsg(msg);
    setTimeout(() => setSaveSuccessMsg(''), 3500);
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const success = loginAdmin(passkeyInput);
    if (!success) {
      setLoginError(true);
    } else {
      setLoginError(false);
      setPasskeyInput('');
    }
  };

  const handleProductSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateProduct(selectedProduct);
    showNotification(`Saved changes to "${selectedProduct.name}".`);
  };

  const handleAddNewProduct = () => {
    const newId = `product-${Date.now()}`;
    const created: Product = {
      id: newId,
      name: `${brandName} New Product`,
      tagline: 'Short product tagline',
      power: '35W',
      shortDescription: 'Brief product description.',
      fullDescription: 'Full product description and technical details.',
      price: 5999,
      originalPrice: 7999,
      stock: 10,
      isActive: true,
      images: ['/assets/fan_x_front.png'],
      specifications: [{ label: 'Warranty', value: '1 Year Official Warranty' }],
      highlights: ['Ready to ship across India'],
    };
    addProduct(created);
    setSelectedProduct(created);
    showNotification('Added new product. Edit its details on the right.');
  };

  const handleSettingsSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateSettings(localSettings);
    showNotification('Store & Razorpay settings saved.');
  };

  const handleWhatsAppCustomer = (order: typeof orders[0]) => {
    const phone = order.customer.mobileNumber.replace(/[^0-9]/g, '');
    const msg = `Hello ${order.customer.fullName}, update regarding your ${brandName} order ${order.id} (Total: Rs.${order.total.toLocaleString('en-IN')}). Current status: ${order.orderStatus.toUpperCase()}.`;
    window.open(`https://wa.me/${phone}?text=${encodeURIComponent(msg)}`, '_blank');
  };

  const filteredOrders = orders.filter((o) => {
    if (orderFilter === 'all') return true;
    return o.orderStatus === orderFilter;
  });

  const totalRevenue = orders
    .filter((o) => o.paymentStatus === 'paid' && o.orderStatus !== 'cancelled')
    .reduce((sum, o) => sum + o.total, 0);

  const pendingOrders = orders.filter((o) => o.orderStatus === 'pending' || o.orderStatus === 'confirmed').length;
  const totalStock = products.reduce((sum, p) => sum + p.stock, 0);

  if (!isAdmin) {
    return (
      <div className="min-h-screen py-16 px-4 flex items-center justify-center bg-slate-50">
        <div className="w-full max-w-md rounded-2xl bg-white border border-slate-200 p-8 shadow-sm text-left">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-11 h-11 rounded-xl bg-slate-900 text-white flex items-center justify-center">
              <Shield className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#16A34A]">
                {brandName} Admin
              </span>
              <h1 className="text-xl font-extrabold text-[#0F1619]">Admin Panel Login</h1>
            </div>
          </div>

          <p className="text-xs text-slate-600 mb-5 leading-relaxed">
            Sign in to manage products, track customer orders, and configure Razorpay &amp; domain settings.
          </p>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Admin Password
              </label>
              <input
                type="password"
                placeholder="Enter password (default: admin123)"
                value={passkeyInput}
                onChange={(e) => setPasskeyInput(e.target.value)}
                autoFocus
                className="w-full border border-slate-300 rounded-lg px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-slate-900"
              />
              {loginError && (
                <p className="text-xs text-red-600 mt-1.5 font-medium flex items-center gap-1">
                  <AlertTriangle className="w-3.5 h-3.5" />
                  <span>Incorrect password. Default: admin123</span>
                </p>
              )}
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-lg bg-slate-900 hover:bg-slate-800 text-white font-semibold text-sm cursor-pointer"
            >
              Sign In
            </button>
          </form>

          <div className="mt-5 pt-4 border-t border-slate-200 flex items-center justify-between text-xs text-slate-500">
            <span>Default password: <code className="text-slate-900 font-bold">admin123</code></span>
            <button
              onClick={() => navigate('/')}
              className="hover:text-slate-900 cursor-pointer flex items-center gap-1"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Store</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 py-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-left">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-200 mb-8">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-[#16A34A]">
            {brandName} Admin Dashboard
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0F1619] mt-0.5">
            Store Management
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {saveSuccessMsg && (
            <div className="px-3.5 py-2 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-semibold flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4" />
              <span>{saveSuccessMsg}</span>
            </div>
          )}

          <button
            onClick={() => navigate('/')}
            className="px-4 py-2 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-700 cursor-pointer"
          >
            View Store
          </button>

          <button
            onClick={logoutAdmin}
            className="px-4 py-2 rounded-lg border border-red-200 bg-white text-red-600 hover:bg-red-50 text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Log Out</span>
          </button>
        </div>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <div className="p-4 sm:p-5 rounded-xl bg-white border border-slate-200">
          <span className="text-xs text-slate-500 block mb-1">Paid Revenue</span>
          <span className="text-xl sm:text-2xl font-extrabold text-slate-900">
            ₹{totalRevenue.toLocaleString('en-IN')}
          </span>
        </div>
        <div className="p-4 sm:p-5 rounded-xl bg-white border border-slate-200">
          <span className="text-xs text-slate-500 block mb-1">Total Orders</span>
          <span className="text-xl sm:text-2xl font-extrabold text-slate-900">{orders.length}</span>
        </div>
        <div className="p-4 sm:p-5 rounded-xl bg-white border border-slate-200">
          <span className="text-xs text-slate-500 block mb-1">Active Orders</span>
          <span className="text-xl sm:text-2xl font-extrabold text-[#16A34A]">{pendingOrders}</span>
        </div>
        <div className="p-4 sm:p-5 rounded-xl bg-white border border-slate-200">
          <span className="text-xs text-slate-500 block mb-1">Total Stock</span>
          <span className="text-xl sm:text-2xl font-extrabold text-slate-900">{totalStock} units</span>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 mb-8">
        <button
          onClick={() => setActiveTab('products')}
          className={`px-4 py-2.5 rounded-lg text-xs sm:text-sm font-semibold flex items-center gap-2 cursor-pointer ${
            activeTab === 'products'
              ? 'bg-slate-900 text-white'
              : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-100'
          }`}
        >
          <Package className="w-4 h-4" />
          <span>Products ({products.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('orders')}
          className={`px-4 py-2.5 rounded-lg text-xs sm:text-sm font-semibold flex items-center gap-2 cursor-pointer ${
            activeTab === 'orders'
              ? 'bg-slate-900 text-white'
              : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-100'
          }`}
        >
          <ShoppingCart className="w-4 h-4" />
          <span>Orders ({orders.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('settings')}
          className={`px-4 py-2.5 rounded-lg text-xs sm:text-sm font-semibold flex items-center gap-2 cursor-pointer ${
            activeTab === 'settings'
              ? 'bg-slate-900 text-white'
              : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-100'
          }`}
        >
          <Sliders className="w-4 h-4" />
          <span>Razorpay, Domain &amp; Settings</span>
        </button>
      </div>

      {/* TAB 1: PRODUCTS */}
      {activeTab === 'products' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-4 space-y-3">
            <div className="flex items-center justify-between mb-1">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Catalogue
              </h3>
              <button
                onClick={handleAddNewProduct}
                className="px-3 py-1.5 rounded-lg bg-slate-900 text-white text-xs font-semibold flex items-center gap-1 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Product</span>
              </button>
            </div>

            {products.map((p) => {
              const isSelected = selectedProduct.id === p.id;
              return (
                <div
                  key={p.id}
                  onClick={() => setSelectedProduct(p)}
                  className={`p-3.5 rounded-xl flex items-center gap-3 cursor-pointer border ${
                    isSelected
                      ? 'bg-white border-slate-900 ring-1 ring-slate-900'
                      : 'bg-white border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <div className="w-12 h-12 rounded-lg bg-slate-50 border border-slate-200 p-1 shrink-0 flex items-center justify-center">
                    <img src={p.images[0]} alt="" className="w-full h-full object-contain" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-sm font-bold text-[#0F1619] truncate">{p.name}</h4>
                    <p className="text-xs text-[#15803D] font-semibold">
                      ₹{p.price.toLocaleString('en-IN')} • Stock: {p.stock}
                    </p>
                  </div>
                </div>
              );
            })}

            <button
              onClick={() => {
                resetProductsToDefault();
                setSelectedProduct(products[0]);
                showNotification('Reset products to default FINDO catalogue.');
              }}
              className="w-full py-2.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-600 flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Default Products</span>
            </button>
          </div>

          <div className="lg:col-span-8">
            <form
              onSubmit={handleProductSave}
              className="p-5 sm:p-7 rounded-2xl bg-white border border-slate-200 space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4">
                <h3 className="text-lg font-bold text-slate-900">{selectedProduct.name}</h3>
                <div className="flex items-center gap-4">
                  <label className="text-xs font-semibold text-slate-700 flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={selectedProduct.isActive}
                      onChange={(e) =>
                        setSelectedProduct({ ...selectedProduct, isActive: e.target.checked })
                      }
                      className="accent-slate-900 w-4 h-4"
                    />
                    <span>Visible in Store</span>
                  </label>
                  {products.length > 1 && (
                    <button
                      type="button"
                      onClick={() => {
                        deleteProduct(selectedProduct.id);
                        const remaining = products.filter((p) => p.id !== selectedProduct.id);
                        if (remaining[0]) setSelectedProduct(remaining[0]);
                        showNotification('Product removed.');
                      }}
                      className="text-xs text-red-600 hover:underline flex items-center gap-1 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Delete</span>
                    </button>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Product Name
                  </label>
                  <input
                    type="text"
                    value={selectedProduct.name}
                    onChange={(e) => setSelectedProduct({ ...selectedProduct, name: e.target.value })}
                    className="w-full border border-slate-300 rounded-lg px-3.5 py-2 text-sm text-slate-900"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Tagline
                  </label>
                  <input
                    type="text"
                    value={selectedProduct.tagline}
                    onChange={(e) =>
                      setSelectedProduct({ ...selectedProduct, tagline: e.target.value })
                    }
                    className="w-full border border-slate-300 rounded-lg px-3.5 py-2 text-sm text-slate-900"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Price (INR ₹)
                  </label>
                  <input
                    type="number"
                    value={selectedProduct.price}
                    onChange={(e) =>
                      setSelectedProduct({ ...selectedProduct, price: Number(e.target.value) })
                    }
                    className="w-full border border-slate-300 rounded-lg px-3.5 py-2 text-sm text-slate-900 font-bold"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    MRP (INR ₹)
                  </label>
                  <input
                    type="number"
                    value={selectedProduct.originalPrice || ''}
                    onChange={(e) =>
                      setSelectedProduct({
                        ...selectedProduct,
                        originalPrice: Number(e.target.value),
                      })
                    }
                    className="w-full border border-slate-300 rounded-lg px-3.5 py-2 text-sm text-slate-900"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Stock Quantity
                  </label>
                  <input
                    type="number"
                    value={selectedProduct.stock}
                    onChange={(e) =>
                      setSelectedProduct({ ...selectedProduct, stock: Number(e.target.value) })
                    }
                    className="w-full border border-slate-300 rounded-lg px-3.5 py-2 text-sm text-slate-900 font-bold"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Spec / Power Badge
                  </label>
                  <input
                    type="text"
                    value={selectedProduct.power || ''}
                    onChange={(e) =>
                      setSelectedProduct({ ...selectedProduct, power: e.target.value })
                    }
                    className="w-full border border-slate-300 rounded-lg px-3.5 py-2 text-sm text-slate-900"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Product Image
                  </label>
                  <div className="flex flex-wrap gap-2 mb-2">
                    {[
                      { label: '35cm 2-Blade Fan', url: '/assets/fan_2blade_35cm.png' },
                      { label: '4-Blade Fan Front', url: '/assets/fan_x_front.png' },
                      { label: 'Fan Side Angle', url: '/assets/fan_side_angle.png' },
                      { label: '35W Spotlight', url: '/assets/spotlight_main.png' },
                    ].map((preset) => (
                      <button
                        key={preset.url}
                        type="button"
                        onClick={() =>
                          setSelectedProduct({
                            ...selectedProduct,
                            images: [preset.url, ...selectedProduct.images.filter((i) => i !== preset.url)],
                          })
                        }
                        className={`px-2.5 py-1 rounded-md text-xs font-medium border cursor-pointer ${
                          selectedProduct.images[0] === preset.url
                            ? 'bg-[#0F1619] text-white border-[#0F1619]'
                            : 'bg-slate-50 text-slate-700 border-slate-300 hover:bg-slate-100'
                        }`}
                      >
                        {preset.label}
                      </button>
                    ))}
                  </div>
                  <input
                    type="text"
                    value={selectedProduct.images[0] || ''}
                    onChange={(e) =>
                      setSelectedProduct({
                        ...selectedProduct,
                        images: [e.target.value, ...selectedProduct.images.slice(1)],
                      })
                    }
                    placeholder="/assets/fan_2blade_35cm.png"
                    className="w-full border border-slate-300 rounded-lg px-3.5 py-2 text-xs font-mono text-slate-900"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Short Description
                  </label>
                  <textarea
                    rows={2}
                    value={selectedProduct.shortDescription}
                    onChange={(e) =>
                      setSelectedProduct({
                        ...selectedProduct,
                        shortDescription: e.target.value,
                      })
                    }
                    className="w-full border border-slate-300 rounded-lg px-3.5 py-2 text-sm text-slate-900"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Full Description
                  </label>
                  <textarea
                    rows={3}
                    value={selectedProduct.fullDescription}
                    onChange={(e) =>
                      setSelectedProduct({
                        ...selectedProduct,
                        fullDescription: e.target.value,
                      })
                    }
                    className="w-full border border-slate-300 rounded-lg px-3.5 py-2 text-sm text-slate-900"
                  />
                </div>
              </div>

              <div className="pt-3 border-t border-slate-200 flex justify-end">
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white font-semibold text-sm flex items-center gap-2 cursor-pointer"
                >
                  <Save className="w-4 h-4" />
                  <span>Save Product</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* TAB 2: ORDERS */}
      {activeTab === 'orders' && (
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-1.5">
              {['all', 'pending', 'confirmed', 'shipped', 'delivered', 'cancelled'].map((f) => (
                <button
                  key={f}
                  onClick={() => setOrderFilter(f)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold uppercase cursor-pointer ${
                    orderFilter === f
                      ? 'bg-slate-900 text-white'
                      : 'bg-white border border-slate-200 text-slate-600'
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>

            <button
              onClick={() => {
                const dataStr =
                  'data:text/json;charset=utf-8,' +
                  encodeURIComponent(JSON.stringify(orders, null, 2));
                const a = document.createElement('a');
                a.href = dataStr;
                a.download = `findo_orders_${Date.now()}.json`;
                a.click();
                showNotification('Orders exported.');
              }}
              className="px-4 py-2 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-700 flex items-center gap-2 cursor-pointer self-start sm:self-auto"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export Orders JSON</span>
            </button>
          </div>

          {filteredOrders.length === 0 ? (
            <div className="text-center py-14 rounded-2xl bg-white border border-slate-200 text-slate-500 text-sm">
              No orders found.
            </div>
          ) : (
            <div className="space-y-4">
              {filteredOrders.map((ord) => (
                <div
                  key={ord.id}
                  className="p-5 sm:p-6 rounded-2xl bg-white border border-slate-200 space-y-4"
                >
                  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 pb-4 border-b border-slate-200">
                    <div>
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="text-base font-bold font-mono text-slate-900">{ord.id}</span>
                        <span className="text-xs text-slate-500">
                          {new Date(ord.createdAt).toLocaleString('en-IN')}
                        </span>
                        <span
                          className={`px-2 py-0.5 rounded-full text-[11px] font-semibold uppercase ${
                            ord.paymentStatus === 'paid'
                              ? 'bg-emerald-50 text-emerald-700'
                              : 'bg-amber-50 text-amber-700'
                          }`}
                        >
                          {ord.paymentMethod} • {ord.paymentStatus}
                        </span>
                        {ord.transactionId && (
                          <span className="text-[11px] font-mono text-slate-500">
                            Ref: {ord.transactionId}
                          </span>
                        )}
                      </div>
                      <div className="text-xs font-medium text-slate-700 mt-1">
                        {ord.customer.fullName} • {ord.customer.mobileNumber} • {ord.customer.city},{' '}
                        {ord.customer.state}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        onClick={() => handleWhatsAppCustomer(ord)}
                        className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
                      >
                        <MessageCircle className="w-3.5 h-3.5" />
                        <span>WhatsApp</span>
                      </button>

                      <select
                        value={ord.orderStatus}
                        onChange={(e) => {
                          updateOrderStatus(ord.id, e.target.value as OrderStatus);
                          showNotification(`Order ${ord.id} updated.`);
                        }}
                        className="bg-slate-50 border border-slate-300 text-xs font-semibold rounded-lg px-2.5 py-1.5 text-slate-900"
                      >
                        <option value="pending">Pending</option>
                        <option value="confirmed">Confirmed</option>
                        <option value="shipped">Shipped</option>
                        <option value="delivered">Delivered</option>
                        <option value="cancelled">Cancelled</option>
                      </select>

                      <select
                        value={ord.paymentStatus}
                        onChange={(e) => {
                          updatePaymentStatus(ord.id, e.target.value as PaymentStatus);
                          showNotification(`Payment status updated.`);
                        }}
                        className="bg-slate-50 border border-slate-300 text-xs font-semibold rounded-lg px-2.5 py-1.5 text-slate-900"
                      >
                        <option value="paid">Paid</option>
                        <option value="pending">Pending</option>
                        <option value="refunded">Refunded</option>
                      </select>

                      {ord.orderStatus !== 'cancelled' && (
                        <button
                          onClick={() => {
                            cancelOrder(ord.id);
                            showNotification(`Order ${ord.id} cancelled.`);
                          }}
                          className="px-3 py-1.5 rounded-lg border border-red-200 text-red-600 hover:bg-red-50 text-xs font-semibold cursor-pointer"
                        >
                          Cancel
                        </button>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      {ord.items.map((it, i) => (
                        <div
                          key={i}
                          className="flex items-center gap-3 text-xs bg-slate-50 p-2.5 rounded-lg border border-slate-200"
                        >
                          <img
                            src={it.image}
                            alt=""
                            className="w-10 h-10 object-contain rounded bg-white p-1"
                          />
                          <div className="flex-1 min-w-0">
                            <span className="text-slate-900 font-semibold block truncate">
                              {it.name}
                            </span>
                            <span className="text-slate-600">
                              Qty: {it.quantity} × ₹{it.price.toLocaleString('en-IN')}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="text-xs text-slate-600 p-3.5 rounded-lg bg-slate-50 border border-slate-200 space-y-1">
                      <p className="font-semibold text-slate-900">
                        {ord.customer.houseBuilding}, {ord.customer.streetLocality}
                      </p>
                      <p>
                        {ord.customer.city}, {ord.customer.state} - {ord.customer.pinCode}
                      </p>
                      <p>Email: {ord.customer.email}</p>
                      <div className="pt-2 mt-2 border-t border-slate-200 flex justify-between font-bold text-slate-900">
                        <span>Total:</span>
                        <span>₹{ord.total.toLocaleString('en-IN')}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB 3: RAZORPAY, DOMAIN & STORE SETTINGS */}
      {activeTab === 'settings' && (
        <form
          onSubmit={handleSettingsSave}
          className="p-6 sm:p-8 rounded-2xl bg-white border border-slate-200 space-y-6"
        >
          <div className="border-b border-slate-200 pb-4">
            <h3 className="text-lg font-bold text-slate-900">
              Razorpay, Domain &amp; Store Settings
            </h3>
            <p className="text-xs text-slate-600 mt-1">
              Connect your Razorpay Key ID or Payment Link, update your verified domain, and manage contact details.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Brand Name
              </label>
              <input
                type="text"
                value={localSettings.brandName}
                onChange={(e) => setLocalSettings({ ...localSettings, brandName: e.target.value })}
                className="w-full border border-slate-300 rounded-lg px-3.5 py-2 text-sm text-slate-900"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Connected Domain Name
              </label>
              <input
                type="text"
                placeholder="e.g. findo.in"
                value={localSettings.domainName || ''}
                onChange={(e) => setLocalSettings({ ...localSettings, domainName: e.target.value })}
                className="w-full border border-slate-300 rounded-lg px-3.5 py-2 text-sm text-slate-900"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Razorpay Key ID (Live / Test)
              </label>
              <input
                type="text"
                placeholder="rzp_live_xxxxxxxxxxxx"
                value={localSettings.razorpayKeyId || ''}
                onChange={(e) =>
                  setLocalSettings({ ...localSettings, razorpayKeyId: e.target.value })
                }
                className="w-full border border-slate-300 rounded-lg px-3.5 py-2 text-sm font-mono text-slate-900"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Razorpay Payment Link / Page URL (Optional)
              </label>
              <input
                type="url"
                placeholder="https://rzp.io/l/your-link"
                value={localSettings.razorpayPaymentLink || ''}
                onChange={(e) =>
                  setLocalSettings({ ...localSettings, razorpayPaymentLink: e.target.value })
                }
                className="w-full border border-slate-300 rounded-lg px-3.5 py-2 text-sm text-slate-900"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Direct UPI ID
              </label>
              <input
                type="text"
                value={localSettings.upiId}
                onChange={(e) => setLocalSettings({ ...localSettings, upiId: e.target.value })}
                className="w-full border border-slate-300 rounded-lg px-3.5 py-2 text-sm font-mono text-slate-900"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                WhatsApp Number
              </label>
              <input
                type="text"
                value={localSettings.whatsappNumber}
                onChange={(e) =>
                  setLocalSettings({ ...localSettings, whatsappNumber: e.target.value })
                }
                className="w-full border border-slate-300 rounded-lg px-3.5 py-2 text-sm text-slate-900"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Support Email
              </label>
              <input
                type="email"
                value={localSettings.contactEmail}
                onChange={(e) =>
                  setLocalSettings({ ...localSettings, contactEmail: e.target.value })
                }
                className="w-full border border-slate-300 rounded-lg px-3.5 py-2 text-sm text-slate-900"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Delivery Charge (INR ₹)
              </label>
              <input
                type="number"
                value={localSettings.deliveryCharge}
                onChange={(e) =>
                  setLocalSettings({ ...localSettings, deliveryCharge: Number(e.target.value) })
                }
                className="w-full border border-slate-300 rounded-lg px-3.5 py-2 text-sm text-slate-900"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Business Address
              </label>
              <input
                type="text"
                value={localSettings.contactAddress}
                onChange={(e) =>
                  setLocalSettings({ ...localSettings, contactAddress: e.target.value })
                }
                className="w-full border border-slate-300 rounded-lg px-3.5 py-2 text-sm text-slate-900"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Top Announcement Bar Text
              </label>
              <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                <input
                  type="text"
                  value={localSettings.announcementText}
                  onChange={(e) =>
                    setLocalSettings({ ...localSettings, announcementText: e.target.value })
                  }
                  className="flex-1 border border-slate-300 rounded-lg px-3.5 py-2 text-sm text-slate-900"
                />
                <label className="flex items-center gap-2 text-xs font-semibold text-slate-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={localSettings.showAnnouncement}
                    onChange={(e) =>
                      setLocalSettings({ ...localSettings, showAnnouncement: e.target.checked })
                    }
                    className="accent-slate-900 w-4 h-4"
                  />
                  <span>Show Banner</span>
                </label>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Admin Password
              </label>
              <input
                type="text"
                value={localSettings.adminPasskey}
                onChange={(e) =>
                  setLocalSettings({ ...localSettings, adminPasskey: e.target.value })
                }
                className="w-full border border-slate-300 rounded-lg px-3.5 py-2 text-sm font-mono text-slate-900"
              />
            </div>

            <div className="flex items-end pb-2">
              <label className="flex items-center gap-2 text-xs font-semibold text-slate-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={localSettings.codEnabled}
                  onChange={(e) =>
                    setLocalSettings({ ...localSettings, codEnabled: e.target.checked })
                  }
                  className="accent-slate-900 w-4 h-4"
                />
                <span>Enable Cash on Delivery (COD)</span>
              </label>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-200 flex justify-end">
            <button
              type="submit"
              className="px-6 py-2.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white font-semibold text-sm flex items-center gap-2 cursor-pointer"
            >
              <Save className="w-4 h-4" />
              <span>Save Settings</span>
            </button>
          </div>
        </form>
      )}
    </div>
  );
};
