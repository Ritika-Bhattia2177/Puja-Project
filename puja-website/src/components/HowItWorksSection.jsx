export default function HowItWorksSection() {
  const steps = [
    {
      id: 1,
      title: 'Choose Your Puja',
      description: 'Browse through our collection of authentic pujas and select the one that suits your needs and spiritual goals.',
      icon: '🔍',
      color: 'bg-blue-100'
    },
    {
      id: 2,
      title: 'Select Date & Location',
      description: 'Pick your preferred date, time, and location. Our system shows real-time availability of certified pandits.',
      icon: '📅',
      color: 'bg-green-100'
    },
    {
      id: 3,
      title: 'Receive Puja Samagri',
      description: 'We provide complete, authentic puja materials at your doorstep with detailed instructions for preparation.',
      icon: '📦',
      color: 'bg-purple-100'
    },
    {
      id: 4,
      title: 'Pandit Performs Puja at Home',
      description: 'Certified pandit arrives on time and performs the sacred puja with devotion and authenticity in your home.',
      icon: '🙏',
      color: 'bg-orange-100'
    },
  ]

  return (
    <section id="how-it-works" className="section bg-gradient-to-b from-white to-orange-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            How It <span className="text-orange-600">Works</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Simple 4-step process to book your perfect puja and receive blessings at your home
          </p>
        </div>

        {/* Steps Container */}
        <div className="relative">
          {/* Connection Line - Hidden on mobile */}
          <div className="hidden lg:block absolute top-20 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 via-green-500 via-purple-500 to-orange-500"></div>

          {/* Steps Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12 relative z-10 pt-6">
            {steps.map((step, index) => (
              <div key={step.id} className="relative">
                {/* Step Card */}
                <div className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 p-7 h-full">
                  {/* Step Number Badge */}
                  <div className="absolute -top-5 left-8">
                    <div className="w-12 h-12 bg-orange-600 text-white rounded-full flex items-center justify-center font-bold text-lg shadow-lg">
                      {step.id}
                    </div>
                  </div>

                  {/* Icon Container */}
                  <div className={`${step.color} rounded-lg p-6 mb-6 text-center inline-block w-full`}>
                    <span className="text-5xl block">{step.icon}</span>
                  </div>

                  {/* Step Title */}
                  <h3 className="text-2xl font-bold text-gray-900 mb-4 text-center">
                    {step.title}
                  </h3>

                  {/* Step Description */}
                  <p className="text-gray-600 text-center mb-6">
                    {step.description}
                  </p>

                  {/* Arrow - Hidden on last step and mobile */}
                  {index < steps.length - 1 && (
                    <div className="hidden lg:flex absolute right-0 top-1/2 transform translate-x-1/2 -translate-y-1/2">
                      <div className="w-12 h-12 bg-white rounded-full border-2 border-orange-600 flex items-center justify-center shadow-lg">
                        <svg className="w-6 h-6 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </div>
                    </div>
                  )}

                  {/* Mobile Arrow */}
                  {index < steps.length - 1 && (
                    <div className="lg:hidden flex justify-center mt-6">
                      <svg className="w-6 h-6 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                      </svg>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Timeline Info - Mobile Friendly */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="text-center">
            <div className="text-lg font-bold text-orange-600 mb-2">⏱️ 5 minutes</div>
            <p className="text-gray-600">To book your puja</p>
          </div>
          <div className="text-center">
            <div className="text-lg font-bold text-orange-600 mb-2">🚚 1-2 days</div>
            <p className="text-gray-600">Samagri delivery</p>
          </div>
          <div className="text-center">
            <div className="text-lg font-bold text-orange-600 mb-2">📍 Any location</div>
            <p className="text-gray-600">Service available</p>
          </div>
          <div className="text-center">
            <div className="text-lg font-bold text-orange-600 mb-2">✓ 100% Authentic</div>
            <p className="text-gray-600">Vedic traditions</p>
          </div>
        </div>

        {/* CTA Section */}
        <div className="mt-16 bg-gradient-to-r from-orange-600 to-yellow-600 rounded-xl p-8 md:p-12 text-center">
          <h3 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Book Your Puja?
          </h3>
          <p className="text-orange-100 text-lg mb-8 max-w-2xl mx-auto">
            Join thousands of happy customers who have experienced authentic pujas with our certified pandits
          </p>
          <button className="bg-white text-orange-600 font-bold px-10 py-4 rounded-lg hover:bg-gray-50 transition-all duration-300 transform hover:scale-105 hover:shadow-2xl text-lg shadow-lg active:scale-95">
            Start Booking Now
          </button>
        </div>

        {/* Additional Info */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-lg shadow-md hover:shadow-xl transition-all duration-300 transform hover:scale-105 hover:-translate-y-2 p-6 border-l-4 border-orange-600">
            <h4 className="text-2xl font-bold text-orange-600 mb-3">🎓</h4>
            <h5 className="text-xl font-bold text-gray-900 mb-2">Certified Pandits</h5>
            <p className="text-gray-600">All our pandits are certified, verified, and highly experienced in Vedic rituals</p>
          </div>
          <div className="bg-white rounded-lg shadow-md hover:shadow-xl transition-all duration-300 transform hover:scale-105 hover:-translate-y-2 p-6 border-l-4 border-orange-600">
            <h4 className="text-2xl font-bold text-orange-600 mb-3">💯</h4>
            <h5 className="text-xl font-bold text-gray-900 mb-2">Quality Guarantee</h5>
            <p className="text-gray-600">Premium samagri and authentic rituals performed with complete devotion</p>
          </div>
          <div className="bg-white rounded-lg shadow-md hover:shadow-xl transition-all duration-300 transform hover:scale-105 hover:-translate-y-2 p-6 border-l-4 border-orange-600">
            <h4 className="text-2xl font-bold text-orange-600 mb-3">🔒</h4>
            <h5 className="text-xl font-bold text-gray-900 mb-2">Safe & Secure</h5>
            <p className="text-gray-600">Your information is safe, transparent pricing, no hidden charges</p>
          </div>
        </div>
      </div>
    </section>
  )
}
