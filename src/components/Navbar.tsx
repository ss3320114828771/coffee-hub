'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

const navLinks = [
  { href: '/', label: 'Home', color: '#FFD700' },
  { href: '/about', label: 'About', color: '#FF6B6B' },
  { href: '/products', label: 'Products', color: '#4ECDC4' },
  { href: '/contact', label: 'Contact', color: '#A78BFA' },
  { href: '/introduction', label: 'Introduction', color: '#F472B6' },
  { href: '/directions', label: 'Directions', color: '#38BDF8' },
];

const adminLinks = [
  { href: '/admin/login', label: 'Admin Login', color: '#A3E635' },
  { href: '/cart', label: 'Cart', color: '#FBBF24' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [cartCount, setCartCount] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    // Update cart count from localStorage
    const updateCartCount = () => {
      const saved = localStorage.getItem('cart');
      if (saved) {
        const cart = JSON.parse(saved);
        const count = cart.reduce((sum: number, item: { quantity: number }) => sum + item.quantity, 0);
        setCartCount(count);
      }
    };
    updateCartCount();
    window.addEventListener('storage', updateCartCount);
    return () => window.removeEventListener('storage', updateCartCount);
  }, []);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-gradient-to-r from-coffee-900/95 via-coffee-800/95 to-coffee-900/95 backdrop-blur-xl shadow-2xl'
            : 'bg-transparent'
        }`}
      >
        {/* Animated Top Border */}
        <div className="h-1 bg-gradient-to-r from-accent-gold via-accent-coral via-accent-mint to-accent-lavender animate-gradient bg-300%" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <Link href="/" className="flex items-center space-x-2 group">
              <div className="relative">
                <div className="w-12 h-12 md:w-14 md:h-14 rounded-full bg-gradient-to-br from-accent-gold via-accent-coral to-accent-mint p-0.5 animate-spin-slow">
                  <div className="w-full h-full rounded-full bg-coffee-900 flex items-center justify-center">
                    <span className="text-2xl md:text-3xl">☕</span>
                  </div>
                </div>
                <div className="absolute -top-1 -right-1 w-4 h-4 bg-accent-lavender rounded-full animate-pulse" />
              </div>
              <div className="hidden sm:block">
                <h1 className="text-lg md:text-xl font-bold text-gradient">
                  Coffee Hub
                </h1>
                <p className="text-xs text-coffee-300">Premium Quality</p>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-1">
              {navLinks.map((link, index) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="relative px-4 py-2 text-sm font-medium text-coffee-100 hover:text-white transition-all duration-300 group"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <span className="relative z-10">{link.label}</span>
                  <div
                    className="absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    style={{
                      background: `linear-gradient(135deg, ${link.color}33, transparent)`,
                    }}
                  />
                  <div
                    className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 group-hover:w-full transition-all duration-300"
                    style={{ backgroundColor: link.color }}
                  />
                </Link>
              ))}
            </div>

            {/* Admin & Cart Links */}
            <div className="hidden lg:flex items-center space-x-3">
              {adminLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="relative px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-300 hover:scale-105"
                  style={{
                    background: `linear-gradient(135deg, ${link.color}22, ${link.color}11)`,
                    border: `1px solid ${link.color}44`,
                    color: link.color,
                  }}
                >
                  {link.label}
                  {link.label === 'Cart' && cartCount > 0 && (
                    <span className="absolute -top-2 -right-2 w-5 h-5 bg-accent-coral text-white text-xs rounded-full flex items-center justify-center animate-bounce-slow">
                      {cartCount}
                    </span>
                  )}
                </Link>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden relative w-12 h-12 rounded-xl bg-gradient-to-br from-accent-gold/20 to-accent-coral/20 border border-accent-gold/30 flex items-center justify-center group overflow-hidden"
              aria-label="Toggle menu"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-accent-gold/0 via-accent-gold/20 to-accent-gold/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
              <div className="relative w-6 h-5 flex flex-col justify-between">
                <span
                  className={`w-full h-0.5 bg-accent-gold rounded-full transition-all duration-300 ${
                    isOpen ? 'rotate-45 translate-y-2' : ''
                  }`}
                />
                <span
                  className={`w-full h-0.5 bg-accent-coral rounded-full transition-all duration-300 ${
                    isOpen ? 'opacity-0 scale-0' : ''
                  }`}
                />
                <span
                  className={`w-full h-0.5 bg-accent-mint rounded-full transition-all duration-300 ${
                    isOpen ? '-rotate-45 -translate-y-2' : ''
                  }`}
                />
              </div>
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 z-40 lg:hidden transition-all duration-500 ${
          isOpen ? 'visible' : 'invisible'
        }`}
      >
        {/* Backdrop */}
        <div
          className={`absolute inset-0 bg-coffee-900/80 backdrop-blur-md transition-opacity duration-500 ${
            isOpen ? 'opacity-100' : 'opacity-0'
          }`}
          onClick={() => setIsOpen(false)}
        />

        {/* Menu Panel */}
        <div
          className={`absolute top-0 right-0 w-80 max-w-[85vw] h-full bg-gradient-to-br from-coffee-900 via-coffee-800 to-coffee-900 border-l border-accent-gold/20 transform transition-transform duration-500 ${
            isOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          {/* Menu Header */}
          <div className="p-6 border-b border-coffee-700">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold text-gradient">Menu</h2>
                <p className="text-sm text-coffee-400">Navigate our shop</p>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="w-10 h-10 rounded-lg bg-accent-coral/20 border border-accent-coral/30 flex items-center justify-center text-accent-coral hover:bg-accent-coral/30 transition-colors"
              >
                ✕
              </button>
            </div>
          </div>

          {/* Menu Links */}
          <div className="p-4 space-y-2 overflow-y-auto max-h-[calc(100vh-200px)]">
            {navLinks.map((link, index) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="block p-4 rounded-xl transition-all duration-300 hover:translate-x-2 group"
                style={{
                  background: `linear-gradient(90deg, ${link.color}15, transparent)`,
                  borderLeft: `3px solid ${link.color}`,
                  animationDelay: `${index * 50}ms`,
                }}
              >
                <div className="flex items-center justify-between">
                  <span className="font-medium text-coffee-100 group-hover:text-white">
                    {link.label}
                  </span>
                  <span
                    className="w-8 h-8 rounded-lg flex items-center justify-center text-lg"
                    style={{ backgroundColor: `${link.color}22` }}
                  >
                    {getIcon(link.label)}
                  </span>
                </div>
              </Link>
            ))}

            {/* Divider */}
            <div className="h-px bg-gradient-to-r from-transparent via-accent-gold/30 to-transparent my-4" />

            {/* Admin Links */}
            {adminLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="block p-4 rounded-xl transition-all duration-300 hover:translate-x-2 group"
                style={{
                  background: `linear-gradient(90deg, ${link.color}15, transparent)`,
                  borderLeft: `3px solid ${link.color}`,
                }}
              >
                <div className="flex items-center justify-between">
                  <span className="font-medium text-coffee-100 group-hover:text-white">
                    {link.label}
                  </span>
                  <span
                    className="w-8 h-8 rounded-lg flex items-center justify-center text-lg"
                    style={{ backgroundColor: `${link.color}22` }}
                  >
                    {getIcon(link.label)}
                  </span>
                </div>
                {link.label === 'Cart' && cartCount > 0 && (
                  <div className="mt-2 flex items-center">
                    <span className="px-2 py-0.5 text-xs rounded-full bg-accent-coral/20 text-accent-coral">
                      {cartCount} items
                    </span>
                  </div>
                )}
              </Link>
            ))}
          </div>

          {/* Menu Footer */}
          <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-coffee-700 bg-coffee-900/50">
            <div className="text-center">
              <p className="text-sm text-coffee-400">Contact Us</p>
              <a
                href="tel:03084591993"
                className="text-accent-gold font-semibold hover:underline"
              >
                0308 4591993
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Spacer for fixed navbar */}
      <div className="h-20" />
    </>
  );
}

function getIcon(label: string): string {
  const icons: Record<string, string> = {
    Home: '🏠',
    About: 'ℹ️',
    Products: '☕',
    Contact: '📞',
    Introduction: '👋',
    Directions: '🗺️',
    'Admin Login': '🔐',
    Cart: '🛒',
  };
  return icons[label] || '•';
}