import React, { useState } from 'react';
import { useShop } from '../context/ShopContext';
import type { Product, OrderStatus, PaymentStatus } from '../types';
import {
  Shield,
  Package,
  ShoppingCart,
  Sliders,
  Database,
  LogOut,
  Save,
  RotateCcw,
  CheckCircle2,
  MessageCircle,
  ArrowLeft,
  ExternalLink,
  Download,
  AlertTriangle,
  Upload,
  Sparkles,
} from 'lucide-react';

export const AdminDashboard: React.FC = () => {
  const {
    products,
    updateProduct,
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
  const [activeTab, setActiveTab] = useState<'products' | 'orders' | 'website' | 'database' | 'hologram'>('products');
  const [saveSuccessMsg, setSaveSuccessMsg] = useState('');

  const [selectedProduct, setSelectedProduct] = useState<Product>(products[0]);
  const [localSettings, setLocalSettings] = useState(settings);
  const [orderFilter, setOrderFilter] = useState<string>('all');

  // Custom Hologram Logo state
  const [currentHoloLogo, setCurrentHoloLogo] = useState<string | null>(() => {
    return typeof window !== 'undefined' ? localStorage.getItem('trendooox_custom_hologram_logo') : null;
  });
  const [holoUploadPreview, setHoloUploadPreview] = useState<string | null>(null);

  const handleLogoFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      setHoloUploadPreview(reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  const handleSaveHologramLogo = () => {
    if (holoUploadPreview) {
      localStorage.setItem('trendooox_custom_hologram_logo', holoUploadPreview);
      setCurrentHoloLogo(holoUploadPreview);
      setHoloUploadPreview(null);
      window.dispatchEvent(new Event('trendooox_logo_updated'));
      showNotification('Custom hologram logo saved! Check the 3D fan on the storefront.');
    }
  };

  const handleResetHologramLogo = () => {
    localStorage.removeItem('trendooox_custom_hologram_logo');
    setCurrentHoloLogo(null);
    setHoloUploadPreview(null);
    window.dispatchEvent(new Event('trendooox_logo_updated'));
    showNotification('Reset to official TRENDOOOX holographic emblem.');
  };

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
    showNotification(`Product "${selectedProduct.name}" updated successfully.`);
  };

  const handleSettingsSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateSettings(localSettings);
    showNotification('Website & Concierge settings updated successfully.');
  };

  // Quick statistics calculation
  const totalRevenue = orders.reduce((sum, ord) => sum + (ord.paymentStatus === 'paid' ? ord.total : 0), 0);
  const pendingOrders = orders.filter((o) => o.orderStatus === 'pending' || o.orderStatus === 'confirmed').length;
  const totalStock = products.reduce((sum, p) => sum + p.stock, 0);

  const filteredOrders = orders.filter((ord) => {
    if (orderFilter === 'all') return true;
    return ord.orderStatus === orderFilter;
  });

  const handleWhatsAppCustomer = (ord: any) => {
    const cleanPhone = ord.customer.mobileNumber.replace(/[^0-9]/g, '');
    const text = `Hello ${ord.customer.fullName}, this is TRENDOOOX Concierge regarding your order #${ord.id}. Current Status: ${ord.orderStatus.toUpperCase()}. Total: ₹${ord.total.toLocaleString('en-IN')}.`;
    window.open(`https://wa.me/${cleanPhone}?text=${encodeURIComponent(text)}`, '_blank');
  };

  // ----------------------------------------------------
  // LOGIN SCREEN (Luxury Apple / Swiss Watch Aesthetic)
  // ----------------------------------------------------
  if (!isAdmin) {
    return (
      <div className="min-h-screen bg-[#F3F1EB] text-[#17191B] pt-32 pb-24 px-4 flex items-center justify-center">
        <div className="w-full max-w-md rounded-[32px] bg-white/95 border border-[#17191B]/08 p-8 sm:p-10 text-left shadow-[0_20px_60px_rgba(23,25,27,0.08)] backdrop-blur-2xl">
          <div className="flex items-center gap-3.5 mb-6 pb-5 border-b border-[#17191B]/08">
            <div className="w-12 h-12 rounded-2xl bg-[#B5A184]/15 border border-[#B5A184]/35 flex items-center justify-center text-[#B5A184]">
              <Shield className="w-6 h-6" />
            </div>
            <div>
              <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#B5A184]">
                OPERATIONS CLEARANCE
              </span>
              <h1 className="editorial-title text-2xl font-bold text-[#17191B] mt-0.5">
                Executive Portal
              </h1>
            </div>
          </div>

          <p className="text-xs text-[#85898B] mb-6 leading-relaxed">
            Authorized management for product catalogue, price adjustments, customer orders pipeline, and TRENDOOOX brand configuration.
          </p>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-mono font-bold text-[#17191B] mb-2 uppercase tracking-wider">
                Administrator Passkey
              </label>
              <input
                type="password"
                placeholder="Enter passkey (Default: admin123)"
                value={passkeyInput}
                onChange={(e) => setPasskeyInput(e.target.value)}
                autoFocus
                className="w-full bg-[#F8F6F0] border border-[#17191B]/12 focus:border-[#B5A184] rounded-2xl px-4 py-3 text-sm text-[#17191B] placeholder-[#85898B] focus:outline-none font-medium transition-colors"
              />
              {loginError && (
                <p className="text-xs text-red-500 mt-2 font-semibold flex items-center gap-1.5">
                  <AlertTriangle className="w-3.5 h-3.5" />
                  <span>Incorrect passkey. Default credential is: admin123</span>
                </p>
              )}
            </div>

            <button
              type="submit"
              className="w-full py-3.5 rounded-2xl bg-[#17191B] hover:bg-[#2C3035] text-white font-mono font-bold text-xs tracking-wider uppercase transition-all shadow-md cursor-pointer"
            >
              Authenticate & Enter
            </button>
          </form>

          <div className="mt-6 pt-5 border-t border-[#17191B]/08 flex items-center justify-between text-xs text-[#85898B]">
            <span>Demo Passkey: <code className="text-[#B5A184] font-mono font-bold">admin123</code></span>
            <button
              onClick={() => navigate('/')}
              className="hover:text-[#17191B] transition-colors cursor-pointer flex items-center gap-1"
            >
              <ArrowLeft className="w-3 h-3" />
              <span>Back to Store</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ----------------------------------------------------
  // AUTHENTICATED ADMIN DASHBOARD
  // ----------------------------------------------------
  return (
    <div className="min-h-screen bg-[#F3F1EB] text-[#17191B] pt-28 sm:pt-32 pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-left selection:bg-[#B5A184] selection:text-[#17191B]">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#17191B]/08 mb-8">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#B5A184]">
              TRENDOOOX E-COMMERCE HUB
            </span>
          </div>
          <h1 className="editorial-title text-3xl sm:text-4xl font-bold tracking-tight text-[#17191B]">
            Store Administration Portal
          </h1>
        </div>

        <div className="flex items-center gap-3">
          {saveSuccessMsg && (
            <span className="text-xs font-mono font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-3.5 py-1.5 rounded-full animate-fadeIn flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
              <span>{saveSuccessMsg}</span>
            </span>
          )}

          <button
            onClick={() => navigate('/')}
            className="px-4 py-2 rounded-full border border-[#17191B]/12 bg-white/70 hover:bg-white text-xs font-mono font-semibold text-[#17191B] flex items-center gap-1.5 cursor-pointer transition-all"
          >
            <ExternalLink className="w-3 h-3 text-[#B5A184]" />
            <span>View Live Site</span>
          </button>

          <button
            onClick={logoutAdmin}
            className="px-4 py-2 rounded-full bg-[#17191B] hover:bg-[#2C3035] text-white text-xs font-mono font-bold flex items-center gap-1.5 cursor-pointer transition-all shadow-sm"
          >
            <LogOut className="w-3.5 h-3.5 text-[#B5A184]" />
            <span>Sign Out</span>
          </button>
        </div>
      </div>

      {/* Overview Analytics Matrix */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <div className="p-5 rounded-2xl bg-white/85 border border-[#17191B]/08 shadow-sm">
          <span className="text-[10px] font-mono uppercase text-[#85898B] block mb-1">Total Paid Volume</span>
          <span className="text-xl sm:text-2xl font-bold font-mono text-[#17191B]">₹{totalRevenue.toLocaleString('en-IN')}</span>
        </div>
        <div className="p-5 rounded-2xl bg-white/85 border border-[#17191B]/08 shadow-sm">
          <span className="text-[10px] font-mono uppercase text-[#85898B] block mb-1">Total Orders</span>
          <span className="text-xl sm:text-2xl font-bold font-mono text-[#17191B]">{orders.length}</span>
        </div>
        <div className="p-5 rounded-2xl bg-white/85 border border-[#17191B]/08 shadow-sm">
          <span className="text-[10px] font-mono uppercase text-[#85898B] block mb-1">Pending Orders</span>
          <span className="text-xl sm:text-2xl font-bold font-mono text-[#B5A184]">{pendingOrders}</span>
        </div>
        <div className="p-5 rounded-2xl bg-white/85 border border-[#17191B]/08 shadow-sm">
          <span className="text-[10px] font-mono uppercase text-[#85898B] block mb-1">Catalogue Inventory</span>
          <span className="text-xl sm:text-2xl font-bold font-mono text-[#17191B]">{totalStock} units</span>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex flex-wrap gap-2 mb-8 p-1.5 rounded-full bg-white/80 border border-[#17191B]/08 w-fit shadow-sm">
        <button
          onClick={() => setActiveTab('products')}
          className={`px-5 py-2 rounded-full text-xs font-mono font-bold tracking-wider uppercase transition-all flex items-center gap-2 cursor-pointer ${
            activeTab === 'products'
              ? 'bg-[#17191B] text-white shadow-sm'
              : 'text-[#85898B] hover:text-[#17191B]'
          }`}
        >
          <Package className="w-3.5 h-3.5" />
          <span>Product Catalogue ({products.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('orders')}
          className={`px-5 py-2 rounded-full text-xs font-mono font-bold tracking-wider uppercase transition-all flex items-center gap-2 cursor-pointer ${
            activeTab === 'orders'
              ? 'bg-[#17191B] text-white shadow-sm'
              : 'text-[#85898B] hover:text-[#17191B]'
          }`}
        >
          <ShoppingCart className="w-3.5 h-3.5" />
          <span>Customer Orders ({orders.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('website')}
          className={`px-5 py-2 rounded-full text-xs font-mono font-bold tracking-wider uppercase transition-all flex items-center gap-2 cursor-pointer ${
            activeTab === 'website'
              ? 'bg-[#17191B] text-white shadow-sm'
              : 'text-[#85898B] hover:text-[#17191B]'
          }`}
        >
          <Sliders className="w-3.5 h-3.5" />
          <span>Concierge & Store Settings</span>
        </button>

        <button
          onClick={() => setActiveTab('database')}
          className={`px-5 py-2 rounded-full text-xs font-mono font-bold tracking-wider uppercase transition-all flex items-center gap-2 cursor-pointer ${
            activeTab === 'database'
              ? 'bg-[#17191B] text-white shadow-sm'
              : 'text-[#85898B] hover:text-[#17191B]'
          }`}
        >
          <Database className="w-3.5 h-3.5" />
          <span>Vercel & Data Sync</span>
        </button>

        <button
          onClick={() => setActiveTab('hologram')}
          className={`px-5 py-2 rounded-full text-xs font-mono font-bold tracking-wider uppercase transition-all flex items-center gap-2 cursor-pointer ${
            activeTab === 'hologram'
              ? 'bg-[#17191B] text-white shadow-sm'
              : 'text-[#85898B] hover:text-[#17191B]'
          }`}
        >
          <Sparkles className="w-3.5 h-3.5 text-[#4cc9ff]" />
          <span>Hologram Logo</span>
        </button>
      </div>

      {/* ===================================================
          TAB 1: PRODUCT CATALOGUE EDITOR
         =================================================== */}
      {activeTab === 'products' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Product Selector Sidebar */}
          <div className="lg:col-span-4 space-y-4">
            <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-[#85898B]">
              Physical Products
            </h3>
            <div className="space-y-3">
              {products.map((p) => {
                const isSelected = selectedProduct.id === p.id;
                return (
                  <div
                    key={p.id}
                    onClick={() => setSelectedProduct(p)}
                    className={`p-4 rounded-3xl flex items-center gap-4 cursor-pointer transition-all border ${
                      isSelected
                        ? 'bg-white border-[#B5A184] shadow-md ring-2 ring-[#B5A184]/20'
                        : 'bg-white/80 border-[#17191B]/08 hover:border-[#17191B]/20'
                    }`}
                  >
                    <div className="w-14 h-14 rounded-2xl bg-[#F8F6F0] p-1.5 shrink-0 flex items-center justify-center overflow-hidden border border-[#17191B]/08">
                      <img src={p.images[0]} alt="" className="w-full h-full object-contain" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="text-sm font-bold text-[#17191B] truncate">{p.name}</h4>
                      <p className="text-xs text-[#B5A184] font-mono font-bold">₹{p.price.toLocaleString('en-IN')}</p>
                      <span className="text-[10px] text-[#85898B] font-medium">Available Stock: {p.stock} units</span>
                    </div>
                  </div>
                );
              })}
            </div>

            <button
              onClick={resetProductsToDefault}
              className="w-full py-3 rounded-2xl border border-[#17191B]/12 bg-white/70 hover:bg-white text-xs font-mono font-semibold text-[#85898B] hover:text-[#17191B] flex items-center justify-center gap-2 cursor-pointer mt-4 transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Catalogue to Factory Values</span>
            </button>
          </div>

          {/* Product Details Edit Form */}
          <div className="lg:col-span-8">
            <form onSubmit={handleProductSave} className="p-6 sm:p-8 rounded-[32px] bg-white border border-[#17191B]/08 shadow-sm space-y-6">
              <div className="flex items-center justify-between border-b border-[#17191B]/08 pb-4">
                <div>
                  <span className="text-[10px] font-mono uppercase text-[#B5A184] font-bold">Edit Hardware Parameters</span>
                  <h3 className="editorial-title text-xl font-bold text-[#17191B] mt-0.5">{selectedProduct.name}</h3>
                </div>
                <label className="text-xs text-[#17191B] font-semibold flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={selectedProduct.isActive}
                    onChange={(e) =>
                      setSelectedProduct({ ...selectedProduct, isActive: e.target.checked })
                    }
                    className="accent-[#B5A184] w-4 h-4 rounded"
                  />
                  <span>Active in Store</span>
                </label>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-mono font-bold text-[#85898B] mb-1.5 uppercase">Title</label>
                  <input
                    type="text"
                    value={selectedProduct.name}
                    onChange={(e) => setSelectedProduct({ ...selectedProduct, name: e.target.value })}
                    className="w-full bg-[#F8F6F0] border border-[#17191B]/12 focus:border-[#B5A184] rounded-2xl px-4 py-2.5 text-sm text-[#17191B] focus:outline-none font-medium"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-mono font-bold text-[#85898B] mb-1.5 uppercase">Editorial Tagline</label>
                  <input
                    type="text"
                    value={selectedProduct.tagline}
                    onChange={(e) => setSelectedProduct({ ...selectedProduct, tagline: e.target.value })}
                    className="w-full bg-[#F8F6F0] border border-[#17191B]/12 focus:border-[#B5A184] rounded-2xl px-4 py-2.5 text-sm text-[#17191B] focus:outline-none font-medium"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono font-bold text-[#85898B] mb-1.5 uppercase">Selling Price (INR ₹)</label>
                  <input
                    type="number"
                    value={selectedProduct.price}
                    onChange={(e) => setSelectedProduct({ ...selectedProduct, price: Number(e.target.value) })}
                    className="w-full bg-[#F8F6F0] border border-[#17191B]/12 focus:border-[#B5A184] rounded-2xl px-4 py-2.5 text-sm text-[#17191B] font-mono focus:outline-none font-bold"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono font-bold text-[#85898B] mb-1.5 uppercase">Retail MRP (INR ₹)</label>
                  <input
                    type="number"
                    value={selectedProduct.originalPrice || ''}
                    onChange={(e) => setSelectedProduct({ ...selectedProduct, originalPrice: Number(e.target.value) })}
                    className="w-full bg-[#F8F6F0] border border-[#17191B]/12 focus:border-[#B5A184] rounded-2xl px-4 py-2.5 text-sm text-[#17191B] font-mono focus:outline-none font-medium"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono font-bold text-[#85898B] mb-1.5 uppercase">Inventory Stock Units</label>
                  <input
                    type="number"
                    value={selectedProduct.stock}
                    onChange={(e) => setSelectedProduct({ ...selectedProduct, stock: Number(e.target.value) })}
                    className="w-full bg-[#F8F6F0] border border-[#17191B]/12 focus:border-[#B5A184] rounded-2xl px-4 py-2.5 text-sm text-[#17191B] font-mono focus:outline-none font-bold"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono font-bold text-[#85898B] mb-1.5 uppercase">Power Rating</label>
                  <input
                    type="text"
                    value={selectedProduct.power || '48W'}
                    onChange={(e) => setSelectedProduct({ ...selectedProduct, power: e.target.value })}
                    className="w-full bg-[#F8F6F0] border border-[#17191B]/12 focus:border-[#B5A184] rounded-2xl px-4 py-2.5 text-sm text-[#17191B] focus:outline-none font-medium"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-mono font-bold text-[#85898B] mb-1.5 uppercase">Summary</label>
                  <textarea
                    rows={2}
                    value={selectedProduct.shortDescription}
                    onChange={(e) => setSelectedProduct({ ...selectedProduct, shortDescription: e.target.value })}
                    className="w-full bg-[#F8F6F0] border border-[#17191B]/12 focus:border-[#B5A184] rounded-2xl px-4 py-2.5 text-sm text-[#17191B] focus:outline-none font-medium"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-mono font-bold text-[#85898B] mb-1.5 uppercase">Detailed Description</label>
                  <textarea
                    rows={4}
                    value={selectedProduct.fullDescription}
                    onChange={(e) => setSelectedProduct({ ...selectedProduct, fullDescription: e.target.value })}
                    className="w-full bg-[#F8F6F0] border border-[#17191B]/12 focus:border-[#B5A184] rounded-2xl px-4 py-2.5 text-sm text-[#17191B] focus:outline-none font-medium"
                  />
                </div>
              </div>

              <div className="pt-4 border-t border-[#17191B]/08 flex justify-end">
                <button
                  type="submit"
                  className="px-6 py-3 rounded-full bg-[#B5A184] hover:bg-[#A89476] text-[#17191B] font-mono font-bold text-xs tracking-wider uppercase flex items-center gap-2 cursor-pointer shadow-sm transition-all"
                >
                  <Save className="w-4 h-4" />
                  <span>Commit Changes</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ===================================================
          TAB 2: ORDERS MANAGEMENT & FULFILLMENT
         =================================================== */}
      {activeTab === 'orders' && (
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="editorial-title text-xl font-bold text-[#17191B]">Customer Order Registry</h3>
              <p className="text-xs text-[#85898B] font-medium">Real-time checkout inquiries and client orders</p>
            </div>

            {/* Filter Pills */}
            <div className="flex items-center gap-1.5 p-1 rounded-full bg-white border border-[#17191B]/08">
              {['all', 'pending', 'confirmed', 'shipped', 'delivered', 'cancelled'].map((f) => (
                <button
                  key={f}
                  onClick={() => setOrderFilter(f)}
                  className={`px-3 py-1 rounded-full text-[10px] font-mono font-bold uppercase transition-all cursor-pointer ${
                    orderFilter === f
                      ? 'bg-[#17191B] text-white shadow-sm'
                      : 'text-[#85898B] hover:text-[#17191B]'
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>

          {filteredOrders.length === 0 ? (
            <div className="text-center py-16 rounded-[32px] bg-white border border-[#17191B]/08 text-[#85898B] font-medium">
              No orders found matching the filter "{orderFilter}".
            </div>
          ) : (
            <div className="space-y-4">
              {filteredOrders.map((ord) => (
                <div key={ord.id} className="p-6 sm:p-7 rounded-[32px] bg-white border border-[#17191B]/08 shadow-sm space-y-4">
                  {/* Top order meta */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#17191B]/08">
                    <div>
                      <div className="flex items-center gap-3">
                        <span className="text-base font-bold font-mono text-[#17191B]">{ord.id}</span>
                        <span className="text-xs text-[#85898B] font-mono">
                          {new Date(ord.createdAt).toLocaleString('en-IN')}
                        </span>
                        <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold uppercase ${
                          ord.paymentStatus === 'paid' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                        }`}>
                          {ord.paymentStatus}
                        </span>
                      </div>
                      <div className="text-xs font-semibold text-[#17191B] mt-1">
                        {ord.customer.fullName} • {ord.customer.mobileNumber} • {ord.customer.city}, {ord.customer.state}
                      </div>
                    </div>

                    {/* Action Controls */}
                    <div className="flex flex-wrap items-center gap-2">
                      {/* WhatsApp Direct Connect */}
                      <button
                        onClick={() => handleWhatsAppCustomer(ord)}
                        className="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-mono font-bold flex items-center gap-1.5 cursor-pointer shadow-sm transition-colors"
                        title="Direct message client via WhatsApp"
                      >
                        <MessageCircle className="w-3.5 h-3.5" />
                        <span>WhatsApp Client</span>
                      </button>

                      {/* Order Status Select */}
                      <select
                        value={ord.orderStatus}
                        onChange={(e) => {
                          updateOrderStatus(ord.id, e.target.value as OrderStatus);
                          showNotification(`Order #${ord.id} status updated to ${e.target.value}.`);
                        }}
                        className="bg-[#F8F6F0] border border-[#17191B]/12 text-xs font-mono font-bold rounded-xl px-3 py-1.5 text-[#17191B] focus:outline-none cursor-pointer"
                      >
                        <option value="pending">Pending</option>
                        <option value="confirmed">Confirmed</option>
                        <option value="shipped">Shipped</option>
                        <option value="delivered">Delivered</option>
                        <option value="cancelled">Cancelled</option>
                      </select>

                      {/* Payment Status Select */}
                      <select
                        value={ord.paymentStatus}
                        onChange={(e) => {
                          updatePaymentStatus(ord.id, e.target.value as PaymentStatus);
                          showNotification(`Order #${ord.id} payment updated to ${e.target.value}.`);
                        }}
                        className="bg-[#F8F6F0] border border-[#17191B]/12 text-xs font-mono font-bold rounded-xl px-3 py-1.5 text-[#17191B] focus:outline-none cursor-pointer"
                      >
                        <option value="paid">Paid</option>
                        <option value="pending">Payment Pending</option>
                        <option value="refunded">Refunded</option>
                      </select>

                      {ord.orderStatus !== 'cancelled' && (
                        <button
                          onClick={() => {
                            cancelOrder(ord.id);
                            showNotification(`Order #${ord.id} cancelled.`);
                          }}
                          className="px-3 py-1.5 rounded-xl border border-red-200 text-red-600 hover:bg-red-50 text-xs font-mono font-semibold cursor-pointer transition-colors"
                        >
                          Cancel
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Order items and shipping breakdown */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#85898B] block">
                        Hardware Items ({ord.items.length})
                      </span>
                      {ord.items.map((it, i) => (
                        <div key={i} className="flex items-center gap-3 text-xs bg-[#F8F6F0] p-2.5 rounded-xl">
                          <img src={it.image} alt="" className="w-10 h-10 object-contain rounded-lg bg-white p-1 border border-[#17191B]/08" />
                          <div className="flex-1 min-w-0">
                            <span className="text-[#17191B] font-bold block truncate">{it.name}</span>
                            <span className="text-[#85898B] font-mono">Qty: {it.quantity} × ₹{it.price.toLocaleString('en-IN')}</span>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="space-y-1.5 text-xs text-[#85898B] p-4 rounded-2xl bg-[#F8F6F0] border border-[#17191B]/08 font-medium">
                      <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#17191B] block mb-1">
                        Client Delivery Address
                      </span>
                      <p className="text-[#17191B]">{ord.customer.houseBuilding}, {ord.customer.streetLocality}</p>
                      <p>{ord.customer.city}, {ord.customer.state} - {ord.customer.pinCode}</p>
                      <p>Email: <span className="text-[#17191B]">{ord.customer.email}</span></p>
                      <div className="pt-2 mt-2 border-t border-[#17191B]/08 flex justify-between text-[#17191B] font-bold">
                        <span>Invoice Total:</span>
                        <span className="font-mono text-[#B5A184] text-sm">₹{ord.total.toLocaleString('en-IN')}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* ===================================================
          TAB 3: WEBSITE & CONCIERGE SETTINGS
         =================================================== */}
      {activeTab === 'website' && (
        <form onSubmit={handleSettingsSave} className="p-6 sm:p-8 rounded-[32px] bg-white border border-[#17191B]/08 shadow-sm space-y-6">
          <div className="border-b border-[#17191B]/08 pb-4">
            <h3 className="editorial-title text-xl font-bold text-[#17191B]">Concierge & Store Configuration</h3>
            <p className="text-xs text-[#85898B] font-medium">
              Update official contact numbers, announcement banners, and brand statements.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-mono font-bold text-[#85898B] mb-1.5 uppercase">Brand Wordmark</label>
              <input
                type="text"
                value={localSettings.brandName}
                onChange={(e) => setLocalSettings({ ...localSettings, brandName: e.target.value })}
                className="w-full bg-[#F8F6F0] border border-[#17191B]/12 focus:border-[#B5A184] rounded-2xl px-4 py-2.5 text-sm text-[#17191B] focus:outline-none font-medium"
              />
            </div>

            <div>
              <label className="block text-xs font-mono font-bold text-[#85898B] mb-1.5 uppercase">Official Motto</label>
              <input
                type="text"
                value={localSettings.tagline || 'ENJOY THE TREND'}
                onChange={(e) => setLocalSettings({ ...localSettings, tagline: e.target.value })}
                className="w-full bg-[#F8F6F0] border border-[#17191B]/12 focus:border-[#B5A184] rounded-2xl px-4 py-2.5 text-sm text-[#17191B] focus:outline-none font-medium"
              />
            </div>

            <div>
              <label className="block text-xs font-mono font-bold text-[#85898B] mb-1.5 uppercase">Official WhatsApp Number</label>
              <input
                type="text"
                value={localSettings.whatsappNumber}
                onChange={(e) => setLocalSettings({ ...localSettings, whatsappNumber: e.target.value })}
                className="w-full bg-[#F8F6F0] border border-[#17191B]/12 focus:border-[#B5A184] rounded-2xl px-4 py-2.5 text-sm text-[#17191B] font-mono focus:outline-none font-bold"
              />
            </div>

            <div>
              <label className="block text-xs font-mono font-bold text-[#85898B] mb-1.5 uppercase">Contact Email</label>
              <input
                type="text"
                value={localSettings.contactEmail}
                onChange={(e) => setLocalSettings({ ...localSettings, contactEmail: e.target.value })}
                className="w-full bg-[#F8F6F0] border border-[#17191B]/12 focus:border-[#B5A184] rounded-2xl px-4 py-2.5 text-sm text-[#17191B] focus:outline-none font-medium"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-mono font-bold text-[#85898B] mb-1.5 uppercase">Top Announcement Banner</label>
              <div className="flex items-center gap-3">
                <input
                  type="text"
                  value={localSettings.announcementText}
                  onChange={(e) => setLocalSettings({ ...localSettings, announcementText: e.target.value })}
                  className="flex-1 bg-[#F8F6F0] border border-[#17191B]/12 focus:border-[#B5A184] rounded-2xl px-4 py-2.5 text-sm text-[#17191B] focus:outline-none font-medium"
                />
                <label className="flex items-center gap-1.5 text-xs text-[#17191B] font-semibold cursor-pointer">
                  <input
                    type="checkbox"
                    checked={localSettings.showAnnouncement}
                    onChange={(e) => setLocalSettings({ ...localSettings, showAnnouncement: e.target.checked })}
                    className="accent-[#B5A184] w-4 h-4 rounded"
                  />
                  <span>Display</span>
                </label>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-[#17191B]/08 flex justify-end">
            <button
              type="submit"
              className="px-6 py-3 rounded-full bg-[#B5A184] hover:bg-[#A89476] text-[#17191B] font-mono font-bold text-xs tracking-wider uppercase flex items-center gap-2 cursor-pointer shadow-sm transition-all"
            >
              <Save className="w-4 h-4" />
              <span>Update Site Configuration</span>
            </button>
          </div>
        </form>
      )}

      {/* ===================================================
          TAB 4: VERCEL DEPLOYMENT & CLOUD DATA
         =================================================== */}
      {activeTab === 'database' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Vercel Deployment Card */}
          <div className="p-6 sm:p-8 rounded-[32px] bg-white border border-[#17191B]/08 shadow-sm space-y-4">
            <div className="flex items-center gap-3 pb-3 border-b border-[#17191B]/08">
              <div className="w-10 h-10 rounded-2xl bg-[#17191B] text-white flex items-center justify-center font-bold">
                ▲
              </div>
              <div>
                <span className="text-[10px] font-mono font-bold uppercase text-[#B5A184]">CLOUD HOSTING</span>
                <h3 className="editorial-title text-lg font-bold text-[#17191B]">Vercel Deployment Setup</h3>
              </div>
            </div>

            <p className="text-xs text-[#85898B] leading-relaxed">
              Your project is fully configured for Vercel with <code className="bg-[#F8F6F0] px-2 py-0.5 rounded text-[#17191B] font-mono font-bold">vercel.json</code> handling Single Page Application (SPA) rewrites for all routes (<code className="font-mono text-[#B5A184]">/admin</code>, <code className="font-mono text-[#B5A184]">/checkout</code>, etc.).
            </p>

            <div className="p-4 rounded-2xl bg-[#F8F6F0] border border-[#17191B]/08 space-y-2 text-xs font-mono text-[#17191B]">
              <span className="font-bold text-[#85898B] uppercase text-[10px] block">One-Command Terminal Deploy:</span>
              <code className="block bg-[#17191B] text-white p-2.5 rounded-xl text-[11px] select-all">
                npx vercel --prod
              </code>
              <span className="text-[10px] text-[#85898B] block pt-1">
                Or push your repository to GitHub and import directly at <a href="https://vercel.com/new" target="_blank" rel="noreferrer" className="text-[#B5A184] underline">vercel.com/new</a>.
              </span>
            </div>
          </div>

          {/* Database Backup & Export Card */}
          <div className="p-6 sm:p-8 rounded-[32px] bg-white border border-[#17191B]/08 shadow-sm space-y-4">
            <div className="flex items-center gap-3 pb-3 border-b border-[#17191B]/08">
              <div className="w-10 h-10 rounded-2xl bg-[#B5A184]/15 border border-[#B5A184]/30 text-[#B5A184] flex items-center justify-center">
                <Database className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] font-mono font-bold uppercase text-[#B5A184]">DATA PRESERVATION</span>
                <h3 className="editorial-title text-lg font-bold text-[#17191B]">Export Orders & Backup</h3>
              </div>
            </div>

            <p className="text-xs text-[#85898B] leading-relaxed">
              Export all orders, customers, and physical catalogue parameters as a structured JSON backup.
            </p>

            <div className="pt-2 flex flex-col sm:flex-row gap-3">
              <button
                onClick={() => {
                  const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(orders, null, 2));
                  const downloadAnchor = document.createElement('a');
                  downloadAnchor.setAttribute('href', dataStr);
                  downloadAnchor.setAttribute('download', `trendooox_orders_${Date.now()}.json`);
                  document.body.appendChild(downloadAnchor);
                  downloadAnchor.click();
                  downloadAnchor.remove();
                  showNotification('Orders exported successfully.');
                }}
                className="px-5 py-2.5 rounded-full bg-[#17191B] hover:bg-[#2C3035] text-white font-mono font-bold text-xs flex items-center justify-center gap-2 cursor-pointer transition-all shadow-sm"
              >
                <Download className="w-3.5 h-3.5 text-[#B5A184]" />
                <span>Export Orders JSON</span>
              </button>

              <button
                onClick={resetProductsToDefault}
                className="px-5 py-2.5 rounded-full border border-red-200 text-red-600 hover:bg-red-50 font-mono font-bold text-xs flex items-center justify-center gap-2 cursor-pointer transition-all"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset Demo Store</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ===================================================
          TAB 5: HOLOGRAM LOGO & CANVAS MEDIA UPLOADER
         =================================================== */}
      {activeTab === 'hologram' && (
        <div className="space-y-8">
          <div className="p-7 sm:p-9 rounded-3xl bg-white/85 border border-[#17191B]/08 shadow-sm">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-2xl bg-[#04050c] text-[#4cc9ff] flex items-center justify-center border border-[#4cc9ff]/30 shadow-md">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#4cc9ff]">
                  3D HOLOGRAM FAN MEDIA
                </span>
                <h2 className="editorial-title text-2xl font-bold text-[#17191B]">
                  Hologram Logo Customizer
                </h2>
              </div>
            </div>

            <p className="text-sm text-[#85898B] leading-relaxed mb-8 max-w-2xl">
              Upload any brand logo, monogram, or promotional graphic as a transparent PNG. It will float, rotate, and shimmer in full holographic neon within the 3D fan canvas on Section 1 of the homepage.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
              {/* Left Column: Live Hologram Preview Box */}
              <div className="p-6 rounded-3xl bg-[#04050c] border border-white/10 flex flex-col items-center justify-center text-center relative overflow-hidden min-h-[320px]">
                {/* Radial Glow */}
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(76,201,255,0.25)_0%,rgba(184,107,255,0.1)_45%,transparent_70%)] pointer-events-none" />

                <div className="relative z-10 flex flex-col items-center">
                  <div className="w-32 h-32 rounded-full border border-[#4cc9ff]/40 p-3 flex items-center justify-center bg-white/[0.04] shadow-[0_0_30px_rgba(76,201,255,0.35)] mb-4">
                    {holoUploadPreview ? (
                      <img
                        src={holoUploadPreview}
                        alt="Uploaded Preview"
                        className="w-full h-full object-contain filter drop-shadow-[0_0_12px_#4cc9ff]"
                      />
                    ) : currentHoloLogo ? (
                      <img
                        src={currentHoloLogo}
                        alt="Current Custom Logo"
                        className="w-full h-full object-contain filter drop-shadow-[0_0_12px_#4cc9ff]"
                      />
                    ) : (
                      <img
                        src="/logos/emblem.png"
                        alt="Official TRENDOOOX Emblem"
                        className="w-full h-full object-contain filter drop-shadow-[0_0_12px_#4cc9ff]"
                      />
                    )}
                  </div>

                  <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#4cc9ff]">
                    {holoUploadPreview ? 'Staged Preview' : currentHoloLogo ? 'Custom Logo Active' : 'Official TRENDOOOX Emblem Active'}
                  </span>
                  <p className="text-[11px] text-[#7d8bb0] mt-1 max-w-[240px]">
                    Rendered with 3D POV persistence, tilt dynamics, and motion blur trails.
                  </p>
                </div>
              </div>

              {/* Right Column: Upload Controls */}
              <div className="space-y-6">
                <div className="p-6 rounded-3xl border border-dashed border-[#17191B]/20 bg-[#F8F6F0]/60 hover:border-[#4cc9ff] transition-all">
                  <label className="flex flex-col items-center justify-center cursor-pointer py-4">
                    <Upload className="w-8 h-8 text-[#4cc9ff] mb-2" />
                    <span className="text-sm font-bold text-[#17191B] mb-1">
                      Choose PNG File with Transparency
                    </span>
                    <span className="text-xs text-[#85898B]">
                      Recommended size: 500x500px or higher • PNG, WEBP, SVG
                    </span>
                    <input
                      type="file"
                      accept="image/png,image/webp,image/svg+xml"
                      onChange={handleLogoFileChange}
                      className="hidden"
                    />
                  </label>
                </div>

                {holoUploadPreview && (
                  <div className="flex gap-3">
                    <button
                      onClick={handleSaveHologramLogo}
                      className="flex-1 py-3 px-6 rounded-full bg-gradient-to-r from-[#4cc9ff] to-[#b86bff] text-[#04050c] font-bold text-xs uppercase tracking-wider hover:opacity-95 transition-all shadow-[0_0_20px_rgba(76,201,255,0.4)] cursor-pointer"
                    >
                      Save & Apply to 3D Fan
                    </button>
                    <button
                      onClick={() => setHoloUploadPreview(null)}
                      className="py-3 px-5 rounded-full border border-[#17191B]/15 text-xs font-bold text-[#85898B] hover:text-[#17191B] cursor-pointer"
                    >
                      Cancel
                    </button>
                  </div>
                )}

                <div className="pt-4 border-t border-[#17191B]/08 flex flex-wrap gap-3 items-center justify-between">
                  <div className="text-xs text-[#85898B]">
                    <span>Current Mode: </span>
                    <b className="text-[#17191B]">
                      {currentHoloLogo ? 'Custom Client Graphic' : 'Official Brand Emblem'}
                    </b>
                  </div>

                  {currentHoloLogo && (
                    <button
                      onClick={handleResetHologramLogo}
                      className="px-4 py-2 rounded-full border border-red-200 text-red-600 hover:bg-red-50 text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>Reset to Official Emblem</span>
                    </button>
                  )}
                </div>

                <div className="p-4 rounded-2xl bg-[#04050c]/05 border border-[#17191B]/08 text-xs text-[#85898B] space-y-1">
                  <p className="font-semibold text-[#17191B]">Quick Tip for Best Results:</p>
                  <p>• Use transparent backgrounds so only your logo floats in the air.</p>
                  <p>• High-contrast light, white, or neon artwork looks brightest on the fan.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
