export default function AboutSection() {
  return (
    <section id="about" className="section bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div>
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
              About <span className="text-orange-600">Pooja Elegance</span>
            </h2>
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              At Pooja Elegance, we believe in bringing divine blessings right to your doorstep. We are dedicated to providing authentic, Vedic puja experiences performed by verified and highly experienced pandits.
            </p>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              Our mission is to make spiritual practices accessible, transparent, and hassle-free. From arranging premium quality samagri to matching you with the right priests, we manage every detail so you can focus entirely on your devotion and peace of mind.
            </p>
            
            <div className="grid grid-cols-2 gap-6">
              <div className="bg-orange-50 p-5 rounded-xl border-l-4 border-orange-600 shadow-sm hover:shadow-md transition-all">
                <h4 className="font-bold text-3xl text-orange-600 mb-1">500+</h4>
                <p className="text-gray-700 font-medium">Verified Pandits</p>
              </div>
              <div className="bg-orange-50 p-5 rounded-xl border-l-4 border-orange-600 shadow-sm hover:shadow-md transition-all">
                <h4 className="font-bold text-3xl text-orange-600 mb-1">50k+</h4>
                <p className="text-gray-700 font-medium">Pujas Completed</p>
              </div>
            </div>
          </div>
          
          {/* Right Image/Graphics */}
          <div className="relative mt-10 lg:mt-0">
            <div className="absolute inset-0 bg-gradient-to-r from-orange-400 to-yellow-400 rounded-3xl transform rotate-3 scale-105 opacity-20 blur-lg"></div>
            <div className="relative bg-gradient-to-br from-orange-50 to-yellow-50 p-12 rounded-3xl border border-orange-100 shadow-xl text-center flex flex-col items-center justify-center min-h-[400px] hover:transform hover:-translate-y-2 transition-transform duration-500">
              <span className="text-8xl mb-6">🕉️</span>
              <h3 className="text-2xl font-bold text-gray-800 mb-3">Preserving Traditions</h3>
              <p className="text-gray-600 max-w-sm mx-auto">
                Connecting devotees with the divine through completely authentic and traditional Vedic rituals.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
