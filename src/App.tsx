import React, { useState, useEffect } from 'react';
import { CartProvider } from './context/CartContext';
import { ThemeProvider } from './context/ThemeContext';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';
import { ProductDetailModal } from './components/ProductDetailModal';
import { Toast } from './components/Toast';

import { HomePage } from './pages/HomePage';
import { ProductsPage } from './pages/ProductsPage';
import { CategoriesPage } from './pages/CategoriesPage';
import { CategoryDetailPage } from './pages/CategoryDetailPage';
import { CartPage } from './pages/CartPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';

import { Product } from './types';

export function AppContent() {
  const [activeTab, setActiveTab] = useState<string>('home');
  const [categoryParam, setCategoryParam] = useState<string>('all');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  // Scroll to top on tab change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeTab, categoryParam]);

  const handleNavigate = (tab: string, param?: string) => {
    if (tab === 'category' && param) {
      setCategoryParam(param);
    } else if (tab === 'products' && param) {
      setCategoryParam(param);
    } else {
      setCategoryParam('all');
    }
    setActiveTab(tab);
  };

  const handleSelectProduct = (product: Product) => {
    setSelectedProduct(product);
  };

  const handleCloseProductModal = () => {
    setSelectedProduct(null);
  };

  return (
    <div className="min-h-screen flex flex-col bg-background text-text transition-colors duration-300">
      {/* Header */}
      <Header
        activeTab={activeTab}
        onNavigate={handleNavigate}
        onOpenSearch={() => handleNavigate('products')}
      />

      {/* Main Content View Switch */}
      <main className="flex-1 pb-12">
        {activeTab === 'home' && (
          <HomePage
            onNavigate={handleNavigate}
            onSelectProduct={handleSelectProduct}
          />
        )}

        {activeTab === 'products' && (
          <ProductsPage
            initialCategory={categoryParam}
            onSelectProduct={handleSelectProduct}
            onNavigateHome={() => handleNavigate('home')}
          />
        )}

        {activeTab === 'categories' && (
          <CategoriesPage
            onSelectCategory={(id) => handleNavigate('category', id)}
            onNavigateHome={() => handleNavigate('home')}
          />
        )}

        {activeTab === 'category' && (
          <CategoryDetailPage
            categoryId={categoryParam}
            onSelectProduct={handleSelectProduct}
            onNavigateHome={() => handleNavigate('home')}
            onNavigateCategories={() => handleNavigate('categories')}
          />
        )}

        {activeTab === 'cart' && (
          <CartPage
            onNavigateHome={() => handleNavigate('home')}
            onNavigateProducts={() => handleNavigate('products')}
            onNavigateCheckout={() => handleNavigate('checkout')}
          />
        )}

        {activeTab === 'checkout' && (
          <CheckoutPage
            onNavigateHome={() => handleNavigate('home')}
            onNavigateCart={() => handleNavigate('cart')}
            onNavigateProducts={() => handleNavigate('products')}
          />
        )}

        {activeTab === 'about' && (
          <AboutPage
            onNavigateHome={() => handleNavigate('home')}
            onNavigateProducts={() => handleNavigate('products')}
          />
        )}

        {activeTab === 'contact' && (
          <ContactPage
            onNavigateHome={() => handleNavigate('home')}
          />
        )}
      </main>

      {/* Footer */}
      <Footer onNavigate={handleNavigate} />

      {/* Slide-over Cart Drawer */}
      <CartDrawer
        onNavigateToCart={() => handleNavigate('cart')}
        onNavigateToCheckout={() => handleNavigate('checkout')}
        onNavigateToProducts={() => handleNavigate('products')}
      />

      {/* Product Inspection Modal */}
      <ProductDetailModal
        product={selectedProduct}
        onClose={handleCloseProductModal}
        onSelectProduct={handleSelectProduct}
        onNavigateHome={() => handleNavigate('home')}
        onNavigateProducts={() => handleNavigate('products')}
        onNavigateCategory={(id) => handleNavigate('category', id)}
      />

      {/* Toast Notification Banner */}
      <Toast />
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <CartProvider>
        <AppContent />
      </CartProvider>
    </ThemeProvider>
  );
}
