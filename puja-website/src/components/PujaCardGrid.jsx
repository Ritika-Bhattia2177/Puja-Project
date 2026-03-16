export default function PujaCardGrid() {
  const pujas = [
    {
      id: 1,
      name: 'Satyanarayan Puja',
      description: 'Divine worship for truth, prosperity and well-being of the entire family',
      duration: '2 Hours',
      price: '₹3,500',
      icon: '🙏',
      color: 'from-blue-500 to-blue-600'
    },
    {
      id: 2,
      name: 'Griha Pravesh Puja',
      description: 'Blessing ceremony for entering a new home with sacred rituals',
      duration: '3 Hours',
      price: '₹4,500',
      icon: '🏡',
      color: 'from-green-500 to-green-600'
    },
    {
      id: 3,
      name: 'Rudrabhishek Puja',
      description: 'Powerful Shiva worship for fulfillment of desires and spiritual growth',
      duration: '2.5 Hours',
      price: '₹4,000',
      icon: '⚡',
      color: 'from-purple-500 to-purple-600'
    },
    {
      id: 4,
      name: 'Navgrah Shanti Puja',
      description: 'Planetary remedies to balance cosmic influences and remove doshas',
      duration: '2 Hours',
      price: '₹3,800',
      icon: '🔮',
      color: 'from-yellow-500 to-orange-600'
    },
    {
      id: 5,
      name: 'Sunderkand Path',
      description: 'Sacred recitation of Sunderkand for blessings and spiritual awakening',
      duration: '1.5 Hours',
      price: '₹2,500',
      icon: '📿',
      color: 'from-red-500 to-red-600'
    },
    {
      id: 6,
      name: 'Mahalakshmi Puja',
      description: 'Worship of Goddess Lakshmi for wealth, prosperity and abundance',
      duration: '2 Hours',
      price: '₹3,500',
      icon: '💰',
      color: 'from-pink-500 to-pink-600'
    },
  ]

  const handleBookPuja = (pujaName) => {
    alert(`Thank you! You selected: ${pujaName}. Redirecting to booking form...`)
    // Add actual booking logic here
  }

  const handleViewAll = () => {
    alert('View All Pujas page - coming soon!')
    // Add navigation logic here
  }

  return (
    <section id="pujas" className="section bg-gradient-to-b from-white via-orange-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            Our <span className="gradient-text">Puja Services</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Explore our collection of authentic Vedic pujas performed by certified pandits with premium samagri
          </p>
        </div>

        {/* Puja Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 lg:gap-12">
          {pujas.map((puja) => (
            <div
              key={puja.id}
              className="card-base rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 cursor-pointer group border border-gray-100 bg-white"
            >
              {/* Image Container with Gradient */}
              <div className={`bg-gradient-to-br ${puja.color} h-44 flex items-center justify-center relative overflow-hidden`}>
                <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent opacity-0 group-hover:opacity-10 transition-opacity duration-300"></div>
                <span className="text-7xl transform group-hover:scale-125 transition-transform duration-300">
                  {puja.icon}
                </span>
              </div>

              {/* Card Content */}
              <div className="p-8">
                {/* Puja Name */}
                <h3 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-orange-600 transition-colors duration-300">
                  {puja.name}
                </h3>

                {/* Description */}
                <p className="text-gray-600 text-sm mb-5 leading-relaxed">
                  {puja.description}
                </p>

                {/* Duration and Details */}
                <div className="flex items-center gap-2 mb-4 text-gray-700 text-sm font-medium">
                  <svg className="w-5 h-5 text-orange-600" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00-.447.894l1.447.894.447-.447V6z" clipRule="evenodd" />
                  </svg>
                  <span className="font-semibold">{puja.duration}</span>
                </div>

                {/* Divider */}
                <div className="border-t border-gray-200 my-5"></div>

                {/* Price and Button Container */}
                <div className="flex items-center justify-between gap-4">
                  {/* Price */}
                  <div className="flex flex-col">
                    <span className="text-gray-500 text-xs font-medium">Starting From</span>
                    <span className="text-3xl font-bold text-orange-600">{puja.price}</span>
                  </div>

                  {/* Book Now Button */}
                  <button 
                    onClick={() => handleBookPuja(puja.name)}
                    className="bg-gradient-to-r from-orange-600 to-orange-700 hover:from-orange-700 hover:to-orange-800 text-white font-bold py-3 px-6 rounded-lg transition-all duration-300 shadow-md hover:shadow-lg active:scale-95 border border-orange-700 whitespace-nowrap"
                  >
                    Book Now
                  </button>
                </div>
              </div>

              {/* Bottom Border Accent */}
              <div className={`h-1.5 bg-gradient-to-r ${puja.color}`}></div>
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-20">
          <button 
            onClick={handleViewAll}
            className="bg-gradient-to-r from-orange-600 to-orange-700 hover:from-orange-700 hover:to-orange-800 text-white font-bold py-4 px-12 rounded-lg transition-all duration-300 shadow-lg transform hover:scale-105 hover:shadow-2xl text-lg active:scale-95 border border-orange-700"
          >
            View All Pujas →
          </button>
        </div>

        {/* Trust Section */}
        <div className="mt-20 bg-gradient-to-r from-orange-50 via-white to-yellow-50 rounded-2xl p-10 border-2 border-orange-200 shadow-lg">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center hover:transform hover:scale-105 transition-all duration-300">
              <div className="text-5xl font-bold text-orange-600 mb-3">✓</div>
              <h4 className="font-bold text-gray-900 text-lg">Certified Pandits</h4>
              <p className="text-gray-600 text-sm mt-1">Trained and verified professionals</p>
            </div>
            <div className="text-center hover:transform hover:scale-105 transition-all duration-300">
              <div className="text-5xl font-bold text-orange-600 mb-3">✓</div>
              <h4 className="font-bold text-gray-900 text-lg">Premium Samagri</h4>
              <p className="text-gray-600 text-sm mt-1">Authentic & high-quality materials</p>
            </div>
            <div className="text-center hover:transform hover:scale-105 transition-all duration-300">
              <div className="text-5xl font-bold text-orange-600 mb-3">✓</div>
              <h4 className="font-bold text-gray-900 text-lg">Easy Booking</h4>
              <p className="text-gray-600 text-sm mt-1">Quick & hassle-free process</p>
            </div>
            <div className="text-center hover:transform hover:scale-105 transition-all duration-300">
              <div className="text-5xl font-bold text-orange-600 mb-3">✓</div>
              <h4 className="font-bold text-gray-900 text-lg">Vedic Accuracy</h4>
              <p className="text-gray-600 text-sm mt-1">100% authentic rituals</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
