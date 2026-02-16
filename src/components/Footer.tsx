import Link from 'next/link';
import { ownerInfo } from '@/lib/store';

export default function Footer() {
  return (
    <footer className="relative bg-gradient-to-br from-coffee-900 via-coffee-800 to-coffee-900 overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-accent-gold/5 rounded-full blur-3xl animate-pulse-slow" />
        <div className="absolute -top-20 -right-20 w-64 h-64 bg-accent-coral/5 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '1s' }} />
        <div className="absolute bottom-1/2 left-1/2 w-96 h-96 bg-accent-mint/5 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '2s' }} />
      </div>

      {/* Top Gradient Border */}
      <div className="h-1 bg-gradient-to-r from-accent-gold via-accent-coral via-accent-mint to-accent-lavender animate-gradient bg-300%" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          {/* Brand Section */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-14 h-14 rounded-full bg-gradient-to-br from-accent-gold via-accent-coral to-accent-mint p-0.5 animate-spin-slow">
                <div className="w-full h-full rounded-full bg-coffee-900 flex items-center justify-center">
                  <span className="text-3xl">☕</span>
                </div>
              </div>
              <div>
                <h3 className="text-xl font-bold text-gradient">Coffee Hub</h3>
                <p className="text-sm text-coffee-400">Premium Quality</p>
              </div>
            </div>
            <p className="text-coffee-300 mb-4 leading-relaxed">
              Welcome to Hafiz Sajid Syed Coffee Hub - your destination for premium coffee experiences. 
              Quality beans, expert roasting, and exceptional taste.
            </p>
            {/* Social Icons */}
            <div className="flex space-x-3">
              {['📱', '📘', '📸', '🐦'].map((icon, i) => (
                <button
                  key={i}
                  className="w-10 h-10 rounded-lg bg-coffee-700/50 border border-coffee-600 flex items-center justify-center text-lg hover:scale-110 hover:bg-accent-gold/20 hover:border-accent-gold/50 transition-all duration-300"
                  style={{ animationDelay: `${i * 100}ms` }}
                >
                  {icon}
                </button>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold text-white mb-4 flex items-center">
              <span className="w-8 h-0.5 bg-accent-gold mr-2" />
              Quick Links
            </h4>
            <ul className="space-y-2">
              {['Home', 'About', 'Products', 'Contact', 'Introduction'].map((link, i) => (
                <li key={link}>
                  <Link
                    href={link === 'Home' ? '/' : `/${link.toLowerCase()}`}
                    className="text-coffee-300 hover:text-accent-gold transition-colors duration-300 flex items-center group"
                  >
                    <span className="w-0 h-0.5 bg-accent-gold mr-0 group-hover:w-4 group-hover:mr-2 transition-all duration-300" />
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Products */}
          <div>
            <h4 className="text-lg font-bold text-white mb-4 flex items-center">
              <span className="w-8 h-0.5 bg-accent-coral mr-2" />
              Products
            </h4>
            <ul className="space-y-2">
              {['Espresso', 'Cappuccino', 'Latte', 'Mocha', 'Cold Brew', 'Turkish Coffee'].map((item) => (
                <li key={item}>
                  <Link
                    href="/products"
                    className="text-coffee-300 hover:text-accent-coral transition-colors duration-300 flex items-center group"
                  >
                    <span className="w-0 h-0.5 bg-accent-coral mr-0 group-hover:w-4 group-hover:mr-2 transition-all duration-300" />
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-bold text-white mb-4 flex items-center">
              <span className="w-8 h-0.5 bg-accent-mint mr-2" />
              Contact Us
            </h4>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <span className="w-8 h-8 rounded-lg bg-accent-gold/20 flex items-center justify-center flex-shrink-0">
                  👤
                </span>
                <div>
                  <p className="text-sm text-coffee-400">Owner</p>
                  <p className="text-white font-medium">{ownerInfo.name}</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <span className="w-8 h-8 rounded-lg bg-accent-coral/20 flex items-center justify-center flex-shrink-0">
                  📞
                </span>
                <div>
                  <p className="text-sm text-coffee-400">Phone</p>
                  <a href={`tel:${ownerInfo.phone}`} className="text-white font-medium hover:text-accent-coral transition-colors">
                    {ownerInfo.phone}
                  </a>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <span className="w-8 h-8 rounded-lg bg-accent-mint/20 flex items-center justify-center flex-shrink-0">
                  ✉️
                </span>
                <div>
                  <p className="text-sm text-coffee-400">Email</p>
                  <a href={`mailto:${ownerInfo.email}`} className="text-white font-medium hover:text-accent-mint transition-colors text-sm">
                    {ownerInfo.email}
                  </a>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <span className="w-8 h-8 rounded-lg bg-accent-lavender/20 flex items-center justify-center flex-shrink-0">
                  📍
                </span>
                <div>
                  <p className="text-sm text-coffee-400">Address</p>
                  <p className="text-white font-medium text-sm">{ownerInfo.address}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-12 pt-8 border-t border-coffee-700">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-coffee-400 text-sm text-center md:text-left">
              © 2024 {ownerInfo.shopName}. All rights reserved.
            </p>
            <div className="flex items-center space-x-4 text-sm text-coffee-400">
              <Link href="/admin/login" className="hover:text-accent-gold transition-colors">
                Admin
              </Link>
              <span className="text-coffee-600">|</span>
              <Link href="/directions" className="hover:text-accent-gold transition-colors">
                Directions
              </Link>
              <span className="text-coffee-600">|</span>
              <Link href="/contact" className="hover:text-accent-gold transition-colors">
                Support
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}