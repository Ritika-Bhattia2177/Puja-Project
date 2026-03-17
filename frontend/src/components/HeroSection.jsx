import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function HeroSection() {
  const [searchQuery, setSearchQuery] = useState('')
  const navigate = useNavigate()

  const handleSearch = (e) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      navigate(`/pujas?search=${encodeURIComponent(searchQuery)}`)
      setSearchQuery('')
    } else {
      alert('Please enter a puja name to search')
    }
  }

  const handleBookPuja = () => {
    // Dispatch custom event to open the modal in Navbar
    window.dispatchEvent(new Event("open-booking-modal"))
  }

  const handleLearnMore = () => {
    // Navigate to the Pujas page
    navigate('/pujas')
  }

  return (
    <section className="relative min-h-[100vh] bg-[#fbfaf8] flex items-center justify-center overflow-hidden">
      {/* Dynamic Background Graidents */}
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-[0.03]"></div>
      
      {/* Decorative spiritual elements with floating animations */}
      <div className="absolute top-20 left-[10%] text-6xl opacity-[0.15] animate-float" style={{ animationDelay: '0s' }}>🕉️</div>
      <div className="absolute bottom-32 right-[10%] text-6xl opacity-[0.15] animate-float" style={{ animationDelay: '2s' }}>🙏</div>
      <div className="absolute top-1/3 right-[15%] text-5xl opacity-40 animate-pulse">✨</div>
      <div className="absolute bottom-1/3 left-[15%] text-5xl opacity-40 animate-pulse" style={{ animationDelay: '1s' }}>💫</div>

      {/* Modern Background Orbs */}
      <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-gradient-to-br from-orange-400 to-yellow-200 rounded-full mix-blend-multiply filter blur-[100px] opacity-30 animate-blob"></div>
      <div className="absolute bottom-[-10%] left-[-5%] w-[600px] h-[600px] bg-gradient-to-tr from-yellow-300 to-red-300 rounded-full mix-blend-multiply filter blur-[120px] opacity-20 animate-blob animation-delay-2000"></div>
      <div className="absolute top-[20%] left-[20%] w-[300px] h-[300px] bg-gradient-to-r from-orange-300 to-pink-300 rounded-full mix-blend-multiply filter blur-[80px] opacity-20 animate-blob animation-delay-4000"></div>

      {/* Main Content */}
      <div className="relative z-10 w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-20 pb-16">
        {/* Top badge */}
        <div className="mb-8 inline-flex items-center justify-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-orange-50/80 backdrop-blur-md px-5 py-2 text-sm font-semibold text-orange-700 ring-1 ring-orange-500/30 shadow-sm border border-orange-100 transition-all hover:shadow-md hover:bg-orange-100/80">
            <span className="flex h-2 w-2 rounded-full bg-orange-500 animate-ping"></span>
            Book Your Puja Today
          </span>
        </div>

        {/* Main Heading */}
        <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold text-slate-800 mb-6 tracking-tight drop-shadow-sm">
          Book Authentic<br/>
          <span className="bg-gradient-to-r from-orange-600 via-orange-500 to-yellow-500 bg-clip-text text-transparent inline-block mt-2 pb-2 filter drop-shadow-sm">
            Vedic Pujas
          </span>
          <br className="sm:hidden" />
          <span className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-slate-700"> at Home</span>
        </h1>

        {/* Subheading */}
        <div className="flex flex-wrap justify-center items-center gap-4 text-sm sm:text-lg text-slate-600 mb-10 max-w-3xl mx-auto font-medium">
          <span className="flex items-center gap-2 bg-white/50 px-4 py-1.5 rounded-full ring-1 ring-slate-900/5">
            <svg className="w-5 h-5 text-orange-500" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
            Certified Pandits
          </span>
          <span className="flex items-center gap-2 bg-white/50 px-4 py-1.5 rounded-full ring-1 ring-slate-900/5">
            <svg className="w-5 h-5 text-orange-500" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
            Premium Samagri
          </span>
          <span className="flex items-center gap-2 bg-white/50 px-4 py-1.5 rounded-full ring-1 ring-slate-900/5">
            <svg className="w-5 h-5 text-orange-500" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
            Easy Online Booking
          </span>
        </div>

        {/* Modern Search Bar */}
        <form onSubmit={handleSearch} className="mb-12 max-w-2xl mx-auto relative z-20">
          <div className="flex items-center bg-white/90 backdrop-blur-md rounded-full p-2 shadow-[0_8px_30px_rgb(0,0,0,0.06)] ring-1 ring-slate-900/5 focus-within:ring-2 focus-within:ring-orange-500/50 transition-all duration-300 hover:shadow-[0_8px_30px_rgb(0,0,0,0.1)]">
            <div className="pl-4 pr-2 text-slate-400">
              <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search for pujas (e.g., Ganesh Puja, Satyanarayan Puja)"
              className="flex-grow bg-transparent border-none py-3 px-2 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-0 text-base sm:text-lg w-full"
            />
            <button
              type="submit"
              className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white font-semibold px-6 sm:px-8 py-3 rounded-full transition-all duration-300 shadow-md hover:shadow-lg hover:shadow-orange-500/30 transform hover:-translate-y-0.5 whitespace-nowrap"
            >
              Search
            </button>
          </div>
        </form>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-20 relative z-20">
          <button 
            onClick={handleBookPuja}
            className="group relative inline-flex items-center justify-center gap-2 bg-gradient-to-r from-orange-600 to-orange-500 text-white font-bold px-8 py-4 rounded-full transition-all duration-300 shadow-[0_0_20px_rgba(234,88,12,0.3)] hover:shadow-[0_0_30px_rgba(234,88,12,0.5)] transform hover:-translate-y-1 w-full sm:w-auto overflow-hidden text-lg"
          >
            <span className="absolute w-0 h-0 transition-all duration-500 ease-out bg-white rounded-full group-hover:w-56 group-hover:h-56 opacity-10"></span>
            <span className="relative">📅 Book Puja Now</span>
          </button>
          <button 
            onClick={handleLearnMore}
            className="inline-flex items-center justify-center gap-2 bg-white/70 backdrop-blur-sm text-slate-700 border-2 border-slate-200/60 hover:border-orange-500/50 hover:text-orange-600 font-bold px-8 py-4 rounded-full transition-all duration-300 shadow-sm hover:shadow-md transform hover:-translate-y-1 w-full sm:w-auto text-lg"
          >
            Explore Services
          </button>
        </div>

        {/* Enhanced Trust Indicators (Glassmorphism Cards) */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8 max-w-4xl mx-auto">
          {[
            { number: "500+", label: "Verified Pandits", icon: "👨‍🏫" },
            { number: "50K+", label: "Happy Devotees", icon: "🙏" },
            { number: "100+", label: "Types of Pujas", icon: "🕉️" }
          ].map((stat, idx) => (
            <div key={idx} className="group relative bg-white/60 backdrop-blur-xl rounded-2xl p-6 shadow-xl shadow-slate-200/40 border border-white/80 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:bg-white/90 overflow-hidden">
               <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-orange-400 to-yellow-400 transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>
               <div className="text-3xl mb-3">{stat.icon}</div>
               <h3 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-orange-400 mb-1">{stat.number}</h3>
               <p className="text-slate-600 font-medium">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Styled Scroll indicator */}
      <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 animate-bounce flex flex-col items-center gap-2">
        <span className="text-xs font-semibold text-slate-400 uppercase tracking-widest">Scroll</span>
        <div className="w-8 h-12 rounded-full border-2 border-slate-300 flex justify-center p-1">
          <div className="w-1.5 h-3 bg-orange-500 rounded-full animate-scroll"></div>
        </div>
      </div>

      {/* Custom animations */}
      <style>{`
        @keyframes blob {
          0%, 100% { transform: translate(0, 0) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-20px); }
        }
        @keyframes scroll {
          0% { transform: translateY(0); opacity: 1; }
          100% { transform: translateY(16px); opacity: 0; }
        }
        .animate-blob { animation: blob 10s infinite; }
        .animate-float { animation: float 6s ease-in-out infinite; }
        .animate-scroll { animation: scroll 2s infinite; }
        .animation-delay-2000 { animation-delay: 2s; }
        .animation-delay-4000 { animation-delay: 4s; }
      `}</style>
    </section>
  )
}
