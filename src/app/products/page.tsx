'use client';

import { useState } from 'react';
import { products } from '@/lib/store';

const categories = ['All', 'Espresso', 'Specialty', 'Cold Drinks', 'Classic', 'Flavored', 'Traditional', 'Dessert'];

export default function ProductsPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProducts = products.filter(product => {
    const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          product.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleAddToCart = (product: typeof products[0]) => {
    const saved = localStorage.getItem('cart');
    const cart = saved ? JSON.parse(saved) : [];
    const existing = cart.find((item: { id: number }) => item.id === product.id);
    if (existing) {
      existing.quantity += 1;
    } else {
      cart.push({ ...product, quantity: 1 });
    }
    localStorage.setItem('cart', JSON.stringify(cart));
    window.dispatchEvent(new Event('storage'));
    
    // Show notification
    const notification = document.createElement('div');
    notification.className = 'fixed bottom-4 right-4 px-6 py-3 bg-gradient-to-r from-accent-gold to-accent-coral text-coffee-900 font-semibold rounded-lg shadow-lg z-50 animate-slide-up';
    notification.textContent = `${product.name} added to cart!`;
    document.body.appendChild(notification);
    setTimeout(() => notification.remove(), 2000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-coffee-900 via-coffee-800 to-coffee-900">
      {/* Hero Section */}
      <section className="relative py-16 px-4 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-0 w-96 h-96 bg-accent-mint/10 rounded-full blur-3xl" />
        </div>

        <div className="max-w-7xl mx-auto relative">
          <div className="text-center mb-12">
            <span className="inline-block px-4 py-1 rounded-full bg-accent-mint/20 text-accent-mint text-sm font-medium mb-4">
              Our Menu
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4">
              Premium <span className="text-gradient">Products</span>
            </h1>
            <p className="text-xl text-coffee-200 max-w-2xl mx-auto">
              Explore our carefully curated selection of handcrafted beverages
            </p>
          </div>

          {/* Search & Filter */}
          <div className="max-w-4xl mx-auto mb-12">
            {/* Search Bar */}
            <div className="relative mb-6">
              <input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-6 py-4 rounded-xl bg-coffee-800/50 border border-coffee-700/50 text-white placeholder-coffee-400 focus:border-accent-gold/50 focus:outline-none focus:ring-2 focus:ring-accent-gold/20 transition-all duration-300"
              />
              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-2xl">🔍</span>
            </div>

            {/* Category Filters */}
            <div className="flex flex-wrap gap-2 justify-center">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                    selectedCategory === cat
                      ? 'bg-gradient-to-r from-accent-gold to-accent-coral text-coffee-900 shadow-lg shadow-accent-gold/20'
                      : 'bg-coffee-800/50 text-coffee-200 hover:bg-coffee-700/50 hover:text-white border border-coffee-700/50'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Products Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map((product, index) => (
              <div
                key={product.id}
                className="group relative rounded-2xl overflow-hidden bg-gradient-to-br from-coffee-800/80 to-coffee-900/80 border border-coffee-700/50 hover:border-accent-gold/50 transition-all duration-500 hover:scale-[1.02] hover:shadow-2xl"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                {/* Product Image */}
                <div className="relative h-48 overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-t from-coffee-900 via-transparent to-transparent z-10" />
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  {/* Category Badge */}
                  <div className="absolute top-3 left-3 z-20">
                    <span className="px-3 py-1 rounded-full text-xs font-semibold bg-accent-gold/20 text-accent-gold border border-accent-gold/30 backdrop-blur">
                      {product.category}
                    </span>
                  </div>
                  {/* Rating */}
                  <div className="absolute top-3 right-3 z-20 flex items-center gap-1 px-2 py-1 rounded-full bg-coffee-900/80 backdrop-blur">
                    <span className="text-accent-gold">★</span>
                    <span className="text-sm text-white font-medium">{product.rating}</span>
                  </div>
                </div>

                {/* Product Info */}
                <div className="p-4">
                  <h3 className="text-lg font-bold text-white mb-2 group-hover:text-accent-gold transition-colors">
                    {product.name}
                  </h3>
                  <p className="text-sm text-coffee-300 mb-4 line-clamp-2">
                    {product.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="text-xl font-bold text-accent-coral">
                      Rs. {product.price}
                    </div>
                    <button
                      onClick={() => handleAddToCart(product)}
                      className="px-4 py-2 rounded-lg bg-gradient-to-r from-accent-gold to-accent-coral text-coffee-900 font-semibold text-sm hover:shadow-lg hover:shadow-accent-gold/30 transition-all duration-300 hover:scale-105 active:scale-95"
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* No Products Found */}
          {filteredProducts.length === 0 && (
            <div className="text-center py-16">
              <div className="text-6xl mb-4">☕</div>
              <h3 className="text-2xl font-bold text-white mb-2">No products found</h3>
              <p className="text-coffee-300">Try adjusting your search or filter</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}