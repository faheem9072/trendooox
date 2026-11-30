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

const AppContent: React.FC = () => {
  const { currentPath } = useShop();

  const renderCurrentRoute = () => {
    const cleanPath = currentPath.length > 1 && currentPath.endsWith('/') 
      ? currentPath.slice(0, -1) 
      : currentPath;

    if (cleanPath === '/' || cleanPath === '') {
      return <HomePage />;
    }
    if (cleanPath === '/products') {
      return <ProductsPage />;
    }
    if (cleanPath === '/product/fan') {
      return <ProductDetailPage productId="fan" />;
    }
    if (cleanPath === '/product/spotlight') {
      return <ProductDetailPage productId="spotlight" />;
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

    return <HomePage />;
  };

  return (
    <div className="relative min-h-screen bg-[var(--neu-bg)] text-[var(--neu-text-primary)] flex flex-col justify-between selection:bg-[var(--neu-accent)] selection:text-white transition-colors duration-300">
      {/* Top Floating Neumorphic Navigation Bar */}
      <Navbar />

      {/* Main Routed Page Content */}
      <main className="flex-1 w-full flex flex-col">
        {renderCurrentRoute()}
      </main>

      {/* Persistent Shopping Cart Slide-over Drawer */}
      <CartDrawer />

      {/* Quick Search Modal for Fan & Spotlight */}
      <QuickSearchModal />

      {/* Floating WhatsApp Quick Contact Button */}
      <WhatsAppButton />

      {/* Tactile Neumorphic Footer */}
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
