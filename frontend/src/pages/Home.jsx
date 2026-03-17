import Navbar from '../components/Navbar'
import HeroSection from '../components/HeroSection'
import PujaCategoriesFilter from '../components/PujaCategoriesFilter'
import PujaCardGrid from '../components/PujaCardGrid'
import SamagriGrid from '../components/SamagriGrid'
import HowItWorksSection from '../components/HowItWorksSection'
import TestimonialsSection from '../components/TestimonialsSection'
import AboutSection from '../components/AboutSection'
import ContactSection from '../components/ContactSection'
import FooterSection from '../components/FooterSection'

export default function Home() {
  return (
    <>
      <Navbar />
      <HeroSection />
      <PujaCategoriesFilter />
      <PujaCardGrid />
      <SamagriGrid />
      <HowItWorksSection />
      <AboutSection />
      <TestimonialsSection />
      <ContactSection />
      
      {/* Call to Action Section */}
      <section className="py-20 bg-gradient-to-r from-orange-50 to-yellow-50 border-t border-orange-100 text-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Ready to Book Your Perfect Puja?</h2>
          <p className="text-xl mb-8 text-orange-800/80">
            Join thousands of devotees who have experienced authentic pujas with certified pandits
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <button onClick={() => window.dispatchEvent(new Event("open-booking-modal"))} className="bg-white text-orange-600 px-10 py-4 rounded-lg font-bold text-lg hover:bg-gray-50 transition-all duration-300 shadow-lg transform hover:scale-105 hover:shadow-2xl active:scale-95">
              Book Puja Now
            </button>
            <button className="border-2 border-orange-200 text-orange-700 bg-white px-10 py-4 rounded-lg font-bold text-lg hover:bg-white/10 transition-all duration-300 transform hover:scale-105 active:scale-95">
              Learn More
            </button>
          </div>
        </div>
      </section>

      <FooterSection />
    </>
  )
}
