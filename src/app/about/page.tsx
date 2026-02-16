import { ownerInfo } from '@/lib/store';
import Link from 'next/link';

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-coffee-900 via-coffee-800 to-coffee-900">
      {/* Hero Section */}
      <section className="relative py-20 px-4 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-0 w-96 h-96 bg-accent-gold/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent-coral/10 rounded-full blur-3xl" />
        </div>

        <div className="max-w-5xl mx-auto relative">
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-1 rounded-full bg-accent-gold/20 text-accent-gold text-sm font-medium mb-4 animate-pulse-slow">
              About Us
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
              Our <span className="text-gradient">Story</span>
            </h1>
            <p className="text-xl text-coffee-200 max-w-3xl mx-auto">
              Discover the passion and dedication behind Hafiz Sajid Syed Coffee Hub
            </p>
          </div>

          {/* Owner Card */}
          <div className="relative max-w-3xl mx-auto mb-16">
            <div className="absolute inset-0 bg-gradient-to-r from-accent-gold via-accent-coral to-accent-mint rounded-3xl blur-xl opacity-30 animate-pulse-slow" />
            <div className="relative bg-gradient-to-br from-coffee-800/90 to-coffee-900/90 rounded-3xl p-8 md:p-12 border border-coffee-700/50 backdrop-blur">
              <div className="flex flex-col md:flex-row items-center gap-8">
                {/* Owner Image */}
                <div className="relative flex-shrink-0">
                  <div className="w-40 h-40 md:w-52 md:h-52 rounded-full overflow-hidden border-4 border-accent-gold/50 animate-glow">
                    <img
                      src="/n7.jpeg"
                      alt={ownerInfo.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="absolute -bottom-2 -right-2 w-14 h-14 bg-gradient-to-br from-accent-gold to-accent-coral rounded-full flex items-center justify-center text-2xl animate-bounce-slow">
                    ☕
                  </div>
                </div>

                {/* Owner Info */}
                <div className="text-center md:text-left flex-grow">
                  <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">
                    {ownerInfo.name}
                  </h2>
                  <p className="text-accent-gold font-medium mb-4">Owner & Founder</p>
                  <p className="text-coffee-300 leading-relaxed mb-6">
                    A passionate coffee enthusiast dedicated to bringing the finest coffee experience 
                    to our community. With years of experience and a commitment to quality, 
                    every cup served reflects our dedication to excellence.
                  </p>
                  <div className="flex flex-wrap gap-3 justify-center md:justify-start">
                    <a
                      href={`tel:${ownerInfo.phone}`}
                      className="px-4 py-2 rounded-lg bg-accent-gold/20 border border-accent-gold/30 text-accent-gold hover:bg-accent-gold/30 transition-all duration-300 flex items-center gap-2"
                    >
                      📞 {ownerInfo.phone}
                    </a>
                    <a
                      href={`mailto:${ownerInfo.email}`}
                      className="px-4 py-2 rounded-lg bg-accent-mint/20 border border-accent-mint/30 text-accent-mint hover:bg-accent-mint/30 transition-all duration-300 flex items-center gap-2 text-sm"
                    >
                      ✉️ Email Us
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Timeline */}
          <div className="max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold text-white text-center mb-12">
              Our <span className="text-gradient">Journey</span>
            </h3>
            <div className="relative">
              {/* Timeline Line */}
              <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-accent-gold via-accent-coral to-accent-mint" />

              {[
                { year: '2014', title: 'The Beginning', desc: 'Started with a small coffee cart, serving quality coffee to the community.' },
                { year: '2017', title: 'Growing Strong', desc: 'Expanded to a full-fledged coffee shop with diverse menu options.' },
                { year: '2020', title: 'Digital Transformation', desc: 'Launched online ordering and delivery services for customer convenience.' },
                { year: '2024', title: 'Present Day', desc: 'Serving hundreds of happy customers daily with premium quality coffee.' },
              ].map((item, i) => (
                <div
                  key={i}
                  className={`relative flex items-center mb-8 ${
                    i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                >
                  <div className="hidden md:block md:w-1/2" />
                  <div className="absolute left-4 md:left-1/2 w-4 h-4 bg-accent-gold rounded-full -translate-x-1/2 animate-pulse" />
                  <div className={`ml-12 md:ml-0 md:w-1/2 ${i % 2 === 0 ? 'md:pl-12' : 'md:pr-12'}`}>
                    <div className="p-6 rounded-xl bg-coffee-800/50 border border-coffee-700/50 hover:border-accent-gold/50 transition-all duration-300">
                      <span className="text-accent-coral font-bold">{item.year}</span>
                      <h4 className="text-lg font-bold text-white mt-1">{item.title}</h4>
                      <p className="text-coffee-300 text-sm mt-2">{item.desc}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 px-4 bg-coffee-800/50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Our <span className="text-gradient">Values</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: '🎯', title: 'Quality First', desc: 'We never compromise on the quality of our products and services.', color: '#FFD700' },
              { icon: '❤️', title: 'Customer Love', desc: 'Our customers are family. We treat everyone with respect and care.', color: '#FF6B6B' },
              { icon: '🌱', title: 'Sustainability', desc: 'We believe in sustainable practices for a better tomorrow.', color: '#4ECDC4' },
            ].map((value, i) => (
              <div
                key={i}
                className="text-center p-8 rounded-2xl bg-gradient-to-br from-coffee-700/30 to-coffee-800/30 border border-coffee-600/30 hover:border-opacity-100 transition-all duration-500 hover:scale-105"
                style={{ borderColor: `${value.color}33` }}
              >
                <div
                  className="w-20 h-20 rounded-full flex items-center justify-center text-4xl mx-auto mb-6"
                  style={{ backgroundColor: `${value.color}22` }}
                >
                  {value.icon}
                </div>
                <h3 className="text-xl font-bold text-white mb-3" style={{ color: value.color }}>
                  {value.title}
                </h3>
                <p className="text-coffee-300">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Location Info */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="p-8 rounded-2xl bg-gradient-to-br from-coffee-800/80 to-coffee-900/80 border border-coffee-700/50">
            <div className="w-16 h-16 rounded-full bg-accent-lavender/20 flex items-center justify-center text-3xl mx-auto mb-6">
              📍
            </div>
            <h3 className="text-2xl font-bold text-white mb-4">Visit Us</h3>
            <p className="text-xl text-coffee-200 mb-6">{ownerInfo.address}</p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                href="/directions"
                className="box-btn box-btn-lavender"
              >
                Get Directions
              </Link>
              <Link
                href="/contact"
                className="box-btn box-btn-coral"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}