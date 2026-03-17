export default function SamagriGrid() {
  const samagriItems = [
    {
      id: 1,
      name: 'Agarbatti',
      emoji: '🌸',
      description: 'Incense sticks for spiritual fragrance',
      color: 'from-pink-400 to-pink-500'
    },
    {
      id: 2,
      name: 'Diya',
      emoji: '🕯️',
      description: 'Oil lamps for divine light',
      color: 'from-orange-400 to-orange-500'
    },
    {
      id: 3,
      name: 'Ghee',
      emoji: '🥛',
      description: 'Pure ghee for rituals',
      color: 'from-yellow-400 to-amber-500'
    },
    {
      id: 4,
      name: 'Kapoor',
      emoji: '💨',
      description: 'Camphor for purification',
      color: 'from-blue-300 to-blue-400'
    },
    {
      id: 5,
      name: 'Roli',
      emoji: '🔴',
      description: 'Sacred red powder',
      color: 'from-red-400 to-red-500'
    },
    {
      id: 6,
      name: 'Chandan',
      emoji: '🤍',
      description: 'Sandalwood paste',
      color: 'from-amber-200 to-amber-300'
    },
    {
      id: 7,
      name: 'Kalash',
      emoji: '🏺',
      description: 'Sacred ritual pot',
      color: 'from-orange-400 to-orange-500'
    },
    {
      id: 8,
      name: 'Coconut',
      emoji: '🥥',
      description: 'Sacred coconut offering',
      color: 'from-amber-400 to-amber-500'
    },
    {
      id: 9,
      name: 'Flowers',
      emoji: '🌺',
      description: 'Fresh flowers for offerings',
      color: 'from-purple-400 to-pink-500'
    },
    {
      id: 10,
      name: 'Havan Samagri',
      emoji: '🔥',
      description: 'Sacred fire ritual ingredients',
      color: 'from-orange-500 to-red-500'
    },
  ]

  return (
    <section id="samagri" className="section bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-14">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            Puja <span className="text-orange-600">Samagri</span> (Materials)
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Complete collection of authentic puja materials and items needed for performing sacred rituals
          </p>
        </div>

        {/* Samagri Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-7 lg:gap-8 mb-16">
          {samagriItems.map((item) => (
            <div
              key={item.id}
              className="group relative"
            >
              {/* Card Container */}
              <div className={`bg-gradient-to-br ${item.color} rounded-xl p-5 min-h-[140px] shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 cursor-pointer relative overflow-hidden`}>
                {/* Background Glow Effect */}
                <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-10 transition-opacity duration-300"></div>

                {/* Content */}
                <div className="relative z-10 flex flex-col items-center justify-center text-center h-full">
                  {/* Icon */}
                  <span className="text-4xl mb-2 transform group-hover:scale-110 transition-transform duration-300">
                    {item.emoji}
                  </span>

                  {/* Item Name */}
                  <h3 className="text-base font-bold text-white mb-1 group-hover:text-yellow-100 transition-colors duration-300">
                    {item.name}
                  </h3>

                  {/* Description - Hidden by default, shown on hover */}
                  <p className="text-white/0 group-hover:text-white/90 transition-all duration-300 text-sm">
                    {item.description}
                  </p>
                </div>

                {/* Top Border Accent */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-white opacity-0 group-hover:opacity-50 transition-opacity duration-300"></div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Section - LIGHTENED */}
        <div className="bg-gradient-to-r from-orange-50 to-orange-100 border border-orange-200 rounded-2xl overflow-hidden max-w-6xl mx-auto shadow-sm">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 p-6 md:p-10">
            {/* Left Side */}
            <div className="flex flex-col justify-center text-gray-800">
              <h3 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">
                Get Complete Samagri Bundle
              </h3>
              <p className="text-lg text-gray-600 mb-6">
                We offer curated samagri bundles for every type of puja. Choose from pre-assembled collections or customize your own.
              </p>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <span className="text-2xl text-orange-500">✓</span>
                  <span className="font-medium">100% Authentic Materials</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-2xl text-orange-500">✓</span>
                  <span className="font-medium">Fast Delivery</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-2xl text-orange-500">✓</span>
                  <span className="font-medium">Best Prices</span>
                </div>
              </div>
            </div>

            {/* Right Side */}
            <div className="flex flex-col justify-center gap-4 md:items-start lg:items-center">
              <button className="bg-orange-600 text-white font-bold py-4 px-8 rounded-lg hover:bg-orange-700 transition-all duration-300 shadow hover:shadow-lg text-lg active:scale-95 w-full">
                Browse All Samagri
              </button>
              <button className="bg-white border-2 border-orange-200 text-orange-600 font-bold py-4 px-8 rounded-lg hover:border-orange-600 hover:bg-orange-50 transition-all duration-300 text-lg shadow-sm active:scale-95 w-full">
                Create Custom Bundle
              </button>
            </div>
          </div>
        </div>

        {/* Benefits Section */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="bg-white rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow border-l-4 border-orange-400">
            <div className="text-3xl mb-3">🎯</div>
            <h4 className="font-bold text-gray-900 mb-2">Ready-Made Bundles</h4>
            <p className="text-gray-600 text-sm">Pre-assembled collections for every puja type</p>
          </div>
          <div className="bg-white rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow border-l-4 border-orange-400">
            <div className="text-3xl mb-3">🚚</div>
            <h4 className="font-bold text-gray-900 mb-2">Home Delivery</h4>
            <p className="text-gray-600 text-sm">Quick and safe delivery to your doorstep</p>
          </div>
          <div className="bg-white rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow border-l-4 border-orange-400">
            <div className="text-3xl mb-3">💯</div>
            <h4 className="font-bold text-gray-900 mb-2">Quality Assured</h4>
            <p className="text-gray-600 text-sm">All items tested for purity and authenticity</p>
          </div>
          <div className="bg-white rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow border-l-4 border-orange-400">
            <div className="text-3xl mb-3">💰</div>
            <h4 className="font-bold text-gray-900 mb-2">Best Value</h4>
            <p className="text-gray-600 text-sm">Competitive prices with special discounts</p>
          </div>
        </div>
      </div>
    </section>
  )
}
