'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { products, ownerInfo } from '@/lib/store';

interface Order {
  id: string;
  customer: string;
  items: number;
  total: number;
  status: string;
  date: string;
}

export default function AdminDashboardPage() {
  const router = useRouter();
  const [isAuth, setIsAuth] = useState(false);
  const [stats, setStats] = useState({
    totalOrders: 127,
    totalRevenue: 84500,
    totalProducts: products.length,
    totalCustomers: 89,
  });

  // Mock orders
  const orders: Order[] = [
    { id: 'ORD001', customer: 'Ahmed Khan', items: 3, total: 1650, status: 'Completed', date: '2024-01-15' },
    { id: 'ORD002', customer: 'Fatima Ali', items: 2, total: 950, status: 'Pending', date: '2024-01-15' },
    { id: 'ORD003', customer: 'Usman Malik', items: 5, total: 2800, status: 'Processing', date: '2024-01-14' },
    { id: 'ORD004', customer: 'Ayesha Bibi', items: 1, total: 450, status: 'Completed', date: '2024-01-14' },
  ];

  useEffect(() => {
    const auth = localStorage.getItem('adminAuth');
    if (auth !== 'true') {
      router.push('/admin/login');
    } else {
      setIsAuth(true);
    }
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem('adminAuth');
    router.push('/admin/login');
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
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-accent-gold to-accent-coral flex items-center justify-center">
              ☕
            </div>
            <div>
              <h1 className="font-bold text-white">Admin Dashboard</h1>
              <p className="text-xs text-coffee-400">{ownerInfo.shopName}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Link
              href="/admin/panel"
              className="px-4 py-2 rounded-lg bg-accent-mint/20 text-accent-mint text-sm font-medium hover:bg-accent-mint/30 transition-colors"
            >
              Manage Products
            </Link>
            <button
              onClick={handleLogout}
              className="px-4 py-2 rounded-lg bg-accent-coral/20 text-accent-coral text-sm font-medium hover:bg-accent-coral/30 transition-colors"
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {[
            { label: 'Total Orders', value: stats.totalOrders, icon: '📦', color: '#FFD700' },
            { label: 'Total Revenue', value: `Rs. ${stats.totalRevenue}`, icon: '💰', color: '#4ECDC4' },
            { label: 'Products', value: stats.totalProducts, icon: '☕', color: '#A78BFA' },
            { label: 'Customers', value: stats.totalCustomers, icon: '👥', color: '#FF6B6B' },
          ].map((stat, i) => (
            <div
              key={i}
              className="p-5 rounded-xl bg-coffee-800/50 border border-coffee-700/50 hover:border-opacity-100 transition-all duration-300"
              style={{ borderColor: `${stat.color}33` }}
            >
              <div className="flex items-center gap-3 mb-2">
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center text-xl"
                  style={{ backgroundColor: `${stat.color}22` }}
                >
                  {stat.icon}
                </div>
                <span className="text-sm text-coffee-400">{stat.label}</span>
              </div>
              <div className="text-2xl font-bold" style={{ color: stat.color }}>
                {stat.value}
              </div>
            </div>
          ))}
        </div>

        {/* Charts Section */}
        <div className="grid lg:grid-cols-2 gap-6 mb-8">
          {/* Revenue Chart */}
          <div className="p-6 rounded-xl bg-coffee-800/50 border border-coffee-700/50">
            <h3 className="text-lg font-bold text-white mb-4">Weekly Revenue</h3>
            <div className="flex items-end justify-between h-48 gap-2">
              {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, i) => {
                const heights = [60, 80, 70, 90, 75, 95, 85];
                return (
                  <div key={day} className="flex-1 flex flex-col items-center gap-2">
                    <div
                      className="w-full rounded-t-lg transition-all duration-500"
                      style={{
                        height: `${heights[i]}%`,
                        background: `linear-gradient(to top, #FFD700, #FF6B6B)`,
                      }}
                    />
                    <span className="text-xs text-coffee-400">{day}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Popular Products */}
          <div className="p-6 rounded-xl bg-coffee-800/50 border border-coffee-700/50">
            <h3 className="text-lg font-bold text-white mb-4">Popular Products</h3>
            <div className="space-y-3">
              {products.slice(0, 4).map((product, i) => (
                <div key={product.id} className="flex items-center gap-3">
                  <span
                    className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold"
                    style={{
                      backgroundColor: ['#FFD700', '#FF6B6B', '#4ECDC4', '#A78BFA'][i],
                      color: '#1A0F0A',
                    }}
                  >
                    {i + 1}
                  </span>
                  <span className="flex-1 text-coffee-200">{product.name}</span>
                  <span className="text-accent-gold font-semibold">Rs. {product.price}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Recent Orders */}
        <div className="p-6 rounded-xl bg-coffee-800/50 border border-coffee-700/50">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-bold text-white">Recent Orders</h3>
            <Link
              href="/admin/panel"
              className="text-sm text-accent-gold hover:underline"
            >
              View All
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-coffee-700/50">
                  <th className="text-left text-sm text-coffee-400 pb-3">Order ID</th>
                  <th className="text-left text-sm text-coffee-400 pb-3">Customer</th>
                  <th className="text-left text-sm text-coffee-400 pb-3">Items</th>
                  <th className="text-left text-sm text-coffee-400 pb-3">Total</th>
                  <th className="text-left text-sm text-coffee-400 pb-3">Status</th>
                  <th className="text-left text-sm text-coffee-400 pb-3">Date</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((order) => (
                  <tr key={order.id} className="border-b border-coffee-700/30">
                    <td className="py-3 text-white font-medium">{order.id}</td>
                    <td className="py-3 text-coffee-200">{order.customer}</td>
                    <td className="py-3 text-coffee-200">{order.items}</td>
                    <td className="py-3 text-accent-gold font-semibold">Rs. {order.total}</td>
                    <td className="py-3">
                      <span
                        className={`px-2 py-1 rounded-full text-xs font-medium ${
                          order.status === 'Completed'
                            ? 'bg-accent-mint/20 text-accent-mint'
                            : order.status === 'Pending'
                            ? 'bg-accent-gold/20 text-accent-gold'
                            : 'bg-accent-lavender/20 text-accent-lavender'
                        }`}
                      >
                        {order.status}
                      </span>
                    </td>
                    <td className="py-3 text-coffee-400 text-sm">{order.date}</td>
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