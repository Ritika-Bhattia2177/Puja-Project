import { useState } from 'react'

export default function PujaCategoriesFilter() {
  const [selectedCategory, setSelectedCategory] = useState('All')

  const categories = [
    'All',
    'Festival Pujas',
    'Grah Dosh Nivaran',
    'Business Pujas',
    'Path & Jaap',
    'Special Rituals'
  ]

  const handleCategorySelect = (category) => {
    setSelectedCategory(category)
    console.log(`Selected category: ${category}`)
  }

  const handleBookCategory = (categoryName, index) => {
    alert(`Booking ${categoryName} #${index}. Redirecting to booking form...`)
  }

  return (
    <section id="categories" className="section bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-3">
            Explore <span className="gradient-text">Puja Categories</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Choose from our wide range of authentic puja services tailored to your spiritual needs
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap gap-3 sm:gap-4 justify-center mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => handleCategorySelect(category)}
              className={`px-5 sm:px-6 py-2.5 rounded-full font-semibold text-base sm:text-lg transition-all duration-300 transform hover:scale-105 active:scale-95 border-2 ${
                selectedCategory === category
                  ? 'bg-gradient-to-r from-orange-600 to-orange-700 text-white shadow-lg hover:shadow-2xl border-orange-700'
                  : 'bg-white text-gray-700 hover:bg-orange-50 hover:shadow-md border-gray-200 hover:border-orange-300'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Category Content Display */}
        <div className="mt-8 p-8 sm:p-10 bg-gradient-to-br from-orange-50 to-yellow-50 rounded-2xl border-2 border-orange-200 shadow-md">
          <div className="flex flex-col sm:flex-row sm:items-center gap-4 mb-8">
            <span className="text-5xl">
              {selectedCategory === 'All' && '🙏'}
              {selectedCategory === 'Festival Pujas' && '🎉'}
              {selectedCategory === 'Grah Dosh Nivaran' && '🔮'}
              {selectedCategory === 'Business Pujas' && '💼'}
              {selectedCategory === 'Path & Jaap' && '📿'}
              {selectedCategory === 'Special Rituals' && '✨'}
            </span>
            <div>
              <h3 className="text-3xl sm:text-4xl font-bold text-gray-900">{selectedCategory}</h3>
              <p className="text-gray-700 mt-2 font-medium max-w-2xl">
                {selectedCategory === 'All' && 'Browse all available puja services'}
                {selectedCategory === 'Festival Pujas' && 'Celebrate festivals with authentic Vedic rituals'}
                {selectedCategory === 'Grah Dosh Nivaran' && 'Planetary remedies and astrological pujas'}
                {selectedCategory === 'Business Pujas' && 'Blessings for business success and growth'}
                {selectedCategory === 'Path & Jaap' && 'Continuous chanting and meditation practices'}
                {selectedCategory === 'Special Rituals' && 'Unique rituals for specific occasions and needs'}
              </p>
            </div>
          </div>

          {/* Sample Pujas Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-10">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="bg-white rounded-lg p-6 shadow-md hover:shadow-lg transition-all duration-300 border-l-4 border-orange-600"
              >
                <h4 className="text-xl font-bold text-gray-900 mb-2">
                  {selectedCategory} #{item}
                </h4>
                <p className="text-gray-600 mb-5 text-sm">
                  Authentic puja service performed by certified pandits with premium samagri
                </p>
                <div className="flex flex-wrap justify-between items-center gap-3">
                  <span className="text-orange-600 font-bold text-lg">₹2,500 - ₹5,000</span>
                  <button 
                    onClick={() => handleBookCategory(selectedCategory, item)}
                    className="bg-gradient-to-r from-orange-600 to-orange-700 hover:from-orange-700 hover:to-orange-800 text-white px-4 py-2 rounded-lg transition-all duration-300 font-semibold shadow-md hover:shadow-lg active:scale-95 border border-orange-700"
                  >
                    Book
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Additional Info */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center p-8 bg-gray-50 rounded-xl hover:bg-orange-50 transition-all duration-300 shadow-md hover:shadow-lg cursor-pointer border border-gray-200 hover:border-orange-300">
            <div className="text-5xl mb-3">🎯</div>
            <h4 className="text-xl font-bold text-gray-900 mb-2">Expert Guidance</h4>
            <p className="text-gray-600">Get personalized recommendations from our spiritual experts</p>
          </div>
          <div className="text-center p-8 bg-gray-50 rounded-xl hover:bg-orange-50 transition-all duration-300 shadow-md hover:shadow-lg cursor-pointer border border-gray-200 hover:border-orange-300">
            <div className="text-5xl mb-3">⚡</div>
            <h4 className="text-xl font-bold text-gray-900 mb-2">Quick Booking</h4>
            <p className="text-gray-600">Easy online booking with instant confirmation</p>
          </div>
          <div className="text-center p-8 bg-gray-50 rounded-xl hover:bg-orange-50 transition-all duration-300 shadow-md hover:shadow-lg cursor-pointer border border-gray-200 hover:border-orange-300">
            <div className="text-5xl mb-3">✅</div>
            <h4 className="text-xl font-bold text-gray-900 mb-2">100% Authentic</h4>
            <p className="text-gray-600">All pujas performed according to Vedic traditions</p>
          </div>
        </div>
      </div>
    </section>
  )
}
