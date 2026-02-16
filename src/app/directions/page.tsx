import { ownerInfo } from '@/lib/store';

export default function DirectionsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-coffee-900 via-coffee-800 to-coffee-900">
      <section className="relative py-16 px-4 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-0 w-96 h-96 bg-accent-sky/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent-gold/10 rounded-full blur-3xl" />
        </div>

        <div className="max-w-5xl mx-auto relative">
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-1 rounded-full bg-accent-sky/20 text-accent-sky text-sm font-medium mb-4">
              Find Us
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4">
              <span className="text-gradient">Directions</span> to Our Shop
            </h1>
            <p className="text-xl text-coffee-200 max-w-2xl mx-auto">
              Visit us for the best coffee experience in town
            </p>
          </div>

          {/* Address Card */}
          <div className="max-w-2xl mx-auto mb-12">
            <div className="p-8 rounded-2xl bg-gradient-to-br from-coffee-800/80 to-coffee-900/80 border border-coffee-700/50 backdrop-blur text-center">
              <div className="w-20 h-20 rounded-full bg-accent-gold/20 flex items-center justify-center text-4xl mx-auto mb-6">
                📍
              </div>
              <h2 className="text-2xl font-bold text-white mb-2">Our Location</h2>
              <p className="text-xl text-accent-gold font-semibold mb-4">{ownerInfo.address}</p>
              <p className="text-coffee-300 mb-6">
                Located in the heart of Adlana village, easily accessible from Bhawana road
              </p>
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ownerInfo.address)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-accent-sky to-accent-mint text-coffee-900 font-bold hover:shadow-lg transition-all duration-300 hover:scale-105"
              >
                <span>🗺️</span>
                <span>Open in Google Maps</span>
              </a>
            </div>
          </div>

          {/* Direction Steps */}
          <div className="max-w-3xl mx-auto mb-16">
            <h3 className="text-2xl font-bold text-white text-center mb-8">How to Reach Us</h3>
            <div className="space-y-4">
              {[
                { step: 1, title: 'From Chiniot City', desc: 'Head towards Bhawana road from Chiniot city center' },
                { step: 2, title: 'Continue on Main Road', desc: 'Drive approximately 15 km on Bhawana road' },
                { step: 3, title: 'Turn at Adlana', desc: 'Look for Adlana village sign and turn towards the village' },
                { step: 4, title: 'Arrive at Coffee Hub', desc: 'You will find our shop on the main street of the village' },
              ].map((item) => (
                <div
                  key={item.step}
                  className="flex items-start gap-4 p-5 rounded-xl bg-coffee-800/50 border border-coffee-700/50 hover:border-accent-gold/30 transition-all duration-300"
                >
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-accent-gold to-accent-coral flex items-center justify-center text-coffee-900 font-bold text-lg flex-shrink-0">
                    {item.step}
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-white mb-1">{item.title}</h4>
                    <p className="text-coffee-300">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Contact for Help */}
          <div className="max-w-2xl mx-auto">
            <div className="p-6 rounded-2xl bg-gradient-to-r from-accent-lavender/10 to-accent-coral/10 border border-accent-lavender/20 text-center">
              <h4 className="text-lg font-bold text-white mb-4">Need Help Finding Us?</h4>
              <p className="text-coffee-300 mb-6">Call us and we&apos;ll guide you!</p>
              <a
                href={`tel:${ownerInfo.phone}`}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-accent-gold/20 border border-accent-gold/30 text-accent-gold font-semibold hover:bg-accent-gold/30 transition-all"
              >
                <span>📞</span>
                <span>{ownerInfo.phone}</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}