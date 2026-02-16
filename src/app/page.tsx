'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { products, ownerInfo } from '@/lib/store';

export default function HomePage() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const featuredProducts = products.slice(0, 6);

  return (
    <div className="relative">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Animated Gradient Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-coffee-900 via-coffee-800 via-coffee-700 to-coffee-900 animate-gradient bg-300%" />
        
        {/* Floating Shapes */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 left-10 w-64 h-64 bg-accent-gold/10 rounded-full blur-3xl animate-float" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent-coral/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }} />
          <div className="absolute top-1/2 left-1/2 w-80 h-80 bg-accent-mint/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '4s' }} />
          
          {/* Coffee Beans Pattern */}
          {[...Array(8)].map((_, i) => (
            <div
              key={i}
              className="absolute text-6xl opacity-10 animate-float"
              style={{
                left: `${10 + i * 12}%`,
                top: `${20 + (i % 3) * 25}%`,
                animationDelay: `${i * 0.5}s`,
                animationDuration: `${5 + i}s`,
              }}
            >
              ☕
            </div>
          ))}
        </div>

        {/* Hero Content */}
        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
          <div
            className={`transition-all duration-1000 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'
            }`}
          >
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-accent-gold/20 to-accent-coral/20 border border-accent-gold/30 mb-6">
              <span className="w-2 h-2 bg-accent-gold rounded-full animate-pulse" />
              <span className="text-sm text-accent-gold font-medium">Premium Coffee Experience</span>
            </div>

            {/* Main Title */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black mb-6">
              <span className="block text-white mb-2">Welcome to</span>
              <span className="text-gradient animate-gradient bg-300%">Hafiz Sajid Syed</span>
              <span className="block text-white mt-2">Coffee Hub</span>
            </h1>

            <p className="text-lg sm:text-xl md:text-2xl text-coffee-200 mb-8 max-w-3xl mx-auto leading-relaxed">
              Experience the finest handcrafted coffee in a warm, inviting atmosphere. 
              Every cup tells a story of passion and perfection.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap justify-center gap-4 mb-12">
              <Link
                href="/products"
                className="box-btn box-btn-gold group"
              >
                <span className="relative z-10 flex items-center gap-2">
                  Explore Menu
                  <span className="group-hover:translate-x-1 transition-transform">→</span>
                </span>
              </Link>
              <Link
                href="/about"
                className="box-btn box-btn-coral group"
              >
                <span className="relative z-10 flex items-center gap-2">
                  Our Story
                  <span className="group-hover:rotate-12 transition-transform">📖</span>
                </span>
              </Link>
              <Link
                href="/contact"
                className="box-btn box-btn-mint group"
              >
                <span className="relative z-10 flex items-center gap-2">
                  Contact Us
                  <span className="group-hover:scale-125 transition-transform">📞</span>
                </span>
              </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
              {[
                { number: '500+', label: 'Happy Customers', color: '#FFD700' },
                { number: '50+', label: 'Coffee Varieties', color: '#FF6B6B' },
                { number: '5★', label: 'Rating', color: '#4ECDC4' },
                { number: '10+', label: 'Years Experience', color: '#A78BFA' },
              ].map((stat, i) => (
                <div
                  key={i}
                  className="p-4 rounded-xl bg-coffee-800/50 backdrop-blur border border-coffee-700/50 hover:border-opacity-100 transition-all duration-300 group"
                  style={{ borderColor: `${stat.color}33` }}
                >
                  <div
                    className="text-2xl md:text-3xl font-bold mb-1"
                    style={{ color: stat.color }}
                  >
                    {stat.number}
                  </div>
                  <div className="text-sm text-coffee-300">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce-slow">
          <div className="w-6 h-10 rounded-full border-2 border-accent-gold/50 flex items-start justify-center p-1">
            <div className="w-1.5 h-3 bg-accent-gold rounded-full animate-pulse" />
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="py-20 px-4 bg-gradient-to-b from-coffee-900 to-coffee-800">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-1 rounded-full bg-accent-mint/20 text-accent-mint text-sm font-medium mb-4">
              Our Specialties
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
              Featured <span className="text-gradient">Products</span>
            </h2>
            <p className="text-coffee-300 max-w-2xl mx-auto">
              Discover our carefully curated selection of premium coffee blends, each crafted to perfection.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {featuredProducts.map((product, index) => (
              <div
                key={product.id}
                className="group relative rounded-2xl overflow-hidden bg-gradient-to-br from-coffee-800/80 to-coffee-900/80 border border-coffee-700/50 hover:border-accent-gold/50 transition-all duration-500 hover:scale-[1.02] hover:shadow-2xl hover:shadow-accent-gold/10"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {/* Product Image */}
                <div className="relative h-48 sm:h-56 overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-t from-coffee-900 via-transparent to-transparent z-10" />
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  {/* Category Badge */}
                  <div className="absolute top-4 left-4 z-20">
                    <span className="px-3 py-1 rounded-full text-xs font-semibold bg-accent-gold/20 text-accent-gold border border-accent-gold/30">
                      {product.category}
                    </span>
                  </div>
                  {/* Rating */}
                  <div className="absolute top-4 right-4 z-20 flex items-center gap-1 px-2 py-1 rounded-full bg-coffee-900/80 backdrop-blur">
                    <span className="text-accent-gold">★</span>
                    <span className="text-sm text-white font-medium">{product.rating}</span>
                  </div>
                </div>

                {/* Product Info */}
                <div className="p-5">
                  <h3 className="text-lg font-bold text-white mb-2 group-hover:text-accent-gold transition-colors">
                    {product.name}
                  </h3>
                  <p className="text-sm text-coffee-300 mb-4 line-clamp-2">
                    {product.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="text-2xl font-bold text-accent-coral">
                      Rs. {product.price}
                    </div>
                    <button
                      onClick={() => {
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
                      }}
                      className="px-4 py-2 rounded-lg bg-gradient-to-r from-accent-gold to-accent-coral text-coffee-900 font-semibold text-sm hover:shadow-lg hover:shadow-accent-gold/30 transition-all duration-300 hover:scale-105"
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/products"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-accent-lavender/20 to-accent-mint/20 border border-accent-lavender/30 text-white font-semibold hover:border-accent-lavender/60 transition-all duration-300 hover:scale-105"
            >
              View All Products
              <span className="text-xl">→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Owner Section */}
      <section className="py-20 px-4 bg-gradient-to-b from-coffee-800 to-coffee-900 relative overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-0 w-96 h-96 bg-accent-gold/5 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent-coral/5 rounded-full blur-3xl" />
        </div>

        <div className="max-w-5xl mx-auto relative">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Image */}
            <div className="relative">
              <div className="relative w-64 h-64 sm:w-80 sm:h-80 mx-auto">
                {/* Rotating Border */}
                <div className="absolute inset-0 rounded-full bg-gradient-to-r from-accent-gold via-accent-coral via-accent-mint to-accent-lavender animate-spin-slow p-1">
                  <div className="w-full h-full rounded-full bg-coffee-800" />
                </div>
                {/* Image Container */}
                <div className="absolute inset-4 rounded-full overflow-hidden border-4 border-coffee-700">
                  <img
                    src="/n1.jpeg"
                    alt={ownerInfo.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                {/* Decorative Elements */}
                <div className="absolute -top-2 -right-2 w-12 h-12 bg-accent-gold rounded-full flex items-center justify-center text-2xl animate-bounce-slow">
                  ☕
                </div>
                <div className="absolute -bottom-2 -left-2 w-10 h-10 bg-accent-coral rounded-full flex items-center justify-center text-xl animate-bounce-slow" style={{ animationDelay: '0.5s' }}>
                  ★
                </div>
              </div>
            </div>

            {/* Info */}
            <div className="text-center md:text-left">
              <span className="inline-block px-4 py-1 rounded-full bg-accent-coral/20 text-accent-coral text-sm font-medium mb-4">
                Meet the Owner
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                {ownerInfo.name}
              </h2>
              <p className="text-coffee-300 mb-6 leading-relaxed">
                Passionate about bringing the finest coffee experience to our community. 
                With dedication to quality and customer satisfaction, we ensure every cup 
                is a memorable experience.
              </p>
              <div className="space-y-3">
                <div className="flex items-center gap-3 justify-center md:justify-start">
                  <span className="w-10 h-10 rounded-lg bg-accent-gold/20 flex items-center justify-center">
                    📞
                  </span>
                  <a href={`tel:${ownerInfo.phone}`} className="text-white hover:text-accent-gold transition-colors">
                    {ownerInfo.phone}
                  </a>
                </div>
                <div className="flex items-center gap-3 justify-center md:justify-start">
                  <span className="w-10 h-10 rounded-lg bg-accent-mint/20 flex items-center justify-center">
                    ✉️
                  </span>
                  <a href={`mailto:${ownerInfo.email}`} className="text-white hover:text-accent-mint transition-colors text-sm">
                    {ownerInfo.email}
                  </a>
                </div>
                <div className="flex items-center gap-3 justify-center md:justify-start">
                  <span className="w-10 h-10 rounded-lg bg-accent-lavender/20 flex items-center justify-center">
                    📍
                  </span>
                  <span className="text-white text-sm">{ownerInfo.address}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 bg-coffee-900">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-1 rounded-full bg-accent-lavender/20 text-accent-lavender text-sm font-medium mb-4">
              Why Choose Us
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-white">
              Our <span className="text-gradient">Features</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: '☕',
                title: 'Premium Quality',
                description: 'We source only the finest coffee beans from trusted suppliers worldwide.',
                color: '#FFD700',
              },
              {
                icon: '🚀',
                title: 'Fast Service',
                description: 'Quick and efficient service without compromising on quality.',
                color: '#FF6B6B',
              },
              {
                icon: '💯',
                title: '100% Satisfaction',
                description: 'Your satisfaction is our priority. We ensure every cup is perfect.',
                color: '#4ECDC4',
              },
              {
                icon: '🌟',
                title: 'Expert Baristas',
                description: 'Our skilled baristas craft each beverage with precision and care.',
                color: '#A78BFA',
              },
              {
                icon: '🌿',
                title: 'Fresh Ingredients',
                description: 'We use only fresh, high-quality ingredients in all our products.',
                color: '#F472B6',
              },
              {
                icon: '💰',
                title: 'Best Prices',
                description: 'Premium quality coffee at affordable prices for everyone.',
                color: '#38BDF8',
              },
            ].map((feature, index) => (
              <div
                key={index}
                className="group p-6 rounded-2xl bg-gradient-to-br from-coffee-800/50 to-coffee-900/50 border border-coffee-700/50 hover:border-opacity-100 transition-all duration-500 hover:scale-105"
                style={{ 
                  borderColor: `${feature.color}22`,
                }}
              >
                <div
                  className="w-16 h-16 rounded-xl flex items-center justify-center text-3xl mb-4 group-hover:scale-110 transition-transform duration-300"
                  style={{ backgroundColor: `${feature.color}22` }}
                >
                  {feature.icon}
                </div>
                <h3
                  className="text-xl font-bold mb-2 transition-colors duration-300"
                  style={{ color: feature.color }}
                >
                  {feature.title}
                </h3>
                <p className="text-coffee-300 text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-20 px-4 bg-gradient-to-b from-coffee-900 to-coffee-800">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-1 rounded-full bg-accent-rose/20 text-accent-rose text-sm font-medium mb-4">
              Our Gallery
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-white">
              Coffee <span className="text-gradient">Moments</span>
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {['n1.jpeg', 'n2.jpeg', 'n3.jpeg', 'n4.jpeg', 'n5.jpeg', 'n6.jpeg'].map((img, i) => (
              <div
                key={i}
                className="group relative aspect-square rounded-2xl overflow-hidden cursor-pointer"
                style={{ animationDelay: `${i * 100}ms` }}
              >
                <img
                  src={`/${img}`}
                  alt={`Coffee ${i + 1}`}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-coffee-900 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="w-12 h-12 rounded-full bg-accent-gold/80 flex items-center justify-center text-2xl">
                    👁️
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-accent-gold/10 via-accent-coral/10 to-accent-mint/10 relative overflow-hidden">
        <div className="absolute inset-0 bg-coffee-900/80" />
        <div className="max-w-4xl mx-auto text-center relative">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6">
            Ready to Experience the <span className="text-gradient">Best Coffee</span>?
          </h2>
          <p className="text-coffee-200 text-lg mb-8">
            Visit us today or order online. Your perfect cup of coffee awaits!
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/products"
              className="box-btn box-btn-gold"
            >
              Order Now
            </Link>
            <Link
              href="/directions"
              className="box-btn box-btn-mint"
            >
              Get Directions
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}