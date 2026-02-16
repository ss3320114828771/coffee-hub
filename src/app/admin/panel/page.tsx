'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { products } from '@/lib/store';

export default function AdminPanelPage() {
  const router = useRouter();
  const [isAuth, setIsAuth] = useState(false);
  const [productList, setProductList] = useState(products);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newProduct, setNewProduct] = useState({
    name: '',
    price: '',
    description: '',
    category: 'Espresso',
    image: '/n1.jpeg',
  });

  useEffect(() => {
    const auth = localStorage.getItem('adminAuth');
    if (auth !== 'true') {
      router.push('/admin/login');
    } else {
      setIsAuth(true);
    }
  }, [router]);

  const handleAddProduct = (e: React.FormEvent) => {
    e.preventDefault();
    const product = {
      id: productList.length + 1,
      name: newProduct.name,
      price: parseInt(newProduct.price),
      description: newProduct.description,
      category: newProduct.category,
      image: newProduct.image,
      rating: 4.5,
    };
    setProductList([...productList, product]);
    setShowAddForm(false);
    setNewProduct({ name: '', price: '', description: '', category: 'Espresso', image: '/n1.jpeg' });
  };

  const handleDeleteProduct = (id: number) => {
    setProductList(productList.filter(p => p.id !== id));
  };

  if (!isAuth) {
    return (
      <div className="min-h-screen bg-coffee-900 flex items-center justify-center">
        <div className="spinner" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-coffee-900 via-coffee-800 to-coffee-900">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-coffee-900/95 backdrop-blur border-b border-coffee-700/50">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/admin/dashboard" className="text-accent-gold hover:text-accent-coral transition-colors">
              ← Dashboard
            </Link>
            <span className="text-coffee-600">|</span>
            <h1 className="font-bold text-white">Product Management</h1>
          </div>
          <button
            onClick={() => setShowAddForm(true)}
            className="px-4 py-2 rounded-lg bg-gradient-to-r from-accent-gold to-accent-coral text-coffee-900 font-semibold text-sm hover:shadow-lg transition-all"
          >
            + Add Product
          </button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Add Product Modal */}
        {showAddForm && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-coffee-900/80 backdrop-blur">
            <div className="w-full max-w-md p-6 rounded-2xl bg-coffee-800 border border-coffee-700">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-white">Add New Product</h2>
                <button
                  onClick={() => setShowAddForm(false)}
                  className="w-8 h-8 rounded-lg bg-coffee-700/50 text-coffee-300 hover:text-white transition-colors"
                >
                  ✕
                </button>
              </div>
              <form onSubmit={handleAddProduct} className="space-y-4">
                <div>
                  <label className="block text-sm text-coffee-300 mb-1">Product Name</label>
                  <input
                    type="text"
                    required
                    value={newProduct.name}
                    onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg bg-coffee-700/50 border border-coffee-600/50 text-white focus:border-accent-gold/50 focus:outline-none transition-all"
                  />
                </div>
                <div>
                  <label className="block text-sm text-coffee-300 mb-1">Price (Rs.)</label>
                  <input
                    type="number"
                    required
                    value={newProduct.price}
                    onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg bg-coffee-700/50 border border-coffee-600/50 text-white focus:border-accent-gold/50 focus:outline-none transition-all"
                  />
                </div>
                <div>
                  <label className="block text-sm text-coffee-300 mb-1">Description</label>
                  <textarea
                    required
                    value={newProduct.description}
                    onChange={(e) => setNewProduct({ ...newProduct, description: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg bg-coffee-700/50 border border-coffee-600/50 text-white focus:border-accent-gold/50 focus:outline-none transition-all resize-none"
                    rows={3}
                  />
                </div>
                <div>
                  <label className="block text-sm text-coffee-300 mb-1">Category</label>
                  <select
                    value={newProduct.category}
                    onChange={(e) => setNewProduct({ ...newProduct, category: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg bg-coffee-700/50 border border-coffee-600/50 text-white focus:border-accent-gold/50 focus:outline-none transition-all"
                  >
                    <option>Espresso</option>
                    <option>Specialty</option>
                    <option>Cold Drinks</option>
                    <option>Classic</option>
                    <option>Flavored</option>
                    <option>Traditional</option>
                    <option>Dessert</option>
                  </select>
                </div>
                <button
                  type="submit"
                  className="w-full py-3 rounded-lg bg-gradient-to-r from-accent-gold to-accent-coral text-coffee-900 font-bold hover:shadow-lg transition-all"
                >
                  Add Product
                </button>
              </form>
            </div>
          </div>
        )}

        {/* Products Table */}
        <div className="rounded-xl bg-coffee-800/50 border border-coffee-700/50 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-coffee-700/30">
                <tr>
                  <th className="text-left text-sm text-coffee-400 p-4">Image</th>
                  <th className="text-left text-sm text-coffee-400 p-4">Name</th>
                  <th className="text-left text-sm text-coffee-400 p-4">Category</th>
                  <th className="text-left text-sm text-coffee-400 p-4">Price</th>
                  <th className="text-left text-sm text-coffee-400 p-4">Rating</th>
                  <th className="text-left text-sm text-coffee-400 p-4">Actions</th>
                </tr>
              </thead>
              <tbody>
                {productList.map((product) => (
                  <tr key={product.id} className="border-t border-coffee-700/30 hover:bg-coffee-700/20 transition-colors">
                    <td className="p-4">
                      <div className="w-12 h-12 rounded-lg overflow-hidden">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </td>
                    <td className="p-4 text-white font-medium">{product.name}</td>
                    <td className="p-4">
                      <span className="px-2 py-1 rounded-full text-xs bg-accent-gold/20 text-accent-gold">
                        {product.category}
                      </span>
                    </td>
                    <td className="p-4 text-accent-coral font-semibold">Rs. {product.price}</td>
                    <td className="p-4 text-accent-gold">★ {product.rating}</td>
                    <td className="p-4">
                      <div className="flex gap-2">
                        <button className="px-3 py-1 rounded bg-accent-mint/20 text-accent-mint text-sm hover:bg-accent-mint/30 transition-colors">
                          Edit
                        </button>
                        <button
                          onClick={() => handleDeleteProduct(product.id)}
                          className="px-3 py-1 rounded bg-accent-coral/20 text-accent-coral text-sm hover:bg-accent-coral/30 transition-colors"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}