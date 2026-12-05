import React, { useEffect } from 'react';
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
import { OrderHistoryPage } from './pages/OrderHistoryPage';

const SITE_ORIGIN = 'https://getfindo.in';

const ROUTE_SEO: Record<string, { title: string; description: string; robots?: string }> = {
  '/': {
    title: 'Findo — 3D Hologram LED Fans & Smart Lighting Store',
    description:
      'Findo official online store in India. Shop 35 cm – 2 Blade (₹3,599), 42 cm – 2 Blade (₹3,999), and 45 cm – 4 Blade (₹9,999) 3D Hologram LED Fans with shipping included.',
  },
  '/products': {
    title: 'Products — Findo 3D Hologram LED Fans & Lighting',
    description:
      'Explore Findo 35 cm 2-Blade, 42 cm 2-Blade, 45 cm 4-Blade 3D Hologram LED Fans and 35W LED Spotlights for retail displays, cafes, and showrooms.',
  },
  '/about': {
    title: 'About Findo — 3D Hologram Display Technology in India',
    description:
      'Learn about Findo, India’s dedicated brand for commercial 3D Hologram LED Fans and precision architectural LED spotlights.',
  },
  '/contact': {
    title: 'Contact Findo — Support & Bulk Orders',
    description:
      'Contact Findo support at +91 70253 87764 or findohub7@gmail.com for product demos, installation help, and wholesale inquiries.',
  },
  '/checkout': {
    title: 'Checkout — Findo',
    description: 'Complete your Findo order securely via Razorpay, UPI, or Cash on Delivery.',
    robots: 'noindex, nofollow',
  },
  '/admin': {
    title: 'Store Admin — Findo',
    description: 'Findo store administration.',
    robots: 'noindex, nofollow',
  },
  '/privacy-policy': {
    title: 'Privacy Policy — Findo',
    description: 'Findo official privacy policy.',
  },
  '/terms': {
    title: 'Terms & Conditions — Findo',
    description: 'Findo official terms and conditions.',
  },
  '/refund-policy': {
    title: 'Refund & Cancellation Policy — Findo',
    description: 'Findo official refund and return policy.',
  },
  '/shipping-policy': {
    title: 'Shipping Policy — Findo',
    description: 'Findo pan-India shipping and delivery policy.',
  },
  '/warranty-policy': {
    title: 'Warranty & Damage Claim Policy — Findo',
    description:
      'Findo 1-Year Warranty activation from unboxing date, 2-hour damaged product reporting policy, and warranty exclusions.',
  },
  '/orders': {
    title: 'My Orders & Warranty — Findo',
    description: 'Track Findo order history, warranty activation, and expiry dates.',
    robots: 'noindex, nofollow',
  },
};

function upsertMetaTag(name: string, content: string) {
  let meta = document.querySelector<HTMLMetaElement>(`meta[name="${name}"]`);
  if (!meta) {
    meta = document.createElement('meta');
    meta.name = name;
    document.head.appendChild(meta);
  }
  meta.content = content;
}

function upsertCanonical(href: string) {
  let link = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.rel = 'canonical';
    document.head.appendChild(link);
  }
  link.href = href;
}

const AppContent: React.FC = () => {
  const { currentPath, products } = useShop();

  const cleanPath =
    currentPath.length > 1 && currentPath.endsWith('/')
      ? currentPath.slice(0, -1)
      : currentPath || '/';

  useEffect(() => {
    // Unknown/legacy routes (e.g. cached URLs from previous brand) are marked noindex so search engines drop them.
    let meta = ROUTE_SEO[cleanPath];
    let canonicalPath = cleanPath;

    if (!meta && cleanPath.startsWith('/product/')) {
      const id = cleanPath.replace('/product/', '');
      const matched = products.find((p) => p.id === id);
      if (matched) {
        meta = {
          title: `${matched.name} — Findo`,
          description: matched.tagline || `${matched.name} available at Findo official online store.`,
        };
      }
    }

    if (!meta) {
      meta = {
        ...ROUTE_SEO['/'],
        robots: 'noindex, follow',
      };
      canonicalPath = '/';
    }

    document.title = meta.title;
    upsertMetaTag('description', meta.description);
    upsertMetaTag('robots', meta.robots || 'index, follow');
    upsertCanonical(`${SITE_ORIGIN}${canonicalPath === '/' ? '/' : canonicalPath}`);
  }, [cleanPath, products]);

  const renderCurrentRoute = () => {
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
    if (cleanPath === '/warranty-policy') {
      return <PolicyPage type="warranty" />;
    }
    if (cleanPath === '/orders') {
      return <OrderHistoryPage />;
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
