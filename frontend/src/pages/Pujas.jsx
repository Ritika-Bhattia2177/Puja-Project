import Navbar from '../components/Navbar'
import PujaCategoriesFilter from '../components/PujaCategoriesFilter'
import PujaCardGrid from '../components/PujaCardGrid'
import FooterSection from '../components/FooterSection'
import { useEffect } from 'react'

export default function Pujas() {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  const benefits = [
    { title: "Verified Experinced Pandits", desc: "Our pandits are highly educated in Vedic scriptures.", icon: "👨‍🏫" },
    { title: "Exact Muhurat Timing", desc: "Pujas are scheduled according to precise astrology.", icon: "⏱️" },
    { title: "Complete Samagri Provided", desc: "No need to run around markets, we bring it all.", icon: "📦" },
    { title: "Clear Pricing & No Hidden Fees", desc: "Know what you are paying for upfront.", icon: "₹" },
  ]

  const specificPujas = [
    { name: "Navagraha Shanti Puja", desc: "To pacify the nine planets and remove life obstacles.", duration: "2 - 3 Hours", icon: "🪐" },
    { name: "Maha Mrityunjaya Jaap", desc: "For health, longevity, and overcoming severe illnesses.", duration: "5 - 7 Days", icon: "🕉️" },
    { name: "Vastu Shanti Puja", desc: "To bring positive energy and peace into a new home or office.", duration: "3 - 4 Hours", icon: "🏠" },
    { name: "Chandi Puja & Havan", desc: "For protection against negative energies and victory.", duration: "4 - 5 Hours", icon: "🔥" }
  ]

  return (
    <>
      <Navbar />
      <div className="bg-gray-50/30">
        
        {/* Hero Header Section */}
        <section className="bg-gradient-to-br from-orange-100 via-orange-50 to-white py-16 border-b border-orange-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <span className="bg-white border border-orange-200 text-orange-600 px-4 py-1.5 rounded-full text-sm font-bold uppercase tracking-wider mb-4 inline-block shadow-sm">
              Discover Divine Blessings
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
              Find the Perfect <span className="text-orange-600">Vedic Puja</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Explore our comprehensive list of authentic spiritual ceremonies. Whether it is for a new home, marriage, peace, or prosperity, Pooja Elegance connects you with genuine traditions and expert pandits.
            </p>
          </div>
        </section>

        {/* Existing Components */}
        <div className="py-8">
          <PujaCategoriesFilter />
        </div>
        <div className="bg-white py-4 pb-16">
          <PujaCardGrid />
        </div>

        {/* Specialized Needs / Complex Pujas Section */}
        <section className="py-20 bg-orange-50/50 border-t border-orange-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Specialized <span className="text-orange-600">Ceremonies & Havans</span></h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Looking for something specific? We arrange highly specialized multi-day ceremonies and complex havans performed by groups of senior pandits.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {specificPujas.map((puja, index) => (
                <div key={index} className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-lg transition-all border border-gray-100 group">
                  <div className="text-4xl mb-4 group-hover:scale-110 transition-transform origin-left">{puja.icon}</div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{puja.name}</h3>
                  <p className="text-gray-600 text-sm mb-4 min-h-[60px]">{puja.desc}</p>
                  <div className="flex justify-between items-center pt-4 border-t border-gray-50">
                    <span className="text-xs font-semibold text-gray-400 uppercase">Duration</span>
                    <span className="text-sm font-bold text-orange-600 bg-orange-50 px-2 py-1 rounded">{puja.duration}</span>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="mt-12 text-center">
              <button 
                onClick={() => window.dispatchEvent(new Event('open-booking-modal'))}
                className="bg-white border-2 border-orange-500 text-orange-600 font-bold py-3 px-8 rounded-lg hover:bg-orange-500 hover:text-white transition-colors duration-300 shadow-sm"
              >
                Inquire For Custom Puja Or Havan
              </button>
            </div>
          </div>
        </section>

        {/* Why Book With Us Section */}
        <section className="py-20 bg-white border-t border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-2">Why Book Your Puja With Pooja Elegance?</h2>
              <div className="w-20 h-1 bg-orange-500 mx-auto rounded-full mt-4"></div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex flex-col items-center text-center p-6 bg-gradient-to-b from-orange-50/50 to-transparent rounded-2xl border border-orange-50">
                  <div className="w-16 h-16 bg-white rounded-full shadow-sm flex items-center justify-center text-3xl mb-4 border border-orange-100">
                    {benefit.icon}
                  </div>
                  <h4 className="text-lg font-bold text-gray-900 mb-2">{benefit.title}</h4>
                  <p className="text-gray-600 text-sm leading-relaxed">{benefit.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Bottom CTA Banner */}
        <section className="bg-orange-600 py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between">
            <div className="text-white mb-6 md:mb-0 text-center md:text-left">
              <h3 className="text-2xl font-bold mb-2">Not sure which Puja you need?</h3>
              <p className="text-orange-100">Talk to our experts. We provide free consultations with verified pandits.</p>
            </div>
            <button 
              onClick={() => window.dispatchEvent(new Event('open-booking-modal'))}
              className="bg-white text-orange-600 font-bold py-3 px-8 rounded-lg shadow-lg hover:bg-gray-50 transform hover:scale-105 transition-all w-full md:w-auto"
            >
              Get Free Consultation
            </button>
          </div>
        </section>

      </div>
      <FooterSection />
    </>
  )
}
