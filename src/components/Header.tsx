import React, { useState } from 'react';
import { siteConfig } from '../config';
import { useCart } from '../context/CartContext';
import { useTheme } from '../context/ThemeContext';
import { ShoppingBag, Search, Sun, Moon, Menu, X, Coffee, PhoneCall, Info, LayoutGrid, Home, ChevronLeft } from 'lucide-react';

interface HeaderProps {
  activeTab: string;
  onNavigate: (tab: string, param?: string) => void;
  onOpenSearch?: () => void;
}

export const Header: React.FC<HeaderProps> = ({ activeTab, onNavigate, onOpenSearch }) => {
  const { totalItems, openCart } = useCart();
  const { theme, toggleTheme } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'الرئيسية', icon: Home },
    { id: 'products', label: 'المنتجات', icon: Coffee },
    { id: 'categories', label: 'التصنيفات', icon: LayoutGrid },
    { id: 'about', label: 'عن المحمصة', icon: Info },
    { id: 'contact', label: 'تواصل معنا', icon: PhoneCall },
  ];

  const handleNavClick = (id: string) => {
    onNavigate(id);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-surface/90 backdrop-blur-md border-b border-border transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
        {/* Mobile Menu Toggle & Brand Logo */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-muted hover:text-text rounded-lg hover:bg-background transition-colors"
            aria-label="قائمة الملاحة"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>

          <button
            type="button"
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-2.5 text-right group"
          >
            <div className="w-10 h-10 rounded-xl bg-primary text-accent flex items-center justify-center font-bold text-xl shadow-md group-hover:scale-105 transition-transform">
              <Coffee className="w-5 h-5 text-accent" />
            </div>
            <div>
              <span className="font-extrabold text-lg sm:text-xl text-text block leading-tight tracking-tight">
                {siteConfig.shortName}
              </span>
              <span className="text-[10px] text-muted block -mt-0.5 font-medium">
                محمصة ومطحنة
              </span>
            </div>
          </button>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-1 bg-background/60 p-1.5 rounded-2xl border border-border/50">
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl font-medium text-sm transition-all duration-200 ${
                  isActive
                    ? 'bg-primary text-white shadow-sm'
                    : 'text-muted hover:text-text hover:bg-surface'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-accent' : ''}`} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Right Action Controls */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Search Button */}
          <button
            type="button"
            onClick={() => {
              if (onOpenSearch) onOpenSearch();
              else onNavigate('products');
            }}
            className="p-2.5 text-muted hover:text-text rounded-xl hover:bg-background border border-border/50 transition-colors flex items-center gap-2 text-xs font-medium"
            title="البحث عن منتج"
          >
            <Search className="w-4 h-4 text-accent" />
            <span className="hidden lg:inline text-muted">ابحث عن منتج...</span>
          </button>

          {/* Theme Toggle */}
          <button
            type="button"
            onClick={toggleTheme}
            className="p-2.5 text-muted hover:text-text rounded-xl hover:bg-background border border-border/50 transition-colors"
            title={theme === 'light' ? 'الوضع الداكن' : 'الوضع الفاتح'}
          >
            {theme === 'light' ? <Moon className="w-4 h-4 text-secondary" /> : <Sun className="w-4 h-4 text-accent" />}
          </button>

          {/* Cart Button with Count */}
          <button
            type="button"
            onClick={openCart}
            className="relative bg-accent text-white p-2.5 sm:px-4 sm:py-2.5 rounded-xl font-bold text-sm flex items-center gap-2 shadow-md hover:bg-accent-hover transition-colors"
          >
            <ShoppingBag className="w-5 h-5" />
            <span className="hidden sm:inline">السلة</span>
            {totalItems > 0 && (
              <span className="bg-primary text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-extrabold border border-accent">
                {totalItems}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-border bg-surface p-4 space-y-2 animate-in slide-in-from-top duration-200 shadow-xl">
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`w-full flex items-center justify-between p-3 rounded-xl font-medium text-sm transition-colors ${
                  isActive ? 'bg-primary text-white' : 'text-text hover:bg-background'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon className={`w-5 h-5 ${isActive ? 'text-accent' : 'text-muted'}`} />
                  <span>{item.label}</span>
                </div>
                <ChevronLeft className="w-4 h-4 text-muted" />
              </button>
            );
          })}
        </div>
      )}
    </header>
  );
};
