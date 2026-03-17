export default function Hero() {
  return (
    <section id="home" className="section bg-gradient-to-b from-saffron-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="text-left">
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-4">
              Find Your <span className="text-saffron-600">Perfect Puja</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8">
              Connect with experienced priests and discover authentic puja services for all occasions. 
              From weddings to daily rituals, we have everything you need.
            </p>
            <div className="flex gap-4 flex-wrap">
              <button className="btn-primary">Explore Pujas</button>
              <button className="btn-secondary">Learn More</button>
            </div>
          </div>

          {/* Right Image */}
          <div className="flex justify-center">
            <div className="w-full h-96 bg-gradient-to-br from-saffron-200 to-gold-200 rounded-2xl flex items-center justify-center shadow-lg">
              <div className="text-6xl">🕉️</div>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-6 mt-16">
          <div className="text-center">
            <h3 className="text-3xl font-bold text-saffron-600">500+</h3>
            <p className="text-gray-600">Experienced Priests</p>
          </div>
          <div className="text-center">
            <h3 className="text-3xl font-bold text-saffron-600">10K+</h3>
            <p className="text-gray-600">Happy Clients</p>
          </div>
          <div className="text-center">
            <h3 className="text-3xl font-bold text-saffron-600">50+</h3>
            <p className="text-gray-600">Puja Types</p>
          </div>
        </div>
      </div>
    </section>
  )
}
