import { useState } from 'react'

export default function HeroSection() {
  const [searchQuery, setSearchQuery] = useState('')

  const handleSearch = (e) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      alert(`Searching for: ${searchQuery}`)
      console.log('Searching for:', searchQuery)
      setSearchQuery('')
      // Handle search functionality here
    } else {
      alert('Please enter a puja name to search')
    }
  }

  const handleBookPuja = () => {
    alert('Book Puja Now - Redirecting to booking form...')
    // Add booking logic here
  }

  const handleLearnMore = () => {
    alert('Learn More - Showing detailed information...')
    // Add learn more logic here
  }

  return (
    <section className="relative min-h-screen bg-gradient-to-br from-orange-50 via-white to-yellow-50 flex items-center justify-center overflow-hidden">
      {/* Decorative spiritual elements */}
      <div className="absolute top-10 left-10 text-6xl opacity-20 animate-pulse">🕉️</div>
      <div className="absolute bottom-20 right-10 text-6xl opacity-20 animate-pulse">🙏</div>
      <div className="absolute top-1/2 right-20 text-5xl opacity-15">✨</div>
      <div className="absolute bottom-40 left-20 text-5xl opacity-15">💫</div>

      {/* Curved background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-orange-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-yellow-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>

      {/* Main Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Top badge */}
        <div className="mb-8 inline-block">
          <span className="inline-flex items-center rounded-full bg-orange-100 px-4 py-2 text-sm font-semibold text-orange-700 ring-1 ring-orange-600 ring-inset border border-orange-300">
            🌟 Book Your Puja Today
          </span>
        </div>

        {/* Main Heading */}
        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-gray-900 mb-6 leading-tight">
          Book Authentic{' '}
          <span className="gradient-text">
            Vedic Pujas
          </span>
          {' '}at Home
        </h1>

        {/* Subheading */}
        <p className="text-lg sm:text-xl text-gray-600 mb-12 max-w-2xl mx-auto leading-relaxed">
          <span className="font-semibold text-orange-600">Certified Pandits</span>
          {' '} | {' '}
          <span className="font-semibold text-orange-600">Premium Puja Samagri</span>
          {' '} | {' '}
          <span className="font-semibold text-orange-600">Easy Online Booking</span>
        </p>

        {/* Search Bar */}
        <form onSubmit={handleSearch} className="mb-12">
          <div className="flex flex-col sm:flex-row gap-3 max-w-2xl mx-auto">
            <div className="flex-grow relative">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search for pujas (e.g., Ganesh Puja, Wedding Puja)"
                className="w-full px-6 py-4 rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-orange-600 focus:border-transparent shadow-lg transition-all duration-200"
              />
              <svg
                className="absolute right-4 top-4 h-6 w-6 text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            </div>
            <button
              type="submit"
              className="bg-gradient-to-r from-orange-600 to-orange-700 hover:from-orange-700 hover:to-orange-800 text-white font-bold px-8 py-4 rounded-lg transition-all duration-300 shadow-lg hover:shadow-2xl transform hover:scale-110 whitespace-nowrap active:scale-95 border border-orange-700"
            >
              Search
            </button>
          </div>
        </form>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
          <button 
            onClick={handleBookPuja}
            className="bg-gradient-to-r from-orange-600 to-orange-700 hover:from-orange-700 hover:to-orange-800 text-white font-bold px-8 py-4 rounded-lg transition-all duration-300 shadow-lg hover:shadow-2xl transform hover:scale-105 w-full sm:w-auto active:scale-95 border border-orange-700"
          >
            📅 Book Puja Now
          </button>
          <button 
            onClick={handleLearnMore}
            className="bg-white hover:bg-orange-50 text-orange-600 border-2 border-orange-600 font-bold px-8 py-4 rounded-lg transition-all duration-300 shadow-md hover:shadow-lg transform hover:scale-105 w-full sm:w-auto active:scale-95"
          >
            Learn More
          </button>
        </div>

        {/* Trust Indicators */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-16">
          <div className="bg-white rounded-lg p-6 shadow-md border-t-4 border-orange-600 transition-all duration-300 hover:shadow-lg hover:scale-105">
            <h3 className="text-3xl font-bold text-orange-600 mb-2">500+</h3>
            <p className="text-gray-700 font-medium">Certified Pandits</p>
          </div>
          <div className="bg-white rounded-lg p-6 shadow-md border-t-4 border-orange-600 transition-all duration-300 hover:shadow-lg hover:scale-105">
            <h3 className="text-3xl font-bold text-orange-600 mb-2">50K+</h3>
            <p className="text-gray-700 font-medium">Happy Customers</p>
          </div>
          <div className="bg-white rounded-lg p-6 shadow-md border-t-4 border-orange-600 transition-all duration-300 hover:shadow-lg hover:scale-105">
            <h3 className="text-3xl font-bold text-orange-600 mb-2">100+</h3>
            <p className="text-gray-700 font-medium">Types of Pujas</p>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
        <svg
          className="h-8 w-8 text-orange-600"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 14l-7 7m0 0l-7-7m7 7V3"
          />
        </svg>
      </div>

      {/* Custom animation */}
      <style>{`
        @keyframes blob {
          0%, 100% {
            transform: translate(0, 0) scale(1);
          }
          33% {
            transform: translate(30px, -50px) scale(1.1);
          }
          66% {
            transform: translate(-20px, 20px) scale(0.9);
          }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
      `}</style>
    </section>
  )
}
