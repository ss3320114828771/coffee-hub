'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

interface CartItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
  image: string;
}

export default function CartPage() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('cart');
    if (saved) {
      setCart(JSON.parse(saved));
    }
    setIsLoaded(true);
  }, []);

  const updateCart = (newCart: CartItem[]) => {
    setCart(newCart);
    localStorage.setItem('cart', JSON.stringify(newCart));
    window.dispatchEvent(new Event('storage'));
  };

  const updateQuantity = (id: number, quantity: number) => {
    if (quantity <= 0) {
      updateCart(cart.filter(item => item.id !== id));
    } else {
      updateCart(cart.map(item => item.id === id ? { ...item, quantity } : item));
    }
  };

  const removeItem = (id: number) => {
    updateCart(cart.filter(item => item.id !== id));
  };

  const clearCart = () => {
    updateCart([]);
  };

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  if (!isLoaded) {
    return (
      <div className="min-h-screen bg-coffee-900 flex items-center justify-center">
        <div className="spinner" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-coffee-900 via-coffee-800 to-coffee-900">
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <span className="inline-block px-4 py-1 rounded-full bg-accent-gold/20 text-accent-gold text-sm font-medium mb-4">
              Shopping Cart
            </span>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Your <span className="text-gradient">Cart</span>
            </h1>
            <p className="text-coffee-200">
              {itemCount > 0 ? `${itemCount} item${itemCount > 1 ? 's' : ''} in your cart` : 'Your cart is empty'}
            </p>
          </div>

          {cart.length === 0 ? (
            <div className="text-center py-16">
              <div className="w-32 h-32 mx-auto mb-8 rounded-full bg-coffee-800/50 flex items-center justify-center text-6xl">
                🛒
              </div>
              <h2 className="text-2xl font-bold text-white mb-4">Your cart is empty</h2>
              <p className="text-coffee-300 mb-8">Looks like you haven&apos;t added anything yet</p>
              <Link
                href="/products"
                className="box-btn box-btn-gold"
              >
                Browse Products
              </Link>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Cart Items */}
              <div className="space-y-4">
                {cart.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center gap-4 p-4 rounded-xl bg-coffee-800/50 border border-coffee-700/50 hover:border-accent-gold/30 transition-all duration-300"
                  >
                    {/* Product Image */}
                    <div className="w-20 h-20 rounded-lg overflow-hidden flex-shrink-0">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    {/* Product Info */}
                    <div className="flex-grow">
                      <h3 className="text-lg font-bold text-white">{item.name}</h3>
                      <p className="text-accent-coral font-semibold">Rs. {item.price}</p>
                    </div>

                    {/* Quantity Controls */}
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="w-8 h-8 rounded-lg bg-coffee-700/50 text-white hover:bg-accent-coral/20 transition-colors"
                      >
                        -
                      </button>
                      <span className="w-10 text-center text-white font-semibold">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="w-8 h-8 rounded-lg bg-coffee-700/50 text-white hover:bg-accent-gold/20 transition-colors"
                      >
                        +
                      </button>
                    </div>

                    {/* Item Total */}
                    <div className="text-right">
                      <p className="text-xl font-bold text-accent-gold">
                        Rs. {item.price * item.quantity}
                      </p>
                      <button
                        onClick={() => removeItem(item.id)}
                        className="text-sm text-accent-coral hover:underline"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Cart Summary */}
              <div className="p-6 rounded-xl bg-gradient-to-br from-coffee-800/80 to-coffee-900/80 border border-coffee-700/50">
                <div className="space-y-3 mb-6">
                  <div className="flex justify-between text-coffee-200">
                    <span>Subtotal</span>
                    <span>Rs. {total}</span>
                  </div>
                  <div className="flex justify-between text-coffee-200">
                    <span>Delivery</span>
                    <span className="text-accent-mint">Free</span>
                  </div>
                  <div className="h-px bg-coffee-700" />
                  <div className="flex justify-between text-xl font-bold">
                    <span className="text-white">Total</span>
                    <span className="text-accent-gold">Rs. {total}</span>
                  </div>
                </div>

                <div className="space-y-3">
                  <button className="w-full py-4 rounded-xl bg-gradient-to-r from-accent-gold to-accent-coral text-coffee-900 font-bold text-lg hover:shadow-lg hover:shadow-accent-gold/30 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]">
                    Proceed to Checkout
                  </button>
                  <button
                    onClick={clearCart}
                    className="w-full py-3 rounded-xl bg-coffee-700/50 text-coffee-200 hover:text-accent-coral transition-colors"
                  >
                    Clear Cart
                  </button>
                </div>
              </div>

              {/* Continue Shopping */}
              <div className="text-center">
                <Link
                  href="/products"
                  className="inline-flex items-center gap-2 text-accent-mint hover:text-accent-gold transition-colors"
                >
                  <span>←</span>
                  <span>Continue Shopping</span>
                </Link>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}