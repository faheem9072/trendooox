import React, { useState } from 'react';
import { useShop } from '../context/ShopContext';
import type { Product, OrderStatus, PaymentStatus, CustomerInquiry } from '../types';
import { formatWarrantyDate } from '../utils/warranty';
import {
  SUPABASE_SCHEMA_SQL,
  testSupabaseConnection,
  syncStateToSupabase,
} from '../utils/supabaseClient';
import {
  Shield,
  Package,
  ShoppingCart,
  Sliders,
  Layout,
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
  Upload,
  Inbox,
  Database,
  Copy,
} from 'lucide-react';

// Resize uploaded image smoothly to max 850px so it stays fast and storage-friendly
const compressImageToDataUrl = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const maxDim = 850;
        let w = img.width;
        let h = img.height;
        if (w > maxDim || h > maxDim) {
          if (w > h) {
            h = Math.round((h * maxDim) / w);
            w = maxDim;
          } else {
            w = Math.round((w * maxDim) / h);
            h = maxDim;
          }
        }
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(reader.result as string);
          return;
        }
        ctx.drawImage(img, 0, 0, w, h);
        // Preserve transparency for PNG/WebP, compress JPEG cleanly
        const isTransparentType = file.type === 'image/png' || file.type === 'image/webp';
        resolve(canvas.toDataURL(isTransparentType ? 'image/png' : 'image/jpeg', 0.85));
      };
      img.onerror = () => reject(new Error('Invalid image'));
      img.src = reader.result as string;
    };
    reader.onerror = () => reject(new Error('Failed to read file'));
    reader.readAsDataURL(file);
  });
};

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
    recordOrderUnboxingDate,
    cancelOrder,
    deleteOrder,
    clearAllOrders,
    inquiries,
    updateInquiryStatus,
    deleteInquiry,
    settings,
    updateSettings,
    isAdmin,
    loginAdmin,
    logoutAdmin,
    navigate,
  } = useShop();

  const [passkeyInput, setPasskeyInput] = useState('');
  const [loginError, setLoginError] = useState(false);
  const [activeTab, setActiveTab] = useState<
    'products' | 'orders' | 'inquiries' | 'content' | 'settings' | 'database'
  >('products');
  const [saveSuccessMsg, setSaveSuccessMsg] = useState('');

  const [selectedProduct, setSelectedProduct] = useState<Product>(products[0]);
  const [localSettings, setLocalSettings] = useState(settings);
  const [orderFilter, setOrderFilter] = useState<string>('all');
  const [confirmClearOrders, setConfirmClearOrders] = useState(false);
  const [newImageUrl, setNewImageUrl] = useState('');
  const [dbTestStatus, setDbTestStatus] = useState<string>('');
  const [sqlCopied, setSqlCopied] = useState(false);

  const brandName = settings.brandName || 'Findo';
  const newInquiryCount = inquiries.filter((i) => i.status === 'new').length;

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

  const handlePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    try {
      const uploadedUrls: string[] = [];
      for (let i = 0; i < files.length; i++) {
        const dataUrl = await compressImageToDataUrl(files[i]);
        uploadedUrls.push(dataUrl);
      }
      const nextProduct: Product = {
        ...selectedProduct,
        images: [...selectedProduct.images, ...uploadedUrls],
      };
      setSelectedProduct(nextProduct);
      updateProduct(nextProduct);
      showNotification(`Uploaded ${uploadedUrls.length} photo(s) to product gallery.`);
    } catch {
      showNotification('Could not process uploaded image.');
    }
    e.target.value = '';
  };

  const handleAddImageUrl = () => {
    const clean = newImageUrl.trim();
    if (!clean) return;
    const nextProduct: Product = {
      ...selectedProduct,
      images: [...selectedProduct.images, clean],
    };
    setSelectedProduct(nextProduct);
    updateProduct(nextProduct);
    setNewImageUrl('');
    showNotification('Added image URL to product.');
  };

  const handleSetMainImage = (idx: number) => {
    if (idx === 0 || !selectedProduct.images[idx]) return;
    const target = selectedProduct.images[idx];
    const reordered = [target, ...selectedProduct.images.filter((_, i) => i !== idx)];
    const nextProduct = { ...selectedProduct, images: reordered };
    setSelectedProduct(nextProduct);
    updateProduct(nextProduct);
    showNotification('Updated main product photo.');
  };

  const handleDeleteImage = (idx: number) => {
    if (selectedProduct.images.length <= 1) return;
    const nextImages = selectedProduct.images.filter((_, i) => i !== idx);
    const nextProduct = { ...selectedProduct, images: nextImages };
    setSelectedProduct(nextProduct);
    updateProduct(nextProduct);
    showNotification('Removed photo.');
  };

  const handleAddNewProduct = () => {
    const newId = `product-${Date.now()}`;
    const created: Product = {
      id: newId,
      name: `${brandName} New Product`,
      tagline: 'Short product tagline',
      power: 'LED Display',
      isTrending: false,
      badgeText: 'New Release',
      shortDescription: 'Brief product description.',
      fullDescription: 'Full product description and technical details.',
      price: 5999,
      originalPrice: 7999,
      stock: 10,
      isActive: true,
      images: ['/assets/fan_2blade_35cm.png'],
      specifications: [{ label: 'Warranty', value: '1 Year Official Warranty' }],
      highlights: ['Ready to ship across India'],
    };
    addProduct(created);
    setSelectedProduct(created);
    showNotification('Added new product. Edit details and upload photos on the right.');
  };

  const handleSettingsSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateSettings(localSettings);
    showNotification('All settings saved.');
  };

  const handleWhatsAppCustomer = (order: typeof orders[0]) => {
    const phone = order.customer.mobileNumber.replace(/[^0-9]/g, '');
    const msg = `Hello ${order.customer.fullName}, update regarding your ${brandName} order ${order.id} (Total: Rs.${order.total.toLocaleString('en-IN')}). Status: ${order.orderStatus.toUpperCase()}.`;
    window.open(`https://wa.me/${phone}?text=${encodeURIComponent(msg)}`, '_blank');
  };

  const handleWhatsAppInquiry = (inq: CustomerInquiry) => {
    const phone = inq.phone.replace(/[^0-9]/g, '');
    const msg = `Hello ${inq.name}, this is ${brandName} support responding to your inquiry about "${inq.inquiryType}".`;
    window.open(`https://wa.me/${phone}?text=${encodeURIComponent(msg)}`, '_blank');
  };

  const handleTestAndSyncSupabase = async () => {
    const url = localSettings.supabaseUrl?.trim() || '';
    const anonKey = localSettings.supabaseAnonKey?.trim() || '';
    setDbTestStatus('Testing connection...');
    const res = await testSupabaseConnection({ url, anonKey });
    if (!res.ok) {
      setDbTestStatus(`Error: ${res.error}`);
      return;
    }
    updateSettings(localSettings);
    await Promise.all([
      syncStateToSupabase(
        { url, anonKey },
        'findo_products',
        products.map((p) => ({ id: p.id, data: p }))
      ),
      syncStateToSupabase(
        { url, anonKey },
        'findo_orders',
        orders.map((o) => ({ id: o.id, data: o }))
      ),
      syncStateToSupabase(
        { url, anonKey },
        'findo_inquiries',
        inquiries.map((i) => ({ id: i.id, data: i }))
      ),
      syncStateToSupabase({ url, anonKey }, 'findo_settings', [{ id: 'global', data: localSettings }]),
    ]);
    setDbTestStatus('Connected & all store data synced to Supabase!');
    showNotification('Connected & synced with Supabase database.');
  };

  const filteredOrders = orders.filter((o) => {
    if (orderFilter === 'all') return true;
    return o.orderStatus === orderFilter;
  });

  const totalRevenue = orders
    .filter((o) => o.paymentStatus === 'paid' && o.orderStatus !== 'cancelled')
    .reduce((sum, o) => sum + o.total, 0);

  const pendingOrders = orders.filter(
    (o) => o.orderStatus === 'pending' || o.orderStatus === 'confirmed'
  ).length;
  const totalStock = products.reduce((sum, p) => sum + p.stock, 0);

  if (!isAdmin) {
    return (
      <div className="min-h-screen py-16 px-4 flex items-center justify-center bg-slate-50">
        <div className="w-full max-w-md rounded-2xl bg-white border border-slate-200 p-8 shadow-sm text-left">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-11 h-11 rounded-xl bg-[#0F1619] text-[#65D000] flex items-center justify-center">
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
            Authorized access only. Enter your administrator password to manage the store.
          </p>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Admin Password
              </label>
              <input
                type="password"
                placeholder="Enter password"
                value={passkeyInput}
                onChange={(e) => setPasskeyInput(e.target.value)}
                autoFocus
                className="w-full border border-slate-300 rounded-lg px-3.5 py-2.5 text-sm text-[#0F1619] focus:outline-none focus:border-[#0F1619]"
              />
              {loginError && (
                <p className="text-xs text-red-600 mt-1.5 font-medium flex items-center gap-1">
                  <AlertTriangle className="w-3.5 h-3.5" />
                  <span>Incorrect password. Please try again.</span>
                </p>
              )}
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-lg bg-[#0F1619] hover:bg-slate-800 text-white font-semibold text-sm cursor-pointer"
            >
              Sign In
            </button>
          </form>

          <div className="mt-5 pt-4 border-t border-slate-200 flex items-center justify-end text-xs text-slate-500">
            <button
              onClick={() => navigate('/')}
              className="hover:text-[#0F1619] cursor-pointer flex items-center gap-1"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Store</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 text-[#0F1619] py-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-left">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-200 mb-8">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-[#16A34A]">
            {brandName} Admin Dashboard
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0F1619] mt-0.5">
            Store Management &amp; Inquiries
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {saveSuccessMsg && (
            <div className="px-3.5 py-2 rounded-lg bg-[#F3FAF0] border border-[#65D000]/50 text-[#15803D] text-xs font-semibold flex items-center gap-1.5">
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
          <span className="text-xl sm:text-2xl font-extrabold text-[#0F1619]">
            ₹{totalRevenue.toLocaleString('en-IN')}
          </span>
        </div>
        <div className="p-4 sm:p-5 rounded-xl bg-white border border-slate-200">
          <span className="text-xs text-slate-500 block mb-1">Orders</span>
          <span className="text-xl sm:text-2xl font-extrabold text-[#0F1619]">
            {orders.length} <span className="text-xs text-[#16A34A]">({pendingOrders} active)</span>
          </span>
        </div>
        <div className="p-4 sm:p-5 rounded-xl bg-white border border-slate-200">
          <span className="text-xs text-slate-500 block mb-1">Customer Inquiries</span>
          <span className="text-xl sm:text-2xl font-extrabold text-[#16A34A]">
            {inquiries.length}{' '}
            {newInquiryCount > 0 && <span className="text-xs text-amber-600">({newInquiryCount} new)</span>}
          </span>
        </div>
        <div className="p-4 sm:p-5 rounded-xl bg-white border border-slate-200">
          <span className="text-xs text-slate-500 block mb-1">Total Stock</span>
          <span className="text-xl sm:text-2xl font-extrabold text-[#0F1619]">{totalStock} units</span>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex flex-wrap gap-2 mb-8">
        <button
          onClick={() => setActiveTab('products')}
          className={`px-4 py-2.5 rounded-lg text-xs sm:text-sm font-semibold flex items-center gap-2 cursor-pointer ${
            activeTab === 'products'
              ? 'bg-[#0F1619] text-white'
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
              ? 'bg-[#0F1619] text-white'
              : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-100'
          }`}
        >
          <ShoppingCart className="w-4 h-4" />
          <span>Orders ({orders.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('inquiries')}
          className={`px-4 py-2.5 rounded-lg text-xs sm:text-sm font-semibold flex items-center gap-2 cursor-pointer ${
            activeTab === 'inquiries'
              ? 'bg-[#0F1619] text-white'
              : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-100'
          }`}
        >
          <Inbox className="w-4 h-4" />
          <span>Customer Inquiries ({inquiries.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('content')}
          className={`px-4 py-2.5 rounded-lg text-xs sm:text-sm font-semibold flex items-center gap-2 cursor-pointer ${
            activeTab === 'content'
              ? 'bg-[#0F1619] text-white'
              : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-100'
          }`}
        >
          <Layout className="w-4 h-4" />
          <span>Homepage &amp; Video</span>
        </button>

        <button
          onClick={() => setActiveTab('settings')}
          className={`px-4 py-2.5 rounded-lg text-xs sm:text-sm font-semibold flex items-center gap-2 cursor-pointer ${
            activeTab === 'settings'
              ? 'bg-[#0F1619] text-white'
              : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-100'
          }`}
        >
          <Sliders className="w-4 h-4" />
          <span>Razorpay, COD &amp; Contact</span>
        </button>

        <button
          onClick={() => setActiveTab('database')}
          className={`px-4 py-2.5 rounded-lg text-xs sm:text-sm font-semibold flex items-center gap-2 cursor-pointer ${
            activeTab === 'database'
              ? 'bg-[#0F1619] text-white'
              : 'bg-[#F3FAF0] border border-[#65D000] text-[#15803D] hover:bg-[#E8F8DC]'
          }`}
        >
          <Database className="w-4 h-4 text-[#16A34A]" />
          <span>Database (Supabase)</span>
        </button>
      </div>

      {/* ===================================================
          TAB 1: PRODUCTS + PHOTO UPLOADER
         =================================================== */}
      {activeTab === 'products' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-4 space-y-3">
            <div className="flex items-center justify-between mb-1">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Catalogue
              </h3>
              <button
                onClick={handleAddNewProduct}
                className="px-3 py-1.5 rounded-lg bg-[#0F1619] text-white text-xs font-semibold flex items-center gap-1 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5 text-[#65D000]" />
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
                      ? 'bg-white border-[#0F1619] ring-1 ring-[#0F1619]'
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
                showNotification('Reset products to default Findo catalogue.');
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
              className="p-5 sm:p-7 rounded-2xl bg-white border border-slate-200 space-y-5"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4">
                <h3 className="text-lg font-bold text-[#0F1619]">{selectedProduct.name}</h3>
                <div className="flex flex-wrap items-center gap-4">
                  <label className="text-xs font-semibold text-slate-700 flex items-center gap-1.5 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={Boolean(selectedProduct.isTrending)}
                      onChange={(e) =>
                        setSelectedProduct({ ...selectedProduct, isTrending: e.target.checked })
                      }
                      className="accent-[#16A34A] w-4 h-4"
                    />
                    <span>#1 Trending</span>
                  </label>
                  <label className="text-xs font-semibold text-slate-700 flex items-center gap-1.5 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={selectedProduct.isActive}
                      onChange={(e) =>
                        setSelectedProduct({ ...selectedProduct, isActive: e.target.checked })
                      }
                      className="accent-[#0F1619] w-4 h-4"
                    />
                    <span>Visible</span>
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

              {/* Photo Gallery & Real File Uploader */}
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-[#0F1619]">
                      Product Photos ({selectedProduct.images.length})
                    </h4>
                    <p className="text-[11px] text-slate-500">
                      Upload photos directly from your phone or PC, or add an image link.
                    </p>
                  </div>
                  <label className="px-3.5 py-2 rounded-lg bg-[#0F1619] hover:bg-slate-800 text-white text-xs font-semibold flex items-center gap-1.5 cursor-pointer">
                    <Upload className="w-3.5 h-3.5 text-[#65D000]" />
                    <span>Upload Photos</span>
                    <input
                      type="file"
                      accept="image/*"
                      multiple
                      onChange={handlePhotoUpload}
                      className="hidden"
                    />
                  </label>
                </div>

                {/* Current Product Photos Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {selectedProduct.images.map((img, idx) => (
                    <div
                      key={idx}
                      className={`relative rounded-xl bg-white border p-2 flex flex-col items-center gap-2 ${
                        idx === 0 ? 'border-[#16A34A] ring-1 ring-[#65D000]' : 'border-slate-200'
                      }`}
                    >
                      <img
                        src={img}
                        alt={`Product photo ${idx + 1}`}
                        className="w-full h-20 object-contain"
                      />
                      <div className="w-full flex items-center justify-between gap-1 text-[10px]">
                        {idx === 0 ? (
                          <span className="font-bold text-[#15803D]">Main Photo</span>
                        ) : (
                          <button
                            type="button"
                            onClick={() => handleSetMainImage(idx)}
                            className="font-semibold text-slate-600 hover:text-[#0F1619] cursor-pointer"
                          >
                            Make Main
                          </button>
                        )}
                        {selectedProduct.images.length > 1 && (
                          <button
                            type="button"
                            onClick={() => handleDeleteImage(idx)}
                            className="text-red-500 hover:text-red-700 cursor-pointer"
                            title="Delete photo"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Quick Presets + Add Photo URL */}
                <div className="flex flex-col sm:flex-row gap-2 pt-2 border-t border-slate-200">
                  <input
                    type="text"
                    value={newImageUrl}
                    onChange={(e) => setNewImageUrl(e.target.value)}
                    placeholder="Or paste image URL (https://... or /assets/...)"
                    className="flex-1 bg-white border border-slate-300 rounded-lg px-3 py-1.5 text-xs text-[#0F1619]"
                  />
                  <button
                    type="button"
                    onClick={handleAddImageUrl}
                    className="px-3.5 py-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-100 text-xs font-semibold text-[#0F1619] cursor-pointer"
                  >
                    + Add URL
                  </button>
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
                    className="w-full border border-slate-300 rounded-lg px-3.5 py-2 text-sm text-[#0F1619]"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Tagline</label>
                  <input
                    type="text"
                    value={selectedProduct.tagline}
                    onChange={(e) =>
                      setSelectedProduct({ ...selectedProduct, tagline: e.target.value })
                    }
                    className="w-full border border-slate-300 rounded-lg px-3.5 py-2 text-sm text-[#0F1619]"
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
                    className="w-full border border-slate-300 rounded-lg px-3.5 py-2 text-sm text-[#0F1619] font-bold"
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
                    className="w-full border border-slate-300 rounded-lg px-3.5 py-2 text-sm text-[#0F1619]"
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
                    className="w-full border border-slate-300 rounded-lg px-3.5 py-2 text-sm text-[#0F1619] font-bold"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Badge / Size Label
                  </label>
                  <input
                    type="text"
                    value={selectedProduct.power || ''}
                    onChange={(e) =>
                      setSelectedProduct({ ...selectedProduct, power: e.target.value })
                    }
                    className="w-full border border-slate-300 rounded-lg px-3.5 py-2 text-sm text-[#0F1619]"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Exclusive / Highlight Text
                  </label>
                  <input
                    type="text"
                    value={selectedProduct.badgeText || ''}
                    onChange={(e) =>
                      setSelectedProduct({ ...selectedProduct, badgeText: e.target.value })
                    }
                    placeholder="e.g. TRENDING #1 • ONLY IN INDIA BY FINDO"
                    className="w-full border border-slate-300 rounded-lg px-3.5 py-2 text-sm text-[#0F1619]"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Product Demo Video URL (Optional)
                  </label>
                  <input
                    type="text"
                    value={selectedProduct.video || ''}
                    onChange={(e) =>
                      setSelectedProduct({ ...selectedProduct, video: e.target.value })
                    }
                    placeholder="/assets/fan_video.mp4"
                    className="w-full border border-slate-300 rounded-lg px-3.5 py-2 text-xs font-mono text-[#0F1619]"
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
                    className="w-full border border-slate-300 rounded-lg px-3.5 py-2 text-sm text-[#0F1619]"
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
                    className="w-full border border-slate-300 rounded-lg px-3.5 py-2 text-sm text-[#0F1619]"
                  />
                </div>

                {/* Highlights Editor */}
                <div className="sm:col-span-2 pt-2 border-t border-slate-200">
                  <div className="flex items-center justify-between mb-2">
                    <label className="text-xs font-bold uppercase text-slate-700">
                      Bullet Highlights
                    </label>
                    <button
                      type="button"
                      onClick={() =>
                        setSelectedProduct({
                          ...selectedProduct,
                          highlights: [...selectedProduct.highlights, 'New highlight'],
                        })
                      }
                      className="text-xs font-semibold text-[#16A34A] hover:underline cursor-pointer"
                    >
                      + Add Bullet
                    </button>
                  </div>
                  <div className="space-y-2">
                    {selectedProduct.highlights.map((h, idx) => (
                      <div key={idx} className="flex items-center gap-2">
                        <input
                          type="text"
                          value={h}
                          onChange={(e) => {
                            const updated = [...selectedProduct.highlights];
                            updated[idx] = e.target.value;
                            setSelectedProduct({ ...selectedProduct, highlights: updated });
                          }}
                          className="flex-1 border border-slate-300 rounded-lg px-3 py-1.5 text-xs text-[#0F1619]"
                        />
                        <button
                          type="button"
                          onClick={() =>
                            setSelectedProduct({
                              ...selectedProduct,
                              highlights: selectedProduct.highlights.filter((_, i) => i !== idx),
                            })
                          }
                          className="text-red-500 p-1 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Specifications Editor */}
                <div className="sm:col-span-2 pt-2 border-t border-slate-200">
                  <div className="flex items-center justify-between mb-2">
                    <label className="text-xs font-bold uppercase text-slate-700">
                      Specifications Table
                    </label>
                    <button
                      type="button"
                      onClick={() =>
                        setSelectedProduct({
                          ...selectedProduct,
                          specifications: [
                            ...selectedProduct.specifications,
                            { label: 'Label', value: 'Value' },
                          ],
                        })
                      }
                      className="text-xs font-semibold text-[#16A34A] hover:underline cursor-pointer"
                    >
                      + Add Spec Row
                    </button>
                  </div>
                  <div className="space-y-2">
                    {selectedProduct.specifications.map((spec, idx) => (
                      <div key={idx} className="flex items-center gap-2">
                        <input
                          type="text"
                          value={spec.label}
                          onChange={(e) => {
                            const updated = [...selectedProduct.specifications];
                            updated[idx] = { ...updated[idx], label: e.target.value };
                            setSelectedProduct({ ...selectedProduct, specifications: updated });
                          }}
                          placeholder="Label"
                          className="w-1/3 border border-slate-300 rounded-lg px-3 py-1.5 text-xs text-[#0F1619]"
                        />
                        <input
                          type="text"
                          value={spec.value}
                          onChange={(e) => {
                            const updated = [...selectedProduct.specifications];
                            updated[idx] = { ...updated[idx], value: e.target.value };
                            setSelectedProduct({ ...selectedProduct, specifications: updated });
                          }}
                          placeholder="Value"
                          className="flex-1 border border-slate-300 rounded-lg px-3 py-1.5 text-xs text-[#0F1619]"
                        />
                        <button
                          type="button"
                          onClick={() =>
                            setSelectedProduct({
                              ...selectedProduct,
                              specifications: selectedProduct.specifications.filter(
                                (_, i) => i !== idx
                              ),
                            })
                          }
                          className="text-red-500 p-1 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-200 flex justify-end">
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-lg bg-[#0F1619] hover:bg-slate-800 text-white font-semibold text-sm flex items-center gap-2 cursor-pointer"
                >
                  <Save className="w-4 h-4 text-[#65D000]" />
                  <span>Save Product Changes</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ===================================================
          TAB 2: ORDERS MANAGEMENT
         =================================================== */}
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
                      ? 'bg-[#0F1619] text-white'
                      : 'bg-white border border-slate-200 text-slate-600'
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2">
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
                className="px-4 py-2 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-700 flex items-center gap-2 cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Export Orders JSON</span>
              </button>

              {orders.length > 0 && (
                confirmClearOrders ? (
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => {
                        clearAllOrders();
                        setConfirmClearOrders(false);
                        showNotification('All orders deleted.');
                      }}
                      className="px-3.5 py-2 rounded-lg bg-red-600 hover:bg-red-700 text-white text-xs font-bold cursor-pointer"
                    >
                      Confirm Delete All
                    </button>
                    <button
                      onClick={() => setConfirmClearOrders(false)}
                      className="px-3 py-2 rounded-lg border border-slate-300 bg-white text-xs font-semibold text-slate-600 cursor-pointer"
                    >
                      Keep
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => setConfirmClearOrders(true)}
                    className="px-4 py-2 rounded-lg border border-red-200 bg-white hover:bg-red-50 text-xs font-semibold text-red-600 flex items-center gap-1.5 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Delete All Orders</span>
                  </button>
                )
              )}
            </div>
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
                        <span className="text-base font-bold font-mono text-[#0F1619]">{ord.id}</span>
                        <span className="text-xs text-slate-500">
                          {new Date(ord.createdAt).toLocaleString('en-IN')}
                        </span>
                        <span
                          className={`px-2 py-0.5 rounded-full text-[11px] font-semibold uppercase ${
                            ord.paymentStatus === 'paid'
                              ? 'bg-[#F3FAF0] text-[#15803D]'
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
                        className="px-3 py-1.5 rounded-lg bg-[#16A34A] hover:bg-[#15803D] text-white text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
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
                        className="bg-slate-50 border border-slate-300 text-xs font-semibold rounded-lg px-2.5 py-1.5 text-[#0F1619]"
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
                        className="bg-slate-50 border border-slate-300 text-xs font-semibold rounded-lg px-2.5 py-1.5 text-[#0F1619]"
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
                          className="px-3 py-1.5 rounded-lg border border-amber-200 text-amber-700 hover:bg-amber-50 text-xs font-semibold cursor-pointer"
                        >
                          Cancel
                        </button>
                      )}

                      <button
                        onClick={() => {
                          deleteOrder(ord.id);
                          showNotification(`Order ${ord.id} deleted.`);
                        }}
                        className="px-2.5 py-1.5 rounded-lg border border-red-200 text-red-600 hover:bg-red-50 text-xs font-semibold flex items-center gap-1 cursor-pointer"
                        title="Delete order"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Delete</span>
                      </button>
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
                            <span className="text-[#0F1619] font-semibold block truncate">
                              {it.name}
                            </span>
                            <span className="text-slate-600">
                              Qty: {it.quantity} × ₹{it.price.toLocaleString('en-IN')}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="text-xs text-slate-600 p-3.5 rounded-lg bg-slate-50 border border-slate-200 space-y-1.5">
                      <p className="font-semibold text-[#0F1619]">
                        {ord.customer.houseBuilding}, {ord.customer.streetLocality}
                      </p>
                      <p>
                        {ord.customer.city}, {ord.customer.state} - {ord.customer.pinCode}
                      </p>
                      <p>Email: {ord.customer.email}</p>
                      {ord.codCharge ? <p>COD Charge: ₹{ord.codCharge}</p> : null}
                      {ord.warranty?.selected ? (
                        <div className="mt-2 p-2.5 rounded-md bg-white border border-slate-200 space-y-1">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="font-bold text-[#0F1619]">
                              Warranty: 1-Year (₹{ord.warranty.fee})
                            </span>
                            <span
                              className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                                ord.paymentStatus === 'paid' && ord.warranty.status === 'active'
                                  ? 'bg-[#F3FAF0] text-[#15803D]'
                                  : 'bg-amber-50 text-amber-700'
                              }`}
                            >
                              {ord.paymentStatus === 'paid' && ord.warranty.status === 'active'
                                ? 'Active'
                                : 'Pending Payment'}
                            </span>
                          </div>
                          <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                            <span>
                              Unboxing:{' '}
                              <strong>{formatWarrantyDate(ord.warranty.unboxingDate)}</strong>
                            </span>
                            <span className="text-[#15803D]">
                              Expiry:{' '}
                              <strong>
                                {ord.paymentStatus === 'paid' && ord.warranty.expiryDate
                                  ? formatWarrantyDate(ord.warranty.expiryDate)
                                  : 'Pending'}
                              </strong>
                            </span>
                          </div>
                          <div className="flex items-center gap-2 pt-1">
                            <span className="text-[11px] text-slate-500">Set Unboxing Date:</span>
                            <input
                              type="date"
                              value={ord.warranty.unboxingDate || ''}
                              onChange={(e) => {
                                recordOrderUnboxingDate(ord.id, e.target.value);
                                showNotification(`Unboxing date updated for ${ord.id}.`);
                              }}
                              className="px-2 py-1 rounded border border-slate-300 bg-white text-[11px] text-[#0F1619]"
                            />
                          </div>
                        </div>
                      ) : (
                        <p className="text-slate-500">
                          Warranty: <strong className="text-slate-700">No Warranty</strong>
                        </p>
                      )}
                      <div className="pt-2 mt-2 border-t border-slate-200 flex justify-between font-bold text-[#0F1619]">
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

      {/* ===================================================
          TAB 3: CUSTOMER INQUIRIES INBOX
         =================================================== */}
      {activeTab === 'inquiries' && (
        <div className="space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h3 className="text-lg font-bold text-[#0F1619]">Customer Inquiries</h3>
              <p className="text-xs text-slate-600">
                Every message submitted through the Contact Us form appears here automatically.
              </p>
            </div>
          </div>

          {inquiries.length === 0 ? (
            <div className="text-center py-14 rounded-2xl bg-white border border-slate-200 text-slate-500 text-sm">
              No customer inquiries yet. Messages sent on the Contact page will appear here.
            </div>
          ) : (
            <div className="space-y-4">
              {inquiries.map((inq) => (
                <div
                  key={inq.id}
                  className="p-5 sm:p-6 rounded-2xl bg-white border border-slate-200 space-y-3"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-200">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-sm font-bold font-mono text-[#0F1619]">{inq.id}</span>
                        <span
                          className={`px-2 py-0.5 rounded-full text-[11px] font-semibold uppercase ${
                            inq.status === 'resolved'
                              ? 'bg-[#F3FAF0] text-[#15803D]'
                              : inq.status === 'replied'
                              ? 'bg-slate-100 text-slate-700'
                              : 'bg-amber-50 text-amber-700'
                          }`}
                        >
                          {inq.status}
                        </span>
                        <span className="text-xs text-slate-500">
                          {new Date(inq.createdAt).toLocaleString('en-IN')}
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm font-semibold text-[#0F1619] mt-1">
                        {inq.name} • {inq.phone} • {inq.email}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        onClick={() => handleWhatsAppInquiry(inq)}
                        className="px-3 py-1.5 rounded-lg bg-[#16A34A] hover:bg-[#15803D] text-white text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
                      >
                        <MessageCircle className="w-3.5 h-3.5" />
                        <span>Reply on WhatsApp</span>
                      </button>

                      <select
                        value={inq.status}
                        onChange={(e) => {
                          updateInquiryStatus(inq.id, e.target.value as CustomerInquiry['status']);
                          showNotification('Inquiry status updated.');
                        }}
                        className="bg-slate-50 border border-slate-300 text-xs font-semibold rounded-lg px-2.5 py-1.5 text-[#0F1619]"
                      >
                        <option value="new">New</option>
                        <option value="replied">Replied</option>
                        <option value="resolved">Resolved</option>
                      </select>

                      <button
                        onClick={() => {
                          deleteInquiry(inq.id);
                          showNotification('Inquiry deleted.');
                        }}
                        className="px-2.5 py-1.5 rounded-lg border border-red-200 text-red-600 hover:bg-red-50 text-xs cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-1">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#16A34A] block">
                      Topic: {inq.inquiryType}
                    </span>
                    <p className="text-xs sm:text-sm text-slate-800 leading-relaxed">
                      {inq.message}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* ===================================================
          TAB 4: HOMEPAGE COPY & DEMO VIDEO EDITOR
         =================================================== */}
      {activeTab === 'content' && (
        <form
          onSubmit={handleSettingsSave}
          className="p-6 sm:p-8 rounded-2xl bg-white border border-slate-200 space-y-5"
        >
          <div className="border-b border-slate-200 pb-4">
            <h3 className="text-lg font-bold text-[#0F1619]">
              Homepage Headlines, Exclusive 35 cm Text &amp; Demo Video
            </h3>
            <p className="text-xs text-slate-600 mt-1">
              Edit all hero banners, announcement bar, India-exclusive messaging, and showcase video directly.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Hero Top Badge
              </label>
              <input
                type="text"
                value={localSettings.heroBadge}
                onChange={(e) => setLocalSettings({ ...localSettings, heroBadge: e.target.value })}
                className="w-full border border-slate-300 rounded-lg px-3.5 py-2 text-sm text-[#0F1619]"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Hero Main Headline
              </label>
              <input
                type="text"
                value={localSettings.heroHeadline}
                onChange={(e) =>
                  setLocalSettings({ ...localSettings, heroHeadline: e.target.value })
                }
                className="w-full border border-slate-300 rounded-lg px-3.5 py-2 text-sm text-[#0F1619] font-bold"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Hero Subtitle
              </label>
              <textarea
                rows={2}
                value={localSettings.heroSubtext}
                onChange={(e) =>
                  setLocalSettings({ ...localSettings, heroSubtext: e.target.value })
                }
                className="w-full border border-slate-300 rounded-lg px-3.5 py-2 text-sm text-[#0F1619]"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                35 cm India Exclusive Section Title
              </label>
              <input
                type="text"
                value={localSettings.exclusiveTitle}
                onChange={(e) =>
                  setLocalSettings({ ...localSettings, exclusiveTitle: e.target.value })
                }
                className="w-full border border-slate-300 rounded-lg px-3.5 py-2 text-sm text-[#0F1619]"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                35 cm India Exclusive Section Description
              </label>
              <textarea
                rows={2}
                value={localSettings.exclusiveDescription}
                onChange={(e) =>
                  setLocalSettings({ ...localSettings, exclusiveDescription: e.target.value })
                }
                className="w-full border border-slate-300 rounded-lg px-3.5 py-2 text-sm text-[#0F1619]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Demo Video Title
              </label>
              <input
                type="text"
                value={localSettings.showcaseVideoTitle}
                onChange={(e) =>
                  setLocalSettings({ ...localSettings, showcaseVideoTitle: e.target.value })
                }
                className="w-full border border-slate-300 rounded-lg px-3.5 py-2 text-sm text-[#0F1619]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Demo Video URL / Path
              </label>
              <input
                type="text"
                value={localSettings.showcaseVideoUrl}
                onChange={(e) =>
                  setLocalSettings({ ...localSettings, showcaseVideoUrl: e.target.value })
                }
                placeholder="/assets/fan_video.mp4"
                className="w-full border border-slate-300 rounded-lg px-3.5 py-2 text-sm font-mono text-[#0F1619]"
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
                  className="flex-1 border border-slate-300 rounded-lg px-3.5 py-2 text-sm text-[#0F1619]"
                />
                <label className="flex items-center gap-2 text-xs font-semibold text-slate-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={localSettings.showAnnouncement}
                    onChange={(e) =>
                      setLocalSettings({ ...localSettings, showAnnouncement: e.target.checked })
                    }
                    className="accent-[#0F1619] w-4 h-4"
                  />
                  <span>Show Top Bar</span>
                </label>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-200 flex justify-end">
            <button
              type="submit"
              className="px-6 py-2.5 rounded-lg bg-[#0F1619] hover:bg-slate-800 text-white font-semibold text-sm flex items-center gap-2 cursor-pointer"
            >
              <Save className="w-4 h-4 text-[#65D000]" />
              <span>Save Homepage Content</span>
            </button>
          </div>
        </form>
      )}

      {/* ===================================================
          TAB 5: RAZORPAY, COD FEE & CONTACT SETTINGS
         =================================================== */}
      {activeTab === 'settings' && (
        <form
          onSubmit={handleSettingsSave}
          className="p-6 sm:p-8 rounded-2xl bg-white border border-slate-200 space-y-6"
        >
          <div className="border-b border-slate-200 pb-4">
            <h3 className="text-lg font-bold text-[#0F1619]">
              Razorpay, COD Charge, Domain &amp; Contact Settings
            </h3>
            <p className="text-xs text-slate-600 mt-1">
              Manage Razorpay credentials, Cash on Delivery ₹69 charge, connected domain, and customer contact details.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Brand Name</label>
              <input
                type="text"
                value={localSettings.brandName}
                onChange={(e) => setLocalSettings({ ...localSettings, brandName: e.target.value })}
                className="w-full border border-slate-300 rounded-lg px-3.5 py-2 text-sm text-[#0F1619]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Connected Domain Name
              </label>
              <input
                type="text"
                value={localSettings.domainName || ''}
                onChange={(e) => setLocalSettings({ ...localSettings, domainName: e.target.value })}
                className="w-full border border-slate-300 rounded-lg px-3.5 py-2 text-sm text-[#0F1619]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Instagram Handle
              </label>
              <input
                type="text"
                value={localSettings.instagramHandle || ''}
                onChange={(e) =>
                  setLocalSettings({ ...localSettings, instagramHandle: e.target.value })
                }
                className="w-full border border-slate-300 rounded-lg px-3.5 py-2 text-sm text-[#0F1619]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Store Tagline
              </label>
              <input
                type="text"
                value={localSettings.tagline}
                onChange={(e) => setLocalSettings({ ...localSettings, tagline: e.target.value })}
                className="w-full border border-slate-300 rounded-lg px-3.5 py-2 text-sm text-[#0F1619]"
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
                className="w-full border border-slate-300 rounded-lg px-3.5 py-2 text-sm font-mono text-[#0F1619]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Razorpay Payment Link URL (Optional)
              </label>
              <input
                type="url"
                placeholder="https://rzp.io/l/your-link"
                value={localSettings.razorpayPaymentLink || ''}
                onChange={(e) =>
                  setLocalSettings({ ...localSettings, razorpayPaymentLink: e.target.value })
                }
                className="w-full border border-slate-300 rounded-lg px-3.5 py-2 text-sm text-[#0F1619]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Direct UPI ID</label>
              <input
                type="text"
                value={localSettings.upiId}
                onChange={(e) => setLocalSettings({ ...localSettings, upiId: e.target.value })}
                className="w-full border border-slate-300 rounded-lg px-3.5 py-2 text-sm font-mono text-[#0F1619]"
              />
              <span className="text-[11px] text-slate-500 block mt-1">
                Used to generate exact-amount UPI QR codes automatically at checkout.
              </span>
            </div>

            <div className="sm:col-span-2 p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span className="text-xs font-bold text-[#0F1619] block">
                    Your Custom UPI QR Code Image (GPay / PhonePe / Paytm QR)
                  </span>
                  <span className="text-[11px] text-slate-500">
                    Optional: Upload your own QR image, or leave empty to auto-generate dynamic exact-amount QR from your UPI ID.
                  </span>
                </div>
                <label className="px-3.5 py-2 rounded-lg bg-[#0F1619] hover:bg-slate-800 text-white text-xs font-semibold flex items-center gap-1.5 cursor-pointer">
                  <Upload className="w-3.5 h-3.5 text-[#65D000]" />
                  <span>Upload QR Image</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={async (e) => {
                      const file = e.target.files?.[0];
                      if (!file) return;
                      const url = await compressImageToDataUrl(file);
                      const next = { ...localSettings, upiQrImage: url };
                      setLocalSettings(next);
                      updateSettings(next);
                      showNotification('Uploaded custom UPI QR Code!');
                    }}
                    className="hidden"
                  />
                </label>
              </div>

              {localSettings.upiQrImage && (
                <div className="flex items-center gap-4 pt-2 border-t border-slate-200">
                  <img
                    src={localSettings.upiQrImage}
                    alt="Merchant UPI QR"
                    className="w-24 h-24 object-contain bg-white border border-slate-200 rounded-lg p-1"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      const next = { ...localSettings, upiQrImage: '' };
                      setLocalSettings(next);
                      updateSettings(next);
                      showNotification('Removed custom QR — using auto dynamic QR.');
                    }}
                    className="px-3 py-1.5 rounded-lg border border-red-200 text-red-600 hover:bg-red-50 text-xs font-semibold cursor-pointer"
                  >
                    Remove Custom QR (Use Auto QR)
                  </button>
                </div>
              )}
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
                className="w-full border border-slate-300 rounded-lg px-3.5 py-2 text-sm text-[#0F1619]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Cash on Delivery Fee (Default ₹69)
              </label>
              <input
                type="number"
                value={localSettings.codCharge ?? 69}
                onChange={(e) =>
                  setLocalSettings({ ...localSettings, codCharge: Number(e.target.value) })
                }
                className="w-full border border-slate-300 rounded-lg px-3.5 py-2 text-sm font-bold text-[#0F1619]"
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
                  className="accent-[#0F1619] w-4 h-4"
                />
                <span>Enable COD Option Inside Checkout</span>
              </label>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Call Number</label>
              <input
                type="text"
                value={localSettings.callNumber || ''}
                onChange={(e) => setLocalSettings({ ...localSettings, callNumber: e.target.value })}
                className="w-full border border-slate-300 rounded-lg px-3.5 py-2 text-sm text-[#0F1619]"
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
                className="w-full border border-slate-300 rounded-lg px-3.5 py-2 text-sm text-[#0F1619]"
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
                className="w-full border border-slate-300 rounded-lg px-3.5 py-2 text-sm text-[#0F1619]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Business Address
              </label>
              <input
                type="text"
                value={localSettings.contactAddress}
                onChange={(e) =>
                  setLocalSettings({ ...localSettings, contactAddress: e.target.value })
                }
                className="w-full border border-slate-300 rounded-lg px-3.5 py-2 text-sm text-[#0F1619]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Support Hours
              </label>
              <input
                type="text"
                value={localSettings.supportHours || ''}
                onChange={(e) =>
                  setLocalSettings({ ...localSettings, supportHours: e.target.value })
                }
                className="w-full border border-slate-300 rounded-lg px-3.5 py-2 text-sm text-[#0F1619]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Admin Password
              </label>
              <input
                type="password"
                value={localSettings.adminPasskey}
                onChange={(e) =>
                  setLocalSettings({ ...localSettings, adminPasskey: e.target.value })
                }
                className="w-full border border-slate-300 rounded-lg px-3.5 py-2 text-sm font-mono text-[#0F1619]"
              />
            </div>
          </div>

          <div className="pt-4 border-t border-slate-200 flex justify-end">
            <button
              type="submit"
              className="px-6 py-2.5 rounded-lg bg-[#0F1619] hover:bg-slate-800 text-white font-semibold text-sm flex items-center gap-2 cursor-pointer"
            >
              <Save className="w-4 h-4 text-[#65D000]" />
              <span>Save All Settings</span>
            </button>
          </div>
        </form>
      )}

      {/* ===================================================
          TAB 6: SUPABASE CLOUD DATABASE SYNC
         =================================================== */}
      {activeTab === 'database' && (
        <div className="p-6 sm:p-8 rounded-2xl bg-white border border-slate-200 space-y-6">
          <div className="border-b border-slate-200 pb-4">
            <h3 className="text-lg font-bold text-[#0F1619]">
              Cloud Database Connection (Supabase — Recommended Best Free Storage for Vercel)
            </h3>
            <p className="text-xs text-slate-600 mt-1 leading-relaxed">
              Connect a free Supabase PostgreSQL project so customer orders, inquiries, product edits, and photos save permanently across all phones and computers.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Supabase Project URL
              </label>
              <input
                type="url"
                placeholder="https://xxxxx.supabase.co"
                value={localSettings.supabaseUrl || ''}
                onChange={(e) =>
                  setLocalSettings({ ...localSettings, supabaseUrl: e.target.value })
                }
                className="w-full border border-slate-300 rounded-lg px-3.5 py-2 text-sm font-mono text-[#0F1619]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Supabase Publishable / Anon Key
              </label>
              <input
                type="password"
                placeholder="sb_publishable_... or eyJhbGciOi..."
                value={localSettings.supabaseAnonKey || ''}
                onChange={(e) =>
                  setLocalSettings({ ...localSettings, supabaseAnonKey: e.target.value })
                }
                className="w-full border border-slate-300 rounded-lg px-3.5 py-2 text-sm font-mono text-[#0F1619]"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleTestAndSyncSupabase}
              className="px-5 py-2.5 rounded-lg bg-[#0F1619] hover:bg-slate-800 text-white text-xs sm:text-sm font-semibold cursor-pointer"
            >
              Connect &amp; Sync All Store Data
            </button>
            {dbTestStatus && (
              <span className="text-xs font-semibold text-[#15803D]">{dbTestStatus}</span>
            )}
          </div>

          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-[#0F1619]">
                Step 1: Run this SQL once in Supabase &rarr; SQL Editor
              </span>
              <button
                type="button"
                onClick={() => {
                  navigator.clipboard.writeText(SUPABASE_SCHEMA_SQL);
                  setSqlCopied(true);
                  setTimeout(() => setSqlCopied(false), 2000);
                }}
                className="px-3 py-1 rounded border border-slate-300 bg-white text-xs font-semibold flex items-center gap-1 cursor-pointer"
              >
                <Copy className="w-3 h-3" />
                <span>{sqlCopied ? 'Copied!' : 'Copy SQL'}</span>
              </button>
            </div>
            <pre className="text-[11px] font-mono bg-[#0F1619] text-slate-200 p-4 rounded-lg overflow-x-auto leading-relaxed">
              {SUPABASE_SCHEMA_SQL}
            </pre>
          </div>
        </div>
      )}
    </div>
  );
};
