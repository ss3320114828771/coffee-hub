'use client';

import { useState } from 'react';
import { ownerInfo } from '@/lib/store';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate form submission
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
    setFormData({ name: '', email: '', phone: '', message: '' });
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-coffee-900 via-coffee-800 to-coffee-900">
      <section className="relative py-16 px-4 overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-0 w-96 h-96 bg-accent-lavender/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent-coral/10 rounded-full blur-3xl" />
        </div>

        <div className="max-w-6xl mx-auto relative">
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-1 rounded-full bg-accent-lavender/20 text-accent-lavender text-sm font-medium mb-4">
              Get in Touch
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4">
              Contact <span className="text-gradient">Us</span>
            </h1>
            <p className="text-xl text-coffee-200 max-w-2xl mx-auto">
              We&apos;d love to hear from you. Reach out to us anytime!
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div className="p-8 rounded-2xl bg-gradient-to-br from-coffee-800/80 to-coffee-900/80 border border-coffee-700/50 backdrop-blur">
              <h2 className="text-2xl font-bold text-white mb-6">Send a Message</h2>
              
              {submitted && (
                <div className="mb-6 p-4 rounded-lg bg-accent-mint/20 border border-accent-mint/30 text-accent-mint">
                  Thank you! Your message has been sent successfully.
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="block text-sm text-coffee-300 mb-2">Your Name</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 rounded-lg bg-coffee-800/50 border border-coffee-700/50 text-white placeholder-coffee-400 focus:border-accent-gold/50 focus:outline-none focus:ring-2 focus:ring-accent-gold/20 transition-all"
                    placeholder="Enter your name"
                  />
                </div>
                <div>
                  <label className="block text-sm text-coffee-300 mb-2">Email Address</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 rounded-lg bg-coffee-800/50 border border-coffee-700/50 text-white placeholder-coffee-400 focus:border-accent-gold/50 focus:outline-none focus:ring-2 focus:ring-accent-gold/20 transition-all"
                    placeholder="Enter your email"
                  />
                </div>
                <div>
                  <label className="block text-sm text-coffee-300 mb-2">Phone Number</label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-4 py-3 rounded-lg bg-coffee-800/50 border border-coffee-700/50 text-white placeholder-coffee-400 focus:border-accent-gold/50 focus:outline-none focus:ring-2 focus:ring-accent-gold/20 transition-all"
                    placeholder="Enter your phone"
                  />
                </div>
                <div>
                  <label className="block text-sm text-coffee-300 mb-2">Message</label>
                  <textarea
                    required
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 rounded-lg bg-coffee-800/50 border border-coffee-700/50 text-white placeholder-coffee-400 focus:border-accent-gold/50 focus:outline-none focus:ring-2 focus:ring-accent-gold/20 transition-all resize-none"
                    placeholder="Type your message..."
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-4 rounded-xl bg-gradient-to-r from-accent-gold to-accent-coral text-coffee-900 font-bold text-lg hover:shadow-lg hover:shadow-accent-gold/30 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
                >
                  Send Message
                </button>
              </form>
            </div>

            {/* Contact Info */}
            <div className="space-y-6">
              {/* Owner Card */}
              <div className="p-6 rounded-2xl bg-gradient-to-br from-coffee-800/80 to-coffee-900/80 border border-coffee-700/50">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-20 h-20 rounded-full overflow-hidden border-2 border-accent-gold/50">
                    <img
                      src="/n1.jpeg"
                      alt={ownerInfo.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white">{ownerInfo.name}</h3>
                    <p className="text-accent-gold">Owner</p>
                  </div>
                </div>
                <p className="text-coffee-300">
                  Feel free to reach out directly. We&apos;re always happy to assist you with any questions or feedback.
                </p>
              </div>

              {/* Contact Methods */}
              <div className="grid gap-4">
                <a
                  href={`tel:${ownerInfo.phone}`}
                  className="flex items-center gap-4 p-5 rounded-xl bg-coffee-800/50 border border-coffee-700/50 hover:border-accent-gold/50 transition-all duration-300 group"
                >
                  <div className="w-14 h-14 rounded-xl bg-accent-gold/20 flex items-center justify-center text-2xl group-hover:scale-110 transition-transform">
                    📞
                  </div>
                  <div>
                    <p className="text-sm text-coffee-400">Call Us</p>
                    <p className="text-lg font-bold text-white group-hover:text-accent-gold transition-colors">
                      {ownerInfo.phone}
                    </p>
                  </div>
                </a>

                <a
                  href={`mailto:${ownerInfo.email}`}
                  className="flex items-center gap-4 p-5 rounded-xl bg-coffee-800/50 border border-coffee-700/50 hover:border-accent-mint/50 transition-all duration-300 group"
                >
                  <div className="w-14 h-14 rounded-xl bg-accent-mint/20 flex items-center justify-center text-2xl group-hover:scale-110 transition-transform">
                    ✉️
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-coffee-400">Email Us</p>
                    <p className="text-base font-bold text-white group-hover:text-accent-mint transition-colors truncate">
                      {ownerInfo.email}
                    </p>
                  </div>
                </a>

                <div className="flex items-center gap-4 p-5 rounded-xl bg-coffee-800/50 border border-coffee-700/50">
                  <div className="w-14 h-14 rounded-xl bg-accent-coral/20 flex items-center justify-center text-2xl">
                    📍
                  </div>
                  <div>
                    <p className="text-sm text-coffee-400">Address</p>
                    <p className="text-base font-bold text-white">{ownerInfo.address}</p>
                  </div>
                </div>
              </div>

              {/* Hours */}
              <div className="p-6 rounded-2xl bg-gradient-to-br from-accent-lavender/10 to-accent-mint/10 border border-accent-lavender/20">
                <h4 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                  <span>🕐</span>
                  <span>Business Hours</span>
                </h4>
                <div className="space-y-2 text-coffee-200">
                  <div className="flex justify-between">
                    <span>Monday - Saturday</span>
                    <span className="text-accent-gold font-semibold">7:00 AM - 11:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Sunday</span>
                    <span className="text-accent-coral font-semibold">9:00 AM - 10:00 PM</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}