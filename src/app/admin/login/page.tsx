'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function AdminLoginPage() {
  const router = useRouter();
  const [credentials, setCredentials] = useState({ username: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    // Simple authentication (in production, use proper auth)
    setTimeout(() => {
      if (credentials.username === 'admin' && credentials.password === 'coffee123') {
        localStorage.setItem('adminAuth', 'true');
        router.push('/admin/dashboard');
      } else {
        setError('Invalid credentials. Try admin / coffee123');
      }
      setLoading(false);
    }, 1000);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-coffee-900 via-coffee-800 to-coffee-900 px-4">
      {/* Background Elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent-gold/10 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent-coral/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '3s' }} />
      </div>

      <div className="relative max-w-md w-full">
        {/* Logo */}
        <div className="text-center mb-8">
          <Link href="/" className="inline-block">
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-accent-gold via-accent-coral to-accent-mint p-0.5 mx-auto mb-4 animate-spin-slow">
              <div className="w-full h-full rounded-full bg-coffee-900 flex items-center justify-center">
                <span className="text-4xl">☕</span>
              </div>
            </div>
          </Link>
          <h1 className="text-3xl font-bold text-white mb-2">Admin <span className="text-gradient">Login</span></h1>
          <p className="text-coffee-300">Access the admin dashboard</p>
        </div>

        {/* Login Form */}
        <div className="p-8 rounded-2xl bg-gradient-to-br from-coffee-800/80 to-coffee-900/80 border border-coffee-700/50 backdrop-blur">
          <form onSubmit={handleLogin} className="space-y-5">
            {error && (
              <div className="p-3 rounded-lg bg-accent-coral/20 border border-accent-coral/30 text-accent-coral text-sm text-center">
                {error}
              </div>
            )}

            <div>
              <label className="block text-sm text-coffee-300 mb-2">Username</label>
              <input
                type="text"
                required
                value={credentials.username}
                onChange={(e) => setCredentials({ ...credentials, username: e.target.value })}
                className="w-full px-4 py-3 rounded-lg bg-coffee-800/50 border border-coffee-700/50 text-white placeholder-coffee-400 focus:border-accent-gold/50 focus:outline-none focus:ring-2 focus:ring-accent-gold/20 transition-all"
                placeholder="Enter username"
              />
            </div>

            <div>
              <label className="block text-sm text-coffee-300 mb-2">Password</label>
              <input
                type="password"
                required
                value={credentials.password}
                onChange={(e) => setCredentials({ ...credentials, password: e.target.value })}
                className="w-full px-4 py-3 rounded-lg bg-coffee-800/50 border border-coffee-700/50 text-white placeholder-coffee-400 focus:border-accent-gold/50 focus:outline-none focus:ring-2 focus:ring-accent-gold/20 transition-all"
                placeholder="Enter password"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-4 rounded-xl bg-gradient-to-r from-accent-gold to-accent-coral text-coffee-900 font-bold text-lg hover:shadow-lg hover:shadow-accent-gold/30 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <span className="w-5 h-5 border-2 border-coffee-900/30 border-t-coffee-900 rounded-full animate-spin" />
                  Logging in...
                </span>
              ) : (
                'Login'
              )}
            </button>
          </form>

          {/* Demo Credentials */}
          <div className="mt-6 p-4 rounded-lg bg-coffee-700/30 border border-coffee-600/30">
            <p className="text-sm text-coffee-400 text-center">
              Demo: <span className="text-accent-gold">admin</span> / <span className="text-accent-mint">coffee123</span>
            </p>
          </div>
        </div>

        {/* Back to Home */}
        <div className="text-center mt-6">
          <Link href="/" className="text-coffee-400 hover:text-accent-gold transition-colors">
            ← Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}