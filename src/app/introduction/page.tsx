import { ownerInfo } from '@/lib/store';
import Link from 'next/link';

export default function IntroductionPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-coffee-900 via-coffee-800 to-coffee-900">
      <section className="relative py-16 px-4 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-20 left-20 w-72 h-72 bg-accent-gold/10 rounded-full blur-3xl animate-float" />
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-accent-coral/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '3s' }} />
        </div>

        <div className="max-w-5xl mx-auto relative">
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-1 rounded-full bg-accent-rose/20 text-accent-rose text-sm font-medium mb-4">
              Introduction
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4">
              Welcome to <span className="text-gradient">Coffee Hub</span>
            </h1>
            <p className="text-xl text-coffee-200 max-w-3xl mx-auto">
              Your destination for premium coffee experiences
            </p>
          </div>

          {/* Main Content */}
          <div className="grid md:grid-cols-2 gap-8 items-center mb-16">
            {/* Image */}
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-accent-gold/20 to-accent-coral/20 rounded-3xl blur-2xl animate-pulse-slow" />
              <div className="relative rounded-3xl overflow-hidden border border-coffee-700/50">
                <img
                  src="/n2.jpeg"
                  alt="Coffee Hub Interior"
                  className="w-full h-80 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-coffee-900 via-transparent to-transparent" />
              </div>
            </div>

            {/* Text Content */}
            <div>
              <h2 className="text-3xl font-bold text-white mb-6">
                More Than Just <span className="text-accent-gold">Coffee</span>
              </h2>
              <div className="space-y-4 text-coffee-200 leading-relaxed">
                <p>
                  At Hafiz Sajid Syed Coffee Hub, we believe that coffee is more than just a beverage – 
                  it&apos;s an experience that brings people together, creates memories, and starts conversations.
                </p>
                <p>
                  Founded with a passion for quality and a commitment to excellence, our coffee shop 
                  has become a beloved destination for coffee enthusiasts and casual drinkers alike.
                </p>
                <p>
                  Every cup we serve is crafted with care, using only the finest beans sourced from 
                  trusted suppliers around the world. Our skilled baristas bring years of expertise 
                  to ensure your perfect cup every time.
                </p>
              </div>
            </div>
          </div>

          {/* Features Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {[
              { icon: '☕', title: 'Premium Beans', desc: 'Sourced from the finest farms', color: '#FFD700' },
              { icon: '👨‍🍳', title: 'Expert Baristas', desc: 'Skilled in the art of coffee', color: '#FF6B6B' },
              { icon: '🏠', title: 'Cozy Atmosphere', desc: 'A perfect place to relax', color: '#4ECDC4' },
              { icon: '💚', title: 'Made with Love', desc: 'Every cup crafted with care', color: '#A78BFA' },
            ].map((item, i) => (
              <div
                key={i}
                className="text-center p-6 rounded-2xl bg-coffee-800/50 border border-coffee-700/50 hover:border-opacity-100 transition-all duration-300 hover:scale-105"
                style={{ borderColor: `${item.color}33` }}
              >
                <div
                  className="w-16 h-16 rounded-full flex items-center justify-center text-3xl mx-auto mb-4"
                  style={{ backgroundColor: `${item.color}22` }}
                >
                  {item.icon}
                </div>
                <h3 className="text-lg font-bold text-white mb-2" style={{ color: item.color }}>
                  {item.title}
                </h3>
                <p className="text-sm text-coffee-300">{item.desc}</p>
              </div>
            ))}
          </div>

          {/* Owner Message */}
          <div className="p-8 rounded-2xl bg-gradient-to-br from-coffee-800/80 to-coffee-900/80 border border-coffee-700/50 mb-16">
            <div className="flex flex-col md:flex-row items-center gap-8">
              <div className="flex-shrink-0">
                <div className="w-28 h-28 rounded-full overflow-hidden border-4 border-accent-gold/50 animate-glow">
                  <img
                    src="/n1.jpeg"
                    alt={ownerInfo.name}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              <div className="text-center md:text-left">
                <h3 className="text-xl font-bold text-white mb-2">A Message from Our Owner</h3>
                <p className="text-coffee-200 italic mb-4">
                  &ldquo;Welcome to our coffee family! I personally ensure that every visit to Coffee Hub 
                  leaves you with a smile. Quality, service, and your satisfaction are my top priorities. 
                  Thank you for choosing us!&rdquo;
                </p>
                <p className="text-accent-gold font-semibold">— {ownerInfo.name}</p>
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="text-center">
            <h3 className="text-2xl font-bold text-white mb-6">Ready to Experience the Best?</h3>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/products" className="box-btn box-btn-gold">
                View Our Menu
              </Link>
              <Link href="/contact" className="box-btn box-btn-mint">
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}