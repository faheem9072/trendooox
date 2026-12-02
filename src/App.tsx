import React from 'react';
import { ShopProvider, useShop } from './context/ShopContext';
import { Navbar } from './components/Navbar';
import { CartDrawer } from './components/CartDrawer';
import { QuickSearchModal } from './components/QuickSearchModal';
import { WhatsAppButton } from './components/WhatsAppButton';
import { Footer } from './components/Footer';

// Pages
import { HomePage } from './pages/HomePage';
import { ProductsPage } from './pages/ProductsPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { AdminDashboard } from './pages/AdminDashboard';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { PolicyPage } from './pages/PolicyPage';

const AppContent: React.FC = () => {
  const { currentPath } = useShop();

  const renderCurrentRoute = () => {
    const cleanPath =
      currentPath.length > 1 && currentPath.endsWith('/')
        ? currentPath.slice(0, -1)
        : currentPath;

    if (cleanPath === '/' || cleanPath === '') {
      return <HomePage />;
    }
    if (cleanPath === '/products') {
      return <ProductsPage />;
    }
    if (cleanPath.startsWith('/product/')) {
      const id = cleanPath.replace('/product/', '');
      return <ProductDetailPage productId={id} />;
    }
    if (cleanPath === '/about') {
      return <AboutPage />;
    }
    if (cleanPath === '/contact') {
      return <ContactPage />;
    }
    if (cleanPath === '/checkout') {
      return <CheckoutPage />;
    }
    if (cleanPath === '/admin') {
      return <AdminDashboard />;
    }
    if (cleanPath === '/privacy-policy') {
      return <PolicyPage type="privacy" />;
    }
    if (cleanPath === '/terms') {
      return <PolicyPage type="terms" />;
    }
    if (cleanPath === '/refund-policy') {
      return <PolicyPage type="refund" />;
    }
    if (cleanPath === '/shipping-policy') {
      return <PolicyPage type="shipping" />;
    }

    return <HomePage />;
  };

  return (
    <div className="relative min-h-screen bg-white text-slate-900 flex flex-col justify-between">
      <Navbar />
      <main className="flex-1 w-full flex flex-col">{renderCurrentRoute()}</main>
      <CartDrawer />
      <QuickSearchModal />
      <WhatsAppButton />
      <Footer />
    </div>
  );
};

export default function App() {
  return (
    <ShopProvider>
      <AppContent />
    </ShopProvider>
  );
}
