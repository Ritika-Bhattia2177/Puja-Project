import Navbar from '../components/Navbar'
import SamagriGrid from '../components/SamagriGrid'
import FooterSection from '../components/FooterSection'
import { useEffect } from 'react'

export default function Samagri() {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  const kits = [
    {
      name: "Satyanarayan Puja Kit",
      items: "40+ Items",
      price: "₹1,299",
      description: "Complete samagri including premium haldi, kumkum, betel nuts, fresh camphor, and pure cow ghee.",
      icon: "🌺"
    },
    {
      name: "Griha Pravesh Kit",
      items: "65+ Items",
      price: "₹2,499",
      description: "Everything needed for Vastu Shanti and Navagraha Havan for your new home. Includes havan kund.",
      icon: "🏡"
    },
    {
      name: "Daily Puja Essentials",
      items: "15 Items",
      price: "₹499",
      description: "Monthly refill pack of premium agarbatti, cow ghee, cotton wicks, and pure sandalwood paste.",
      icon: "🪔"
    }
  ]

  const features = [
    { title: "100% Pure & Authentic", desc: "Sourced directly from the foothills of the Himalayas and ancient holy cities.", icon: "🍃" },
    { title: "Eco-Friendly Packaging", desc: "We use biodegradable materials to protect Mother Earth while serving the divine.", icon: "🌍" },
    { title: "Lab Tested", desc: "Our ghee, camphor, and haldi undergo strict quality checks for absolute purity.", icon: "🔬" },
    { title: "Pan-India Delivery", desc: "Safe and swift doorstep delivery within 3-5 business days across India.", icon: "🚚" }
  ]

  return (
    <>
      <Navbar />
      <div className=" bg-gray-50/50">
        
        {/* Samagri Hero Banner */}
        <section className="relative bg-gradient-to-r from-orange-100 to-orange-50 py-20 px-4 sm:px-6 lg:px-8 border-b border-orange-200">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
          <div className="max-w-4xl mx-auto text-center relative z-10">
            <span className="bg-orange-200 text-orange-800 px-4 py-1.5 rounded-full text-sm font-bold uppercase tracking-wider mb-6 inline-block">
              Premium Quality Guaranteed
            </span>
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
              100% Pure <span className="text-orange-600">Vedic Samagri</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
              Elevate your spiritual practice with our lab-tested, eco-friendly, and pandit-approved puja materials delivered right to your doorstep.
            </p>
            <div className="flex gap-4 justify-center">
              <button 
                onClick={() => document.getElementById('samagri')?.scrollIntoView({ behavior: 'smooth' })}
                className="bg-orange-600 text-white font-bold py-3 px-8 rounded-lg shadow-lg hover:bg-orange-700 transition transform hover:scale-105"
              >
                Browse Items
              </button>
            </div>
          </div>
        </section>

        {/* Existing Grid from components */}
        <div className="bg-white">
          <SamagriGrid />
        </div>

        {/* Ready-made Kits Section */}
        <section className="py-20 bg-orange-50/50 border-t border-orange-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">Popular <span className="text-orange-600">Samagri Kits</span></h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Curated by expert pandits for complete uninterrupted pujas. You don't have to worry about missing a single item!
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {kits.map((kit, index) => (
                <div key={index} className="bg-white rounded-2xl p-8 border border-orange-100 hover:shadow-xl transition-all duration-300 relative group overflow-hidden shadow-sm">
                  <div className="absolute top-0 right-0 bg-orange-100 w-24 h-24 rounded-bl-full flex items-start justify-end p-4 text-3xl opacity-50 group-hover:opacity-100 group-hover:bg-orange-200 transition-all">
                    {kit.icon}
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2 mt-4 relative z-10">{kit.name}</h3>
                  <div className="flex items-center gap-4 mb-4 relative z-10">
                    <span className="bg-orange-50 text-orange-700 border border-orange-200 px-3 py-1 rounded-full text-sm font-semibold">{kit.items}</span>
                    <span className="text-xl font-bold text-gray-800">{kit.price}</span>
                  </div>
                  <p className="text-gray-600 mb-8 relative z-10 min-h-[60px]">{kit.description}</p>
                  <button 
                    onClick={() => window.dispatchEvent(new Event('open-booking-modal'))} 
                    className="w-full bg-white border-2 border-orange-500 text-orange-600 font-bold py-3 rounded-lg hover:bg-orange-500 hover:text-white transition-colors duration-300 relative z-10"
                  >
                    Buy This Kit
                  </button>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Quality Assurance Features */}
        <section className="py-20 bg-gradient-to-b from-white to-orange-50 border-t border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Why Choose Our Samagri?</h2>
              <div className="w-24 h-1 bg-orange-500 mx-auto rounded-full"></div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {features.map((feature, index) => (
                <div key={index} className="text-center p-6 bg-white rounded-2xl shadow-sm border border-gray-50 hover:-translate-y-1 transition-transform">
                  <div className="w-20 h-20 mx-auto bg-orange-50 rounded-full flex items-center justify-center text-4xl shadow-inner mb-6 border border-orange-100 text-orange-600">
                    {feature.icon}
                  </div>
                  <h4 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h4>
                  <p className="text-gray-600">{feature.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

      </div>
      <FooterSection />
    </>
  )
}
